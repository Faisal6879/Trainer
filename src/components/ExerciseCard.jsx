import React from "react";
import { IMAGES } from "../data/images";
import { DEFAULT_NAMES } from "../data/defaultPlan";
import { GERMAN_EXERCISE_DATA } from "../data/translations";

export default function ExerciseCard({
  exercise,
  index,
  setsDone,
  isCompleted,
  weightData,
  onUpdateSets,
  onToggleComplete,
  onUpdateWeight,
  onStartRest,
  onMoveExercise,
  onEditExercise,
  onDeleteExercise,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
  lang = "ar",
  t
}) {
  const imageInfo = IMAGES[exercise.id] || {};

  // German or Arabic content localization
  let displayName = exercise.name || DEFAULT_NAMES[exercise.id] || exercise.id;
  let muscleName = exercise.muscle;
  let tipText = exercise.tip;

  if (lang === "de") {
    if (GERMAN_EXERCISE_DATA[exercise.id]) {
      displayName = GERMAN_EXERCISE_DATA[exercise.id].name;
      muscleName = GERMAN_EXERCISE_DATA[exercise.id].muscle;
      tipText = GERMAN_EXERCISE_DATA[exercise.id].tip;
    }
  }

  const currentWeight = weightData?.weight !== undefined ? weightData.weight : "";
  const currentNote = weightData?.note || "";

  const handleWeightChange = (val) => {
    onUpdateWeight(exercise.id, val, currentNote);
  };

  const handleNoteChange = (val) => {
    onUpdateWeight(exercise.id, currentWeight, val);
  };

  const adjustWeightDelta = (delta) => {
    const num = parseFloat(currentWeight) || 0;
    const next = Math.max(0, parseFloat((num + delta).toFixed(1)));
    onUpdateWeight(exercise.id, next, currentNote);
  };

  const setDirectWeight = (w) => {
    onUpdateWeight(exercise.id, w, currentNote);
  };

  const clearWeight = () => {
    onUpdateWeight(exercise.id, "", currentNote);
  };

  return (
    <article
      className={`exercise-card ${isCompleted ? "completed" : ""}`}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      {/* Media: Demo and Muscle diagram */}
      {(imageInfo.demo || exercise.image) && (
        <div className="exercise-media">
          <img
            loading="lazy"
            src={exercise.image || imageInfo.demo}
            alt={`${displayName} demonstration`}
          />
          {imageInfo.muscle && (
            <img
              loading="lazy"
              className="muscle-img"
              src={imageInfo.muscle}
              alt={`${displayName} targeted muscles`}
            />
          )}
        </div>
      )}

      <div className="exercise-body">
        {/* Title and Muscle tag */}
        <div className="exercise-title-row">
          <div>
            <div className="exercise-title" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
              {index + 1}. {displayName}
            </div>
            <div className="exercise-muscle-tag">{muscleName}</div>
          </div>
          <span
            className="stat-pill"
            style={{
              background: isCompleted ? "rgba(74, 222, 128, 0.16)" : "var(--panel2)",
              color: isCompleted ? "var(--green)" : "var(--muted)",
              borderColor: isCompleted ? "rgba(74, 222, 128, 0.4)" : "var(--line)"
            }}
          >
            {isCompleted ? t.completedBadge : `${t.exerciseIndexPrefix} ${index + 1}`}
          </span>
        </div>

        {/* Prescription stats */}
        <div className="stats-row">
          <span className="stat-pill">
            <b>{exercise.sets}</b> {t.setsLabel}
          </span>
          <span className="stat-pill">
            <b>{exercise.reps}</b> {t.repsLabel}
          </span>
          <span className="stat-pill">
            <b>{exercise.rest || 60}s</b> {t.restLabel}
          </span>
        </div>

        {/* Form tip */}
        {tipText && <div className="exercise-tip">{tipText}</div>}

        {/* Weight & Notes Tracker */}
        <div className="weight-section">
          <div className="weight-section-header">
            <span className="weight-title">
              {t.weightLabel}
            </span>
            {currentWeight !== "" && (
              <span className="weight-badge">{currentWeight} kg</span>
            )}
          </div>

          <div className="weight-input-row">
            <input
              type="number"
              step="0.5"
              inputMode="decimal"
              className="weight-input"
              placeholder={t.weightInputPlaceholder}
              value={currentWeight}
              onChange={(e) => handleWeightChange(e.target.value)}
              title={t.weightLabel}
            />
            <input
              type="text"
              className="note-input"
              placeholder={t.noteInputPlaceholder}
              value={currentNote}
              onChange={(e) => handleNoteChange(e.target.value)}
            />
            {currentWeight !== "" && (
              <button
                className="btn btn-ghost btn-sm"
                onClick={clearWeight}
                title={t.clearBtn}
                style={{ color: "var(--danger)" }}
              >
                {t.clearBtn}
              </button>
            )}
          </div>

          {/* Quick Weight Adjust Chips */}
          <div className="weight-quick-chips">
            <span style={{ fontSize: "11px", color: "var(--muted)", alignSelf: "center", marginInlineEnd: "4px" }}>
              {t.quickWeights}
            </span>
            <button className="weight-chip" onClick={() => adjustWeightDelta(2.5)}>+2.5</button>
            <button className="weight-chip" onClick={() => adjustWeightDelta(5)}>+5</button>
            <button className="weight-chip" onClick={() => adjustWeightDelta(10)}>+10</button>
            <button className="weight-chip" onClick={() => adjustWeightDelta(-2.5)}>-2.5</button>
            <button className="weight-chip" onClick={() => adjustWeightDelta(-5)}>-5</button>

            <button className="weight-chip" onClick={() => setDirectWeight(15)}>15kg</button>
            <button className="weight-chip" onClick={() => setDirectWeight(20)}>20kg</button>
            <button className="weight-chip" onClick={() => setDirectWeight(30)}>30kg</button>
            <button className="weight-chip" onClick={() => setDirectWeight(50)}>50kg</button>
            <button className="weight-chip" onClick={() => setDirectWeight(70)}>70kg</button>
          </div>
        </div>

        {/* Set Controls & Rest Timer Button */}
        <div className="exercise-controls">
          <div className="set-stepper">
            <button
              className="set-btn"
              onClick={() => onUpdateSets(exercise.id, Math.max(0, setsDone - 1))}
              disabled={setsDone <= 0}
            >
              −
            </button>
            <span className="set-info">
              {t.setsDoneLabel} {setsDone} / {exercise.sets}
            </span>
            <button
              className="set-btn"
              onClick={() => onUpdateSets(exercise.id, Math.min(exercise.sets, setsDone + 1))}
              disabled={setsDone >= exercise.sets}
            >
              +
            </button>
          </div>

          <button
            className="btn btn-rest"
            onClick={() => onStartRest(exercise.rest || 60, displayName)}
          >
            {t.restTimerBtn} ({exercise.rest || 60}s)
          </button>

          <button
            className={`btn btn-done ${isCompleted ? "is-completed" : ""}`}
            onClick={() => onToggleComplete(exercise.id)}
          >
            {isCompleted ? t.doneBtn : t.finishBtn}
          </button>
        </div>

        {/* Card Management Menu */}
        <div className="card-menu-bar">
          {!isFirst && (
            <button
              className="menu-link-btn"
              onClick={() => onMoveUp(exercise.id)}
              title={t.moveUpBtn}
            >
              {t.moveUpBtn}
            </button>
          )}
          {!isLast && (
            <button
              className="menu-link-btn"
              onClick={() => onMoveDown(exercise.id)}
              title={t.moveDownBtn}
            >
              {t.moveDownBtn}
            </button>
          )}
          <button
            className="menu-link-btn"
            onClick={() => onMoveExercise(exercise)}
            title={t.moveToDayBtn}
          >
            {t.moveToDayBtn}
          </button>
          <button
            className="menu-link-btn"
            onClick={() => onEditExercise(exercise)}
            title={t.editBtn}
          >
            {t.editBtn}
          </button>
          <button
            className="menu-link-btn"
            style={{ color: "var(--danger)" }}
            onClick={() => onDeleteExercise(exercise.id)}
            title={t.deleteBtn}
          >
            {t.deleteBtn}
          </button>
        </div>
      </div>
    </article>
  );
}
