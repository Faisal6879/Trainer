import React, { useState } from "react";

export default function SettingsModal({
  isOpen,
  onClose,
  defaultRestTime,
  onChangeDefaultRestTime,
  soundEnabled,
  onToggleSound,
  vibrationEnabled,
  onToggleVibration,
  onResetToday,
  onResetToDefaultPlan,
  lang = "ar",
  onSelectLanguage,
  currentUser = null,
  isGuest = false,
  onLogout,
  onOpenLogin,
  t
}) {
  const [tempRest, setTempRest] = useState(defaultRestTime);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-header">
          <h3>{t.settingsModalTitle}</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {/* User Account Info & Logout */}
        <div style={{ background: "var(--panel2)", borderRadius: "16px", padding: "14px", marginBottom: "16px", border: "1px solid var(--line)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
            <span style={{ fontSize: "13px", fontWeight: 800 }}>
              {currentUser ? `👤 ${t.authAccountBadge}` : isGuest ? `👤 ${t.authGuestBadge}` : `👤 ${t.authGuestBadge}`}
            </span>
            <span style={{ fontSize: "11px", color: currentUser ? "var(--green)" : "var(--muted)", fontWeight: 700 }}>
              {currentUser ? "Online 🟢" : "Lokal ⚪"}
            </span>
          </div>

          {currentUser ? (
            <div>
              <div style={{ display: "flex", flexDirection: "column", gap: "2px", marginBottom: "12px" }}>
                {currentUser.displayName && (
                  <span style={{ fontSize: "14px", fontWeight: 900 }}>{currentUser.displayName}</span>
                )}
                <span style={{ fontSize: "12px", color: "var(--text-dim)", fontFamily: "var(--font-en)", direction: "ltr", textAlign: "left" }}>
                  {currentUser.email}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                style={{ width: "100%" }}
                onClick={() => {
                  if (confirm(lang === "de" ? "Möchtest du dich wirklich abmelden?" : "هل ترغب حقاً في تسجيل الخروج؟")) {
                    onClose();
                    onLogout();
                  }
                }}
              >
                🚪 {t.authLogout}
              </button>
            </div>
          ) : (
            <div>
              <p style={{ margin: "0 0 12px", fontSize: "12px", color: "var(--muted)" }}>
                {t.authGuestNotice}
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ width: "100%" }}
                onClick={() => {
                  onClose();
                  if (onOpenLogin) onOpenLogin();
                }}
              >
                🔐 {t.authLoginBtn} / {t.authRegisterBtn}
              </button>
            </div>
          )}
        </div>

        {/* Language Selection */}
        <div style={{ background: "var(--panel2)", borderRadius: "16px", padding: "14px", marginBottom: "16px", border: "1px solid var(--line)" }}>
          <label className="form-label" style={{ fontSize: "13px" }}>
            {t.languageTitle}
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "6px" }}>
            <button
              type="button"
              className={`btn ${lang === "ar" ? "btn-primary" : "btn-ghost"}`}
              onClick={() => onSelectLanguage("ar")}
            >
              🇸🇦 العربية
            </button>
            <button
              type="button"
              className={`btn ${lang === "de" ? "btn-primary" : "btn-ghost"}`}
              onClick={() => onSelectLanguage("de")}
            >
              🇩🇪 Deutsch
            </button>
          </div>
        </div>

        {/* Global Rest Timer Settings */}
        <div style={{ background: "var(--panel2)", borderRadius: "16px", padding: "14px", marginBottom: "16px", border: "1px solid var(--line)" }}>
          <label className="form-label" style={{ fontSize: "13px" }}>
            {t.defaultRestSettingLabel}
          </label>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", margin: "8px 0" }}>
            {[30, 45, 60, 75, 90, 120, 180].map((s) => (
              <button
                key={s}
                type="button"
                className={`timer-chip ${defaultRestTime === s ? "active" : ""}`}
                onClick={() => {
                  setTempRest(s);
                  onChangeDefaultRestTime(s);
                }}
              >
                {s}s
              </button>
            ))}
          </div>
          <div style={{ marginTop: "8px" }}>
            <input
              type="number"
              className="form-input"
              value={tempRest}
              onChange={(e) => {
                setTempRest(e.target.value);
                const num = parseInt(e.target.value, 10);
                if (num > 0) onChangeDefaultRestTime(num);
              }}
              placeholder={t.customSecPlaceholder}
            />
          </div>
        </div>

        {/* Sound & Vibration Alerts */}
        <div style={{ background: "var(--panel2)", borderRadius: "16px", padding: "14px", marginBottom: "16px", border: "1px solid var(--line)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
            <span style={{ fontSize: "13px", fontWeight: 700 }}>{t.soundAlertLabel}</span>
            <button
              type="button"
              className={`btn btn-sm ${soundEnabled ? "btn-primary" : "btn-ghost"}`}
              onClick={onToggleSound}
            >
              {soundEnabled ? t.statusEnabled : t.statusDisabled}
            </button>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "13px", fontWeight: 700 }}>{t.vibrationAlertLabel}</span>
            <button
              type="button"
              className={`btn btn-sm ${vibrationEnabled ? "btn-primary" : "btn-ghost"}`}
              onClick={onToggleVibration}
            >
              {vibrationEnabled ? t.statusEnabled : t.statusDisabled}
            </button>
          </div>
        </div>

        {/* Danger zone & Resets */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ width: "100%", color: "var(--warn)", borderColor: "rgba(251, 191, 36, 0.3)" }}
            onClick={() => {
              if (confirm(t.resetTodayConfirm)) {
                onResetToday();
                onClose();
              }
            }}
          >
            {t.resetTodaySectionBtn}
          </button>

          <button
            type="button"
            className="btn btn-danger"
            style={{ width: "100%" }}
            onClick={() => {
              if (confirm(t.resetPlanConfirm)) {
                onResetToDefaultPlan();
                onClose();
              }
            }}
          >
            {t.restoreDefaultPlanSectionBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
