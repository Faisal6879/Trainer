import React, { useState } from "react";
import { DEFAULT_NAMES } from "../data/defaultPlan";
import { GERMAN_EXERCISE_DATA, GERMAN_PLAN_DATA } from "../data/translations";

export default function MoveExerciseModal({
  isOpen,
  onClose,
  exercise,
  currentDayId,
  days,
  onConfirmMove,
  lang = "ar",
  t
}) {
  const [selectedDayId, setSelectedDayId] = useState("");

  if (!isOpen || !exercise) return null;

  let exerciseName = exercise.name || DEFAULT_NAMES[exercise.id] || exercise.id;
  if (lang === "de" && GERMAN_EXERCISE_DATA[exercise.id]) {
    exerciseName = GERMAN_EXERCISE_DATA[exercise.id].name;
  }

  const otherDays = days.filter((d) => d.id !== currentDayId);

  const handleMove = () => {
    if (!selectedDayId) {
      alert(lang === "de" ? "Bitte wähle einen Zieltag aus" : "الرجاء اختيار اليوم المراد النقل إليه");
      return;
    }
    onConfirmMove(exercise, currentDayId, selectedDayId);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-header">
          <h3>{t.moveExerciseModalTitle}</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <p style={{ fontSize: "13px", color: "var(--text-dim)", marginTop: 0 }}>
          {t.movingExerciseLabel} <b style={{ color: "var(--blue)" }}>{exerciseName}</b>
        </p>

        <div className="form-group">
          <label className="form-label">{t.chooseTargetDayLabel}</label>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {otherDays.map((d) => {
              const dayTitle = lang === "de" && GERMAN_PLAN_DATA[d.id] ? GERMAN_PLAN_DATA[d.id].title : d.title;
              return (
                <label
                  key={d.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "12px",
                    borderRadius: "14px",
                    background: selectedDayId === d.id ? "var(--panel3)" : "var(--panel2)",
                    border: `1px solid ${selectedDayId === d.id ? "var(--blue)" : "var(--line)"}`,
                    cursor: "pointer",
                    transition: "all 0.15s ease"
                  }}
                >
                  <input
                    type="radio"
                    name="targetDay"
                    value={d.id}
                    checked={selectedDayId === d.id}
                    onChange={() => setSelectedDayId(d.id)}
                    style={{ accentColor: "var(--blue)" }}
                  />
                  <span style={{ fontSize: "22px" }}>{d.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: "14px" }}>{dayTitle}</div>
                    <div style={{ fontSize: "11px", color: "var(--muted)" }}>
                      {t.currentlyHasExercises} {d.exercises?.length || 0} {t.exercisesCount}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: 1 }}
            disabled={!selectedDayId}
            onClick={handleMove}
          >
            {t.confirmMoveBtn}
          </button>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            {t.cancelBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
