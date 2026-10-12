import React, { useState } from "react";
import {
  loginUser,
  registerUser,
  resetUserPassword,
  getAuthErrorMessage
} from "../firebase/authService";

export default function AuthView({
  onAuthSuccess,
  onContinueAsGuest,
  lang = "de",
  onToggleLanguage,
  t
}) {
  const [mode, setMode] = useState("login"); // 'login' | 'register' | 'forgot'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const clearForm = () => {
    setPassword("");
    setConfirmPassword("");
    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleSwitchMode = (newMode) => {
    setMode(newMode);
    clearForm();
  };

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
        onAuthSuccess(user);
      } catch (err) {
        setErrorMessage(getAuthErrorMessage(err.code, lang));
        setIsLoading(false);
      }
    } else if (mode === "login") {
      setIsLoading(true);
      try {
        const user = await loginUser(email, password);
        onAuthSuccess(user);
      } catch (err) {
        setErrorMessage(getAuthErrorMessage(err.code, lang));
        setIsLoading(false);
      }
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
          </p>
        </div>

        {/* Mode Toggle Tabs (Login / Register) */}
        {mode !== "forgot" ? (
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
        ) : (
          <div className="auth-forgot-badge">
            <span>🔑 {t.authResetTitle}</span>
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

        {/* Main Auth Form (Login / Register / Forgot Password) */}
        <form onSubmit={handleSubmit} className="auth-form">
          {mode === "register" && (
            <div className="form-group">
              <label className="form-label">{t.authNameLabel}</label>
              <input
                type="text"
                className="form-input"
                placeholder={t.authNamePlaceholder}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={60}
                autoFocus
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">{t.authEmailLabel} *</label>
            <input
              type="email"
              className="form-input"
              placeholder={t.authEmailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              maxLength={254}
              autoFocus={mode !== "register"}
            />
          </div>

          {mode !== "forgot" && (
            <div className="form-group">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <label className="form-label">{t.authPasswordLabel} *</label>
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
              <div className="password-input-wrap">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-input"
                  placeholder={t.authPasswordPlaceholder}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  maxLength={128}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? "Passwort verbergen" : "Passwort anzeigen"}
                >
                  {showPassword ? "🙈" : "🔒"}
                </button>
              </div>
            </div>
          )}

          {mode === "register" && (
            <div className="form-group">
              <label className="form-label">{t.authConfirmPasswordLabel} *</label>
              <input
                type={showPassword ? "text" : "password"}
                className="form-input"
                placeholder={t.authConfirmPasswordPlaceholder}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
                maxLength={128}
              />
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary auth-submit-btn"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="spinner-sm" />
            ) : (
              <>
                {mode === "login" && `🚀 ${t.authLoginBtn}`}
                {mode === "register" && `✨ ${t.authRegisterBtn}`}
                {mode === "forgot" && `📨 ${t.authSendReset}`}
              </>
            )}
          </button>
        </form>

        {/* Mode Footer Switcher */}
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
      </div>
    </div>
  );
}
