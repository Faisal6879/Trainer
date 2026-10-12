import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import nodemailer from 'nodemailer'

// ============================================================================
// SECURITY HARDENING CONFIGURATION & IN-MEMORY RATE LIMITING STORE
// ============================================================================
const MAX_REQUEST_BYTES = 10 * 1024 // 10 KB maximum payload size
const RATE_LIMIT_STORE = new Map()

// Background garbage collector for expired rate limit records (prevents memory leak)
if (!globalThis.__rateLimitGcStarted) {
  globalThis.__rateLimitGcStarted = true
  setInterval(() => {
    const now = Date.now()
    for (const [key, record] of RATE_LIMIT_STORE.entries()) {
      if (now > record.resetTime) {
        RATE_LIMIT_STORE.delete(key)
      }
    }
  }, 3 * 60 * 1000)
}

function checkRateLimit(key, maxRequests, windowMs) {
  const now = Date.now()
  const record = RATE_LIMIT_STORE.get(key) || { count: 0, resetTime: now + windowMs, lastAttempt: 0 }

  if (now > record.resetTime) {
    record.count = 1
    record.resetTime = now + windowMs
    record.lastAttempt = now
    RATE_LIMIT_STORE.set(key, record)
    return { allowed: true, remaining: maxRequests - 1, resetInSeconds: Math.ceil(windowMs / 1000) }
  }

  if (record.count >= maxRequests) {
    const retryAfter = Math.max(1, Math.ceil((record.resetTime - now) / 1000))
    return { allowed: false, remaining: 0, retryAfter }
  }

  record.count += 1
  record.lastAttempt = now
  RATE_LIMIT_STORE.set(key, record)
  return { allowed: true, remaining: maxRequests - record.count, resetInSeconds: Math.ceil((record.resetTime - now) / 1000) }
}

function checkCooldown(key, cooldownMs) {
  const now = Date.now()
  const record = RATE_LIMIT_STORE.get(key)
  if (record && record.lastAttempt && (now - record.lastAttempt) < cooldownMs) {
    const waitSec = Math.ceil((cooldownMs - (now - record.lastAttempt)) / 1000)
    return { inCooldown: true, waitSec }
  }
  return { inCooldown: false, waitSec: 0 }
}

