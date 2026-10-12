import React from "react";
import { TRANSLATIONS } from "../data/translations";

export default function BottomNav({ activeTab, onChangeTab, t = TRANSLATIONS.ar }) {
  const currentT = t || TRANSLATIONS.ar;

  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-inner">
        <button
          className={`nav-tab-btn ${activeTab === "home" ? "active" : ""}`}
          onClick={() => onChangeTab("home")}
        >
          <span className="tab-icon">🏠</span>
          <span>{currentT.tabHome}</span>
        </button>

        <button
          className={`nav-tab-btn ${activeTab === "workout" ? "active" : ""}`}
          onClick={() => onChangeTab("workout")}
        >
          <span className="tab-icon">🏋️</span>
          <span>{currentT.tabWorkout}</span>
        </button>

        <button
          className={`nav-tab-btn ${activeTab === "routine" ? "active" : ""}`}
          onClick={() => onChangeTab("routine")}
        >
          <span className="tab-icon">📅</span>
          <span>{currentT.tabRoutine}</span>
        </button>

        <button
          className={`nav-tab-btn ${activeTab === "library" ? "active" : ""}`}
          onClick={() => onChangeTab("library")}
        >
          <span className="tab-icon">📚</span>
          <span>{currentT.tabLibrary}</span>
        </button>

        <button
          className={`nav-tab-btn ${activeTab === "settings" ? "active" : ""}`}
          onClick={() => onChangeTab("settings")}
        >
          <span className="tab-icon">⚙️</span>
          <span>{currentT.tabSettings}</span>
        </button>
      </div>
    </nav>
  );
}
