import React, { useState, useEffect } from "react";

const EMOJI_OPTIONS = ["🏋️", "🦵", "⚡", "💪", "🔥", "🏃", "🥊", "🧘", "🎯", "🛡️"];
const COLOR_OPTIONS = ["#4e7cff", "#55d98a", "#ffc857", "#ff6b8a", "#a855f7", "#38bdf8", "#f97316"];

export default function DayEditModal({
  isOpen,
  onClose,
  onSave,
  editDay = null,
  lang = "ar",
  t
}) {
  const [title, setTitle] = useState("");
  const [short, setShort] = useState("");
  const [emoji, setEmoji] = useState("🏋️");
  const [accent, setAccent] = useState("#4e7cff");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    if (editDay) {
      setTitle(editDay.title || "");
      setShort(editDay.short || "");
      setEmoji(editDay.emoji || "🏋️");
      setAccent(editDay.accent || "#4e7cff");
      setDesc(editDay.desc || "");
    } else {
      setTitle("");
      setShort("");
      setEmoji("🏋️");
      setAccent("#4e7cff");
      setDesc("");
    }
  }, [editDay, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert(t.enterDayTitleWarning || (lang === "de" ? "Bitte gib einen Namen für den Trainingstag ein" : "الرجاء كتابة عنوان اليوم التدريبي"));
      return;
    }

    const dayObj = {
      id: editDay ? editDay.id : `day-${Date.now()}`,
      title: title.trim(),
      short: short.trim() || title.trim().slice(0, 10),
      emoji,
      accent,
      desc: desc.trim(),
      exercises: editDay ? editDay.exercises : []
    };

    onSave(dayObj);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-header">
          <h3>{editDay ? t.dayEditModalEditTitle : t.dayEditModalAddTitle}</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">{t.dayTitleLabel}</label>
            <input
              type="text"
              className="form-input"
              placeholder={t.dayTitlePlaceholder}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t.shortNameLabel}</label>
            <input
              type="text"
              className="form-input"
              placeholder={t.shortNamePlaceholder}
              value={short}
              onChange={(e) => setShort(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t.dayEmojiLabel}</label>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", margin: "6px 0" }}>
              {EMOJI_OPTIONS.map((em) => (
                <button
                  key={em}
                  type="button"
                  className="btn btn-ghost"
                  style={{
                    fontSize: "22px",
                    padding: "8px 12px",
                    borderColor: emoji === em ? "var(--blue)" : "var(--line)",
                    background: emoji === em ? "var(--panel3)" : "var(--panel2)"
                  }}
                  onClick={() => setEmoji(em)}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">{t.accentColorLabel}</label>
            <div style={{ display: "flex", gap: "10px", margin: "6px 0" }}>
              {COLOR_OPTIONS.map((col) => (
                <button
                  key={col}
                  type="button"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor: col,
                    border: accent === col ? "3px solid #fff" : "2px solid transparent",
                    cursor: "pointer",
                    boxShadow: accent === col ? `0 0 12px ${col}` : "none"
                  }}
                  onClick={() => setAccent(col)}
                />
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">{t.dayDescLabel}</label>
            <textarea
              rows="2"
              className="form-textarea"
              placeholder={t.dayDescPlaceholder}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              {t.saveDayBtn}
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
