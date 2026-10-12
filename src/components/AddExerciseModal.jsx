import React, { useState, useEffect } from "react";
import { DEFAULT_LIBRARY } from "../data/defaultPlan";

export default function AddExerciseModal({
  isOpen,
  onClose,
  onSave,
  editData = null,
  dayTitle = "",
  lang = "ar",
  t
}) {
  const [name, setName] = useState("");
  const [muscle, setMuscle] = useState("");
  const [sets, setSets] = useState(3);
  const [reps, setReps] = useState("8–12");
  const [rest, setRest] = useState(60);
  const [tip, setTip] = useState("");
  const [initialWeight, setInitialWeight] = useState("");

  useEffect(() => {
    if (editData) {
      setName(editData.name || editData.id || "");
      setMuscle(editData.muscle || "");
      setSets(editData.sets || 3);
      setReps(editData.reps || "8–12");
      setRest(editData.rest || 60);
      setTip(editData.tip || "");
      setInitialWeight("");
    } else {
      setName("");
      setMuscle("");
      setSets(3);
      setReps("8–12");
      setRest(60);
      setTip("");
      setInitialWeight("");
    }
  }, [editData, isOpen]);

  if (!isOpen) return null;

  const handleSelectFromLibrary = (libItem) => {
    setName(libItem.label);
    setMuscle(libItem.group);
    setTip(libItem.note || "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert(lang === "de" ? "Bitte gib einen Übungsnamen ein" : "الرجاء كتابة اسم التمرين");
      return;
    }

    const exerciseObj = {
      id: editData ? editData.id : `custom-${Date.now()}`,
      name: name.trim(),
      muscle: muscle.trim() || (lang === "de" ? "Allgemein" : "عام"),
      sets: parseInt(sets, 10) || 3,
      reps: reps.trim() || "8–12",
      rest: parseInt(rest, 10) || 60,
      tip: tip.trim()
    };

    onSave(exerciseObj, initialWeight);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-header">
          <h3>
            {editData ? t.editExerciseModalTitle : `${t.addExerciseModalTitle} (${dayTitle})`}
          </h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Quick select from library suggestions */}
        {!editData && (
          <div style={{ marginBottom: "14px" }}>
            <span style={{ fontSize: "11px", color: "var(--muted)", display: "block", marginBottom: "6px" }}>
              {t.suggestedExercises}
            </span>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {DEFAULT_LIBRARY.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleSelectFromLibrary(item)}
                >
                  + {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">{t.exerciseNameLabel}</label>
            <input
              type="text"
              className="form-input"
              placeholder={t.exerciseNamePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t.targetMuscleLabel}</label>
            <input
              type="text"
              className="form-input"
              placeholder={t.targetMusclePlaceholder}
              value={muscle}
              onChange={(e) => setMuscle(e.target.value)}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">{t.setsCountLabel}</label>
              <input
                type="number"
                min="1"
                max="10"
                className="form-input"
                value={sets}
                onChange={(e) => setSets(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t.repsRangeLabel}</label>
              <input
                type="text"
                className="form-input"
                placeholder={t.repsPlaceholder}
                value={reps}
                onChange={(e) => setReps(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">{t.restSecLabel}</label>
              <input
                type="number"
                min="10"
                step="5"
                className="form-input"
                value={rest}
                onChange={(e) => setRest(e.target.value)}
              />
            </div>

            {!editData && (
              <div className="form-group">
                <label className="form-label">{t.initialWeightLabel}</label>
                <input
                  type="number"
                  step="0.5"
                  className="form-input"
                  placeholder="0"
                  value={initialWeight}
                  onChange={(e) => setInitialWeight(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">{t.formTipLabel}</label>
            <textarea
              rows="3"
              className="form-textarea"
              placeholder={t.formTipPlaceholder}
              value={tip}
              onChange={(e) => setTip(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              {editData ? t.saveChangesBtn : t.addExerciseSubmitBtn}
            </button>
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              {t.cancelBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
