import React, { useState, useEffect } from "react";
import { playBeep, playTimerDoneSound } from "../utils/audio";

export default function FloatingTimer({
  isOpen,
  timeLeft,
  setTimeLeft,
  exerciseName,
  onClose,
  soundEnabled = true,
  vibrationEnabled = true,
  t,
  lang = "ar"
}) {
  const [isPaused, setIsPaused] = useState(false);
  const [showPresets, setShowPresets] = useState(false);

  useEffect(() => {
    if (!isOpen || isPaused) return;

    if (timeLeft <= 0) {
      if (soundEnabled) {
        playTimerDoneSound();
      } else if (vibrationEnabled && navigator.vibrate) {
        navigator.vibrate([200, 100, 200]);
      }
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (soundEnabled) playTimerDoneSound();
          return 0;
        }
        if (prev <= 4 && soundEnabled) {
          playBeep(600, 0.08);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, isPaused, timeLeft, soundEnabled, vibrationEnabled, setTimeLeft]);

  if (!isOpen) return null;

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");
  const isFinished = timeLeft <= 0;

  const adjustTime = (delta) => {
    setTimeLeft((prev) => Math.max(0, prev + delta));
  };

  const setPreset = (sec) => {
    setTimeLeft(sec);
    setIsPaused(false);
    setShowPresets(false);
  };

  return (
    <div className="floating-timer" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="timer-left">
        <div
          className="timer-display-num"
          style={{ color: isFinished ? "var(--green)" : "#fff" }}
        >
          {isFinished ? t.timerFinished : `${minutes}:${seconds}`}
        </div>
        <div className="timer-label-box">
          <small>{t.timerHeader}</small>
          <span>{exerciseName || t.timerResting}</span>
        </div>
      </div>

      <div className="timer-right-actions">
        {!isFinished && (
          <>
            <button
              className="timer-btn-pill"
              onClick={() => adjustTime(15)}
              title="+15s"
            >
              +15s
            </button>
            <button
              className="timer-btn-pill"
              onClick={() => adjustTime(-15)}
              title="-15s"
            >
              -15s
            </button>
            <button
              className="timer-btn-pill"
              onClick={() => setIsPaused(!isPaused)}
              style={{ background: isPaused ? "var(--blue)" : "var(--panel3)" }}
            >
              {isPaused ? t.timerResume : t.timerPause}
            </button>
          </>
        )}

        <button
          className="timer-btn-pill"
          onClick={() => setShowPresets(!showPresets)}
          title={t.timerAdjustTime}
        >
          {t.timerAdjustTime}
        </button>

        <button
          className="timer-btn-pill"
          onClick={onClose}
          style={{ background: "rgba(248, 113, 113, 0.2)", borderColor: "rgba(248, 113, 113, 0.4)", color: "#fca5a5" }}
        >
          {t.timerClose}
        </button>
      </div>

      {showPresets && (
        <div
          style={{
            position: "absolute",
            bottom: "100%",
            left: "0",
            right: "0",
            marginBottom: "8px",
            background: "var(--panel)",
            border: "1px solid var(--line-active)",
            borderRadius: "14px",
            padding: "10px",
            display: "flex",
            gap: "6px",
            flexWrap: "wrap",
            boxShadow: "var(--shadow)"
          }}
        >
          <span style={{ fontSize: "11px", color: "var(--muted)", width: "100%", marginBottom: "4px" }}>
            {t.timerQuickPresets}
          </span>
          {[30, 45, 60, 75, 90, 120, 180].map((s) => (
            <button
              key={s}
              className="timer-chip"
              onClick={() => setPreset(s)}
            >
              {s} {t.secondsUnit}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
