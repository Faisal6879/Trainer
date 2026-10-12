import React, { useState } from "react";
import { IMAGES } from "../data/images";
import { DEFAULT_NAMES, DEFAULT_PLAN } from "../data/defaultPlan";
import { GERMAN_EXERCISE_DATA, GERMAN_PLAN_DATA } from "../data/translations";

export default function LibraryView({ plan, order, onAddExerciseToDay, lang = "ar", t }) {
  const [filterGroup, setFilterGroup] = useState("all");
  const [selectedEx, setSelectedEx] = useState(null);
  const [targetDayId, setTargetDayId] = useState(order[0] || "");

  // Build a comprehensive list of all known exercises
  const allExercises = [];
  const addedIds = new Set();

  Object.values(DEFAULT_PLAN).forEach((day) => {
    day.exercises.forEach((ex) => {
      if (!addedIds.has(ex.id)) {
        addedIds.add(ex.id);

        let name = DEFAULT_NAMES[ex.id] || ex.id;
        let muscle = ex.muscle;
        let tip = ex.tip;

        if (lang === "de" && GERMAN_EXERCISE_DATA[ex.id]) {
          name = GERMAN_EXERCISE_DATA[ex.id].name;
          muscle = GERMAN_EXERCISE_DATA[ex.id].muscle;
          tip = GERMAN_EXERCISE_DATA[ex.id].tip;
        }

        allExercises.push({
          id: ex.id,
          name,
          rawMuscle: ex.muscle,
          muscle,
          tip,
          sets: ex.sets || 3,
          reps: ex.reps || "8–12",
          rest: ex.rest || 60,
          image: IMAGES[ex.id]?.demo,
          muscleImg: IMAGES[ex.id]?.muscle
        });
      }
    });
  });

  const filtered = allExercises.filter((item) => {
    if (filterGroup === "all") return true;
    const m = item.rawMuscle;
    if (filterGroup === "legs") return m.includes("المقربات") || m.includes("Glutes") || m.includes("السمانة");
    if (filterGroup === "back") return m.includes("Lats") || m.includes("Back") || m.includes("Traps");
    if (filterGroup === "chest") return m.includes("Chest") || m.includes("صدر");
    if (filterGroup === "arms") return m.includes("Biceps") || m.includes("Triceps") || m.includes("Shoulders") || m.includes("Forearms");
    if (filterGroup === "core") return m.includes("Core") || m.includes("Abs") || m.includes("بطن");
    return true;
  });

  const handleOpenAddModal = (ex) => {
    setSelectedEx(ex);
    setTargetDayId(order[0] || "");
  };

  const handleConfirmAdd = () => {
    if (!targetDayId) {
      alert(lang === "de" ? "Bitte wähle einen Trainingstag aus" : "الرجاء اختيار اليوم التدريبي");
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
    const targetTitle = lang === "de" && GERMAN_PLAN_DATA[targetDayId] ? GERMAN_PLAN_DATA[targetDayId].title : plan[targetDayId]?.title;
    alert(lang === "de" ? `Übung ${selectedEx.name} wurde zu ${targetTitle} hinzugefügt` : `تمت إضافة تمرين ${selectedEx.name} إلى ${targetTitle}`);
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
                  const dayTitle = lang === "de" && GERMAN_PLAN_DATA[dayId] ? GERMAN_PLAN_DATA[dayId].title : plan[dayId]?.title;
                  return (
                    <option key={dayId} value={dayId}>
                      {plan[dayId]?.emoji} {dayTitle}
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
