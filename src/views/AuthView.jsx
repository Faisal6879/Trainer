import React, { useState, useEffect } from "react";
import {
  loginUser,
  registerUser,
  logoutUser,
  resetUserPassword,
  getAuthErrorMessage
} from "../firebase/authService";
import { auth } from "../firebase/config";
import { generate2FACode, send2FAEmail } from "../utils/twoFactorService";

export default function AuthView({
  onAuthSuccess,
  onContinueAsGuest,
  lang = "de",
  onToggleLanguage,
  t
}) {
  const [mode, setMode] = useState("login"); // 'login' | 'register' | 'forgot' | '2fa'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // 2FA state
  const [pendingUser, setPendingUser] = useState(null);
  const [twoFactorInput, setTwoFactorInput] = useState("");
  const [expectedCode, setExpectedCode] = useState("");
  const [codeExpiry, setCodeExpiry] = useState(0);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [devCodeHint, setDevCodeHint] = useState("");
  const [failedAttempts, setFailedAttempts] = useState(0);

  // Countdown timer for resending 2FA code
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const interval = setInterval(() => {
      setResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [resendCooldown]);

  const clearForm = () => {
    setPassword("");
    setConfirmPassword("");
    setErrorMessage("");
    setSuccessMessage("");
    setTwoFactorInput("");
    setDevCodeHint("");
    setFailedAttempts(0);
  };

  const handleSwitchMode = (newMode) => {
    setMode(newMode);
    clearForm();
  };

  // Helper to start 2FA verification step
  const initiate2FA = async (user) => {
    setIsLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    const code = generate2FACode();
    setExpectedCode(code);
    setCodeExpiry(Date.now() + 10 * 60 * 1000); // 10 minutes
    setPendingUser(user);
    if (user?.email && !email) {
      setEmail(user.email);
    }
    setFailedAttempts(0);

    const result = await send2FAEmail(user.email || email, code);

    if (result.success) {
      setMode("2fa");
      setResendCooldown(60);
      setSuccessMessage(t.twoFactorCodeSent);
      if (result.isDevFallback && result.devCode) {
        setDevCodeHint(result.devCode);
      } else {
        setDevCodeHint("");
      }
    } else {
      setErrorMessage(
        lang === "de"
          ? `Fehler beim E-Mail-Versand: ${result.error || "Bitte prüfe deine Verbindung"}`
          : `خطأ في إرسال البريد: ${result.error || "يرجى التحقق من الاتصال"}`
      );
    }
    setIsLoading(false);
  };

  // Auto-initiate 2FA if Firebase user is authenticated but awaiting 2FA session verification
  useEffect(() => {
    if (auth?.currentUser && mode === "login" && !pendingUser) {
      initiate2FA(auth.currentUser);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!email.trim()) {
      setErrorMessage(t.authFillRequired || "Bitte E-Mail angeben.");
      return;
    }

    if (mode === "forgot") {
      setIsLoading(true);
      try {
        await resetUserPassword(email);
        setSuccessMessage(t.authResetSent);
      } catch (err) {
        setErrorMessage(getAuthErrorMessage(err.code, lang));
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (!password) {
      setErrorMessage(t.authFillRequired || "Bitte Passwort angeben.");
      return;
    }

    if (mode === "register") {
      if (password.length < 6) {
        setErrorMessage(t.authPasswordTooShort);
        return;
      }
      if (password !== confirmPassword) {
        setErrorMessage(t.authPasswordMismatch);
        return;
      }

      setIsLoading(true);
      try {
        const user = await registerUser(email, password, displayName);
        // After registration, complete with 2FA verification
        await initiate2FA(user);
      } catch (err) {
        setErrorMessage(getAuthErrorMessage(err.code, lang));
        setIsLoading(false);
      }
    } else if (mode === "login") {
      setIsLoading(true);
      try {
        const user = await loginUser(email, password);
        // Password verified! Now trigger 2FA code via email
        await initiate2FA(user);
      } catch (err) {
        setErrorMessage(getAuthErrorMessage(err.code, lang));
        setIsLoading(false);
      }
    }
  };

  // Verify entered 2FA code with brute-force attack prevention
  const handleVerify2FA = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    const cleanInput = twoFactorInput.trim().replace(/\s+/g, "");

    if (!cleanInput) {
      setErrorMessage(t.authFillRequired || "Bitte Code eingeben.");
      return;
    }

    if (Date.now() > codeExpiry) {
      setErrorMessage(t.twoFactorInvalidCode);
      return;
    }

    setIsLoading(true);

    if (cleanInput === expectedCode) {
      // 2FA confirmed! Clear tracking and proceed
      setFailedAttempts(0);
      setIsLoading(false);
      const targetUser = pendingUser || auth?.currentUser;
      if (targetUser) {
        onAuthSuccess(targetUser);
      }
    } else {
      // Artificial delay (600ms) to throttle high-speed automated brute force
      await new Promise((resolve) => setTimeout(resolve, 600));
      setIsLoading(false);

      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);

      if (nextAttempts >= 5) {
        // Exceeded 5 failed attempts -> invalidate code and reset to login
        setExpectedCode("");
        setPendingUser(null);
        setTwoFactorInput("");
        setMode("login");
        setFailedAttempts(0);
        setErrorMessage(
          lang === "de"
            ? "Zu viele Fehlversuche. Dieser Code wurde aus Sicherheitsgründen ungültig gemacht. Bitte melde dich erneut an."
            : "تم تجاوز الحد الأقصى للمحاولات الخاطئة. تم إلغاء صلاحية هذا الرمز لأسباب أمنية. يرجى تسجيل الدخول مجدداً."
        );
      } else {
        const remaining = 5 - nextAttempts;
        setErrorMessage(
          lang === "de"
            ? `${t.twoFactorInvalidCode} (${remaining} Versuche verbleibend)`
            : `${t.twoFactorInvalidCode} (متبقي ${remaining} محاولات)`
        );
      }
    }
  };

  // Resend 2FA code
  const handleResend2FA = async () => {
    if (resendCooldown > 0 || !email) return;
    const targetEmail = pendingUser?.email || email;
    const code = generate2FACode();
    setExpectedCode(code);
    setCodeExpiry(Date.now() + 10 * 60 * 1000);

    setIsLoading(true);
    setErrorMessage("");
    const result = await send2FAEmail(targetEmail, code);
    setIsLoading(false);

    if (result.success) {
      setResendCooldown(60);
      setSuccessMessage(t.twoFactorCodeSent);
      if (result.isDevFallback && result.devCode) {
        setDevCodeHint(result.devCode);
      }
    } else {
      setErrorMessage(
        lang === "de" ? "Fehler beim erneuten Senden." : "فشل إعادة إرسال الرمز."
      );
    }
  };

  return (
    <div className="auth-wrapper" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="auth-card">
        {/* Language switcher top bar */}
        <div className="auth-top-actions">
          <button
            type="button"
            className="btn btn-ghost btn-sm auth-lang-btn"
            onClick={onToggleLanguage}
            title={lang === "ar" ? "Auf Deutsch umschalten" : "التبديل إلى العربية"}
          >
            {lang === "ar" ? "🇩🇪 Deutsch" : "🇸🇦 العربية"}
          </button>
        </div>

        {/* Brand Logo & Header */}
        <div className="auth-brand">
          <div className="auth-logo-badge">⚡</div>
          <h2>{t.appTitle}</h2>
          <p className="auth-subtitle">
            {mode === "login" && t.authSubtitleLogin}
            {mode === "register" && t.authSubtitleRegister}
            {mode === "forgot" && t.authResetDesc}
            {mode === "2fa" && t.twoFactorSubtitle}
          </p>
        </div>

        {/* Mode Toggle Tabs (Login / Register) */}
        {mode !== "forgot" && mode !== "2fa" ? (
          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${mode === "login" ? "active" : ""}`}
              onClick={() => handleSwitchMode("login")}
            >
              {t.authTitleLogin}
            </button>
            <button
              type="button"
              className={`auth-tab ${mode === "register" ? "active" : ""}`}
              onClick={() => handleSwitchMode("register")}
            >
              {t.authTitleRegister}
            </button>
          </div>
        ) : mode === "forgot" ? (
          <div className="auth-forgot-badge">
            <span>🔑 {t.authResetTitle}</span>
          </div>
        ) : (
          <div className="auth-forgot-badge" style={{ background: "rgba(59, 130, 246, 0.15)", color: "#60a5fa", borderColor: "rgba(59, 130, 246, 0.3)" }}>
            <span>🛡️ {t.twoFactorTitle}</span>
          </div>
        )}

        {/* Alerts / Error & Success */}
        {errorMessage && (
          <div className="auth-alert error">
            <span className="alert-icon">⚠️</span>
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="auth-alert success">
            <span className="alert-icon">✓</span>
            <span>{successMessage}</span>
          </div>
        )}

        {/* 2FA Verification Mode */}
        {mode === "2fa" ? (
          <form onSubmit={handleVerify2FA} className="auth-form">
            <div className="auth-2fa-info">
              <div style={{ fontSize: "28px", textAlign: "center", margin: "6px 0 10px" }}>📧</div>
              <p style={{ margin: "0 0 4px", fontSize: "13px", color: "var(--text-dim)", textAlign: "center" }}>
                {t.twoFactorSubtitle}
              </p>
              <div style={{ fontSize: "15px", color: "#60a5fa", fontWeight: 800, textAlign: "center", fontFamily: "var(--font-en)" }}>
                {email || pendingUser?.email}
              </div>
            </div>

            {devCodeHint && (
              <div
                style={{
                  background: "rgba(59, 130, 246, 0.15)",
                  border: "1px dashed rgba(59, 130, 246, 0.5)",
                  borderRadius: "14px",
                  padding: "12px",
                  margin: "14px 0 6px",
                  fontSize: "12px",
                  textAlign: "center",
                  cursor: "pointer"
                }}
                onClick={() => setTwoFactorInput(devCodeHint)}
                title={lang === "de" ? "Klicken zum Einfügen" : "انقر للنسخ"}
              >
                <span style={{ color: "#93c5fd", fontWeight: 800 }}>
                  💡 {lang === "de" ? "Test-Code (Klicken zum Einfügen):" : "رمز الاختبار (انقر للإدخال):"}{" "}
                  <strong style={{ fontSize: "18px", letterSpacing: "3px", color: "#4ade80", textDecoration: "underline" }}>
                    {devCodeHint}
                  </strong>
                </span>
                <small style={{ display: "block", color: "var(--muted)", marginTop: "4px", fontSize: "11px" }}>
                  {lang === "de"
                    ? "(Klicke auf den Code, um ihn automatisch einzutragen)"
                    : "(انقر فوق الرمز لإدخاله تلقائياً)"}
                </small>
              </div>
            )}

            <div className="form-group" style={{ marginTop: "14px" }}>
              <label className="form-label" style={{ textAlign: "center", display: "block", fontSize: "13px" }}>
                {t.twoFactorCodeLabel} *
              </label>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                className="form-input two-factor-input"
                placeholder={t.twoFactorPlaceholder}
                value={twoFactorInput}
                onChange={(e) => setTwoFactorInput(e.target.value.replace(/\D/g, ""))}
                autoFocus
                required
              />
              <small style={{ display: "block", textAlign: "center", color: "var(--muted)", marginTop: "8px", fontSize: "11px" }}>
                {t.twoFactorEmailHint}
              </small>
            </div>

            <button
              type="submit"
              className="btn btn-primary auth-submit-btn"
              disabled={isLoading || twoFactorInput.length < 6}
            >
              🛡️ {t.twoFactorVerifyBtn}
            </button>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
              <button
                type="button"
                className="link-btn-subtle"
                onClick={async () => {
                  await logoutUser();
                  setMode("login");
                  setPendingUser(null);
                  setTwoFactorInput("");
                }}
              >
                ← {t.authBackToLogin}
              </button>

              <button
                type="button"
                className="link-btn-accent"
                onClick={handleResend2FA}
                disabled={resendCooldown > 0}
                style={{ opacity: resendCooldown > 0 ? 0.6 : 1 }}
              >
                {resendCooldown > 0
                  ? `${t.twoFactorResendWait} (${resendCooldown}s)`
                  : t.twoFactorResendBtn}
              </button>
            </div>
          </form>
        ) : (
          /* Normal Form (Login / Register / Forgot Password) */
          <form onSubmit={handleSubmit} className="auth-form">
            {mode === "register" && (
              <div className="form-group">
                <label className="form-label">{t.authName}</label>
                <div className="input-with-icon">
                  <span className="input-icon">👤</span>
                  <input
                    type="text"
                    className="form-input"
                    placeholder={t.authNamePlaceholder}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    autoComplete="name"
                    maxLength={60}
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">{t.authEmail} *</label>
              <div className="input-with-icon">
                <span className="input-icon">✉️</span>
                <input
                  type="email"
                  className="form-input"
                  placeholder={t.authEmailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                  maxLength={254}
                  style={{ direction: "ltr", textAlign: lang === "ar" ? "right" : "left" }}
                />
              </div>
            </div>

            {mode !== "forgot" && (
              <div className="form-group">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <label className="form-label">{t.authPassword} *</label>
                  {mode === "login" && (
                    <button
                      type="button"
                      className="link-btn-subtle"
                      onClick={() => handleSwitchMode("forgot")}
                    >
                      {t.authForgotPassword}
                    </button>
                  )}
                </div>
                <div className="input-with-icon">
                  <span className="input-icon">🔒</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-input"
                    placeholder={t.authPasswordPlaceholder}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    required
                    maxLength={128}
                    style={{ direction: "ltr" }}
                  />
                  <button
                    type="button"
                    className="toggle-password-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    title={showPassword ? "Passwort verbergen" : "Passwort anzeigen"}
                  >
                    {showPassword ? "👁️" : "🙈"}
                  </button>
                </div>
              </div>
            )}

            {mode === "register" && (
              <div className="form-group">
                <label className="form-label">{t.authConfirmPassword} *</label>
                <div className="input-with-icon">
                  <span className="input-icon">🔒</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-input"
                    placeholder={t.authConfirmPasswordPlaceholder}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                    required
                    maxLength={128}
                    style={{ direction: "ltr" }}
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary auth-submit-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="btn-loading">
                  <span className="spinner-dot" />
                  {mode === "login" && t.authLoggingIn}
                  {mode === "register" && t.authCreating}
                  {mode === "forgot" && (lang === "de" ? "Wird gesendet..." : "جاري الإرسال...")}
                </span>
              ) : (
                <>
                  {mode === "login" && `🚀 ${t.authLoginBtn}`}
                  {mode === "register" && `✨ ${t.authRegisterBtn}`}
                  {mode === "forgot" && `📨 ${t.authSendReset}`}
                </>
              )}
            </button>
          </form>
        )}

        {/* Mode Footer Switcher */}
        {mode !== "2fa" && (
          <div className="auth-footer">
            {mode === "login" && (
              <p>
                {t.authNoAccount}{" "}
                <button
                  type="button"
                  className="link-btn-accent"
                  onClick={() => handleSwitchMode("register")}
                >
                  {t.authGoToRegister}
                </button>
              </p>
            )}

            {mode === "register" && (
              <p>
                {t.authHaveAccount}{" "}
                <button
                  type="button"
                  className="link-btn-accent"
                  onClick={() => handleSwitchMode("login")}
                >
                  {t.authGoToLogin}
                </button>
              </p>
            )}

            {mode === "forgot" && (
              <p>
                <button
                  type="button"
                  className="link-btn-accent"
                  onClick={() => handleSwitchMode("login")}
                >
                  ← {t.authBackToLogin}
                </button>
              </p>
            )}

            {/* Continue as Guest option */}
            {onContinueAsGuest && (
              <div className="auth-guest-section">
                <div className="auth-divider">
                  <span>{lang === "de" ? "oder" : "أو"}</span>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm auth-guest-btn"
                  onClick={onContinueAsGuest}
                >
                  {t.authGuestBtn}
                </button>
                <small className="auth-guest-hint">{t.authGuestNotice}</small>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