// RFC 5322 compliant email validator with length guard
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  const setupSecurityMiddlewares = (server) => {
    // Global Security Headers Middleware
          server.middlewares.use((req, res, next) => {
            res.setHeader('X-Content-Type-Options', 'nosniff')
            res.setHeader('X-Frame-Options', 'DENY')
            res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
            res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')

            if (req.url && req.url.startsWith('/api/')) {
              res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private')
              res.setHeader('Pragma', 'no-cache')
            }
            next()
          })

          // Hardened 2FA Email Endpoint
          server.middlewares.use('/api/send-2fa', async (req, res) => {
            if (req.method !== 'POST') {
              res.statusCode = 405
              res.setHeader('Allow', 'POST')
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Method Not Allowed' }))
              return
            }

            // Derive client IP safely without blind header trust
            const clientIp = req.socket.remoteAddress || '127.0.0.1'

            // Check IP-level brute-force / abuse limit (Max 10 requests per 15 minutes)
            const ipCheck = checkRateLimit(`ip_${clientIp}`, 10, 15 * 60 * 1000)
            if (!ipCheck.allowed) {
              res.statusCode = 429
              res.setHeader('Retry-After', String(ipCheck.retryAfter))
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({
                error: 'Too many requests from this network. Please wait before trying again.',
                retryAfter: ipCheck.retryAfter
              }))
              return
            }

            let body = ''
            let byteCount = 0
            let bodyTooLarge = false

            req.on('data', (chunk) => {
              byteCount += chunk.length
              if (byteCount > MAX_REQUEST_BYTES) {
                bodyTooLarge = true
                req.destroy()
              } else {
                body += chunk
              }
            })

            req.on('end', async () => {
              if (bodyTooLarge) {
                res.statusCode = 413
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: 'Payload Too Large. Max size is 10 KB.' }))
                return
              }

              try {
                let parsed
                try {
                  parsed = JSON.parse(body || '{}')
                } catch {
                  res.statusCode = 400
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify({ error: 'Invalid JSON payload.' }))
                  return
                }

                const { email, code } = parsed

                // Input validation: email presence, length, and format
                if (!email || typeof email !== 'string' || email.length > 254 || !EMAIL_REGEX.test(email.trim())) {
                  res.statusCode = 400
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify({ error: 'Invalid email address format.' }))
                  return
                }

                // Input validation: verification code presence and exact 6-digit numeric pattern
                if (!code || typeof code !== 'string' || !/^\d{6}$/.test(code.trim())) {
                  res.statusCode = 400
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify({ error: 'Security code must be exactly 6 digits.' }))
                  return
                }

                const normalizedEmail = email.trim().toLowerCase()

                // Check Cooldown (prevent rapid clicking / replay within 50 seconds)
                const cooldownCheck = checkCooldown(`cd_${normalizedEmail}`, 50 * 1000)
                if (cooldownCheck.inCooldown) {
                  res.statusCode = 429
                  res.setHeader('Retry-After', String(cooldownCheck.waitSec))
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify({
                    error: `Please wait ${cooldownCheck.waitSec} seconds before requesting a new code.`,
                    retryAfter: cooldownCheck.waitSec
                  }))
                  return
                }

                // Check Email-level rate limit (Max 4 requests per 10 minutes per email address)
                const emailCheck = checkRateLimit(`email_${normalizedEmail}`, 4, 10 * 60 * 1000)
                if (!emailCheck.allowed) {
                  res.statusCode = 429
                  res.setHeader('Retry-After', String(emailCheck.retryAfter))
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify({
                    error: 'Too many security codes sent to this email. Please wait 10 minutes.',
                    retryAfter: emailCheck.retryAfter
                  }))
                  return
                }

                // Check if custom SMTP credentials are provided in .env
                const smtpUser = env.SMTP_USER || process.env.SMTP_USER
                const smtpPass = env.SMTP_PASS || process.env.SMTP_PASS
                const smtpHost = env.SMTP_HOST || process.env.SMTP_HOST || 'smtp.gmail.com'
                const smtpPort = parseInt(env.SMTP_PORT || process.env.SMTP_PORT || '465', 10)

                let transporter
                let isDevFallback = false
                let previewUrl = null

                if (smtpUser && smtpPass) {
                  transporter = nodemailer.createTransport({
                    host: smtpHost,
                    port: smtpPort,
                    secure: smtpPort === 465,
                    auth: {
                      user: smtpUser,
                      pass: smtpPass
                    }
                  })
                } else {
                  // Fallback: create Ethereal test account for automated test sending
                  isDevFallback = true
                  const testAccount = await nodemailer.createTestAccount()
                  transporter = nodemailer.createTransport({
                    host: 'smtp.ethereal.email',
                    port: 587,
                    secure: false,
                    auth: {
                      user: testAccount.user,
                      pass: testAccount.pass
                    }
                  })
                }

                const safeCode = escapeHtml(code.trim())
                const safeEmail = escapeHtml(normalizedEmail)

                const mailOptions = {
                  from: smtpUser ? `"MY WORKOUT" <${smtpUser}>` : '"MY WORKOUT 2FA" <security@myworkout.app>',
                  to: safeEmail,
                  subject: `⚡ Dein Sicherheitscode: ${safeCode} (MY WORKOUT 2FA)`,
                  text: `Dein 2FA-Sicherheitscode lautet: ${safeCode}. Dieser Code ist 10 Minuten gültig.`,
                  html: `
                    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto; background: #07090e; color: #f8fafc; border-radius: 20px; padding: 32px 24px; border: 1px solid #202b42;">
                      <div style="text-align: center; margin-bottom: 24px;">
                        <div style="display: inline-block; width: 50px; height: 50px; line-height: 50px; font-size: 26px; border-radius: 14px; background: linear-gradient(135deg, #507aff, #7952ff); color: #fff;">⚡</div>
                        <h1 style="margin: 12px 0 4px; font-size: 22px; color: #ffffff;">MY WORKOUT</h1>
                        <p style="margin: 0; color: #8c9cb6; font-size: 13px;">Zwei-Faktor-Authentifizierung (2FA)</p>
                      </div>

                      <div style="background: #0e1423; border: 1px solid #3b507d; border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 24px;">
                        <p style="margin: 0 0 12px; color: #cbd5e1; font-size: 14px;">Gib diesen 6-stelligen Code ein, um dich anzumelden:</p>
                        <div style="font-size: 34px; font-weight: 900; letter-spacing: 8px; color: #4ade80; font-family: monospace; background: #141d31; padding: 14px 20px; border-radius: 12px; display: inline-block; border: 1px solid rgba(74, 222, 128, 0.3);">
                          ${safeCode}
                        </div>
                        <p style="margin: 14px 0 0; color: #8c9cb6; font-size: 12px;">⏳ Gültig für die nächsten 10 Minuten.</p>
                      </div>

                      <p style="margin: 0; font-size: 11px; color: #64748b; text-align: center; line-height: 1.5;">
                        Falls du diese Anfrage nicht gestellt hast, ignoriere diese E-Mail oder ändere dein Passwort.
                      </p>
                    </div>
                  `
                }

                const info = await transporter.sendMail(mailOptions)
                if (isDevFallback) {
                  previewUrl = nodemailer.getTestMessageUrl(info)
                  console.log(`[2FA Security] Test message sent. Preview URL: ${previewUrl}`)
                  console.log(`[2FA Security] Generated code for ${safeEmail}: ${safeCode}`)
                }

                // Enforce cooldown timestamp on email
                RATE_LIMIT_STORE.set(`cd_${normalizedEmail}`, {
                  lastAttempt: Date.now(),
                  resetTime: Date.now() + 50 * 1000
                })

                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({
                  success: true,
                  isDevFallback,
                  previewUrl,
                  devCode: isDevFallback ? safeCode : undefined
                }))
              } catch (err) {
                console.error('[2FA Security Error]', err)
                res.statusCode = 500
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: 'Failed to process security code. Please try again later.' }))
              }
            })
          })
  }

  return {
    plugins: [
      react(),
      {
        name: 'security-hardened-email-api',
        configureServer: setupSecurityMiddlewares,
        configurePreviewServer: setupSecurityMiddlewares
      }
    ],
    server: {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin'
      }
    },
    preview: {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin'
      }
    }
  }
})
