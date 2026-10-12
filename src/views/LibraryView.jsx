import React, { useState } from "react";
import { IMAGES } from "../data/images";
import { DEFAULT_PLAN } from "../data/defaultPlan";
import { getLocalizedExercise, getLocalizedDay } from "../data/translations";

const CATEGORY_MAP = {
  chest: ["barbell-bench-press", "dumbbell-incline-bench-press", "push-up"],
  back: ["dumbbell-row-unilateral", "dumbbell-rear-delt-fly", "dumbbell-shrug"],
  legs: [
    "adductor-dynamic",
    "dumbbell-glute-bridge",
    "dumbbell-calf-raise",
    "dumbbell-seated-calf-raise",
    "adductor-static"
  ],
  arms: [
    "dumbbell-seated-overhead-press",
    "dumbbell-lateral-raise",
    "dumbbell-hammer-curl",
    "ez-bar-curl",
    "dumbbell-skullcrusher",
    "dumbbell-wrist-extension",
    "hand-gripper"
  ],
  core: ["crunches", "dumbbell-russian-twist", "long-lever-plank"]
};

export default function LibraryView({ plan, order, onAddExerciseToDay, lang = "ar", t }) {
  const [filterGroup, setFilterGroup] = useState("all");
  const [selectedEx, setSelectedEx] = useState(null);
  const [targetDayId, setTargetDayId] = useState(order[0] || "");

  // Build list of all exercises with localization
  const allExercises = [];
  const addedIds = new Set();

  Object.values(DEFAULT_PLAN).forEach((day) => {
    day.exercises.forEach((ex) => {
      if (!addedIds.has(ex.id)) {
        addedIds.add(ex.id);
        const loc = getLocalizedExercise(ex, lang);

        allExercises.push({
          id: ex.id,
          name: loc.name,
          muscle: loc.muscle,
          tip: loc.tip,
          sets: ex.sets || 3,
          reps: loc.reps || ex.reps || "8–12",
          rest: ex.rest || 60,
          image: IMAGES[ex.id]?.demo,
          muscleImg: IMAGES[ex.id]?.muscle
        });
      }
    });
  });

  const filtered = allExercises.filter((item) => {
    if (filterGroup === "all") return true;
    const allowedIds = CATEGORY_MAP[filterGroup] || [];
    return allowedIds.includes(item.id);
  });

  const handleOpenAddModal = (ex) => {
    setSelectedEx(ex);
    setTargetDayId(order[0] || "");
  };

  const handleConfirmAdd = () => {
    if (!targetDayId) {
      alert(t.selectDayWarning || (lang === "de" ? "Bitte wähle einen Trainingstag aus" : "الرجاء اختيار اليوم التدريبي"));
      return;
    }
    onAddExerciseToDay(targetDayId, {
      id: `${selectedEx.id}-${Date.now()}`,
      name: selectedEx.name,
      muscle: selectedEx.muscle,
      tip: selectedEx.tip,
      sets: selectedEx.sets,
      reps: selectedEx.reps,
      rest: selectedEx.rest
    });
    const targetDay = getLocalizedDay({ ...plan[targetDayId], id: targetDayId }, lang);
    const targetTitle = targetDay.title || plan[targetDayId]?.title;
    alert(
      lang === "de"
        ? `Übung "${selectedEx.name}" wurde zu "${targetTitle}" hinzugefügt!`
        : `تمت إضافة تمرين "${selectedEx.name}" إلى "${targetTitle}" بنجاح!`
    );
    setSelectedEx(null);
  };

  return (
    <div className="library-view" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="section-head">
        <div>
          <h3>{t.libraryHeadTitle}</h3>
          <p>{t.libraryHeadDesc}</p>
        </div>
      </div>

      {/* Filter Chips */}
      <div
        style={{
          display: "flex",
          gap: "6px",
          overflowX: "auto",
          paddingBottom: "8px",
          marginBottom: "12px",
          scrollbarWidth: "none"
        }}
      >
        {[
          { id: "all", label: t.filterAll },
          { id: "chest", label: t.filterChest },
          { id: "back", label: t.filterBack },
          { id: "legs", label: t.filterLegs },
          { id: "arms", label: t.filterArms },
          { id: "core", label: t.filterCore }
        ].map((btn) => (
          <button
            key={btn.id}
            className={`btn btn-sm ${filterGroup === btn.id ? "btn-primary" : "btn-ghost"}`}
            style={{ whiteSpace: "nowrap" }}
            onClick={() => setFilterGroup(btn.id)}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Library Grid */}
      <div className="library-grid">
        {filtered.map((item) => (
          <article key={item.id} className="lib-item">
            {item.image ? (
              <img src={item.image} alt={item.name} loading="lazy" />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100px",
                  background: "var(--panel2)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: "24px"
                }}
              >
                🏋️
              </div>
            )}
            <div className="lib-content">
              <span className="stat-pill" style={{ fontSize: "10px", padding: "3px 6px" }}>
                {item.muscle}
              </span>
              <h4 style={{ textAlign: lang === "ar" ? "right" : "left" }}>{item.name}</h4>
              <p>{item.tip || (lang === "de" ? "Grundübung im Plan" : "تمرين أساسي في الخطة")}</p>
              <div style={{ marginTop: "8px" }}>
                <button
                  className="btn btn-ghost btn-sm"
                  style={{ fontSize: "11px", borderColor: "var(--blue)", color: "var(--blue)" }}
                  onClick={() => handleOpenAddModal(item)}
                >
                  {t.addToWorkoutBtn}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Add To Day Picker Modal */}
      {selectedEx && (
        <div className="modal-overlay" onClick={() => setSelectedEx(null)} dir={lang === "ar" ? "rtl" : "ltr"}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-handle" />
            <div className="sheet-header">
              <h3>{t.addToScheduleTitle}</h3>
              <button className="close-btn" onClick={() => setSelectedEx(null)}>✕</button>
            </div>
            <p style={{ marginTop: 0 }}>
              {t.exerciseIndexPrefix}: <b>{selectedEx.name}</b>
            </p>
            <div className="form-group">
              <label className="form-label">{t.chooseDayTarget}</label>
              <select
                className="form-select"
                value={targetDayId}
                onChange={(e) => setTargetDayId(e.target.value)}
              >
                {order.map((dayId) => {
                  const d = plan[dayId];
                  const dayObj = getLocalizedDay({ ...d, id: dayId }, lang);
                  return (
                    <option key={dayId} value={dayId}>
                      {d?.emoji} {dayObj.title}
                    </option>
                  );
                })}
              </select>
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleConfirmAdd}>
                {t.addExerciseNowBtn}
              </button>
              <button className="btn btn-ghost" onClick={() => setSelectedEx(null)}>
                {t.cancelBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
