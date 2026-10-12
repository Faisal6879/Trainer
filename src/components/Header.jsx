import React from "react";
import { TRANSLATIONS } from "../data/translations";

export default function Header({
  onOpenSettings,
  onResetToday,
  activeDayTitle,
  lang = "ar",
  onToggleLanguage,
  currentUser = null,
  onOpenLogin,
  t = TRANSLATIONS.ar
}) {
  const currentT = t || TRANSLATIONS[lang] || TRANSLATIONS.ar;

  return (
    <header className="topbar">
      <div className="topbar-content">
        <div className="brand">
          <div className="logo-badge">⚡</div>
          <div className="brand-text">
            <h1>{currentT.appTitle}</h1>
            <small>{activeDayTitle || currentT.appSubtitle}</small>
          </div>
        </div>

        <div className="topbar-actions">
          {/* Language Switcher */}
          <button
            className="btn btn-ghost btn-sm"
            onClick={onToggleLanguage}
            title={lang === "ar" ? "Auf Deutsch umschalten" : "التبديل إلى العربية"}
            style={{ fontWeight: 800, padding: "5px 10px", fontSize: "12px" }}
          >
            {lang === "ar" ? "🇩🇪 Deutsch" : "🇸🇦 العربية"}
          </button>

          {/* User Account / Login Button */}
          {currentUser ? (
            <button
              className="btn btn-ghost btn-sm"
              onClick={onOpenSettings}
              title={`${currentUser.email} (${currentT.authAccountBadge})`}
              style={{ display: "flex", alignItems: "center", gap: "4px", padding: "5px 8px", fontSize: "11px" }}
            >
              <span>👤</span>
              <span style={{ maxWidth: "70px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {currentUser.displayName || currentUser.email.split("@")[0]}
              </span>
            </button>
          ) : (
            <button
              className="btn btn-ghost btn-sm"
              onClick={onOpenLogin}
              style={{ fontSize: "11px", padding: "5px 8px" }}
              title={currentT.authTitleLogin}
            >
              🔑 {lang === "de" ? "Login" : "دخول"}
            </button>
          )}

          <button
            className="btn btn-ghost btn-sm"
            onClick={onOpenSettings}
            title={currentT.settingsModalTitle || "Einstellungen"}
            style={{ fontSize: "15px", padding: "6px 10px" }}
          >
            ⚙️
          </button>

          <button
            className="btn btn-ghost btn-sm"
            onClick={onResetToday}
            title={currentT.resetTodayBtn}
          >
            {currentT.resetTodayBtn}
          </button>
        </div>
      </div>
    </header>
  );
}
