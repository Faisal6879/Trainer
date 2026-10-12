import React from "react";
import ExerciseCard from "../components/ExerciseCard";
import { getLocalizedDay } from "../data/translations";

export default function WorkoutView({
  plan,
  order,
  currentWorkoutId,
  onSelectWorkout,
  onOpenAddExercise,
  sessionProgress,
  weights,
  onUpdateSets,
  onToggleComplete,
  onUpdateWeight,
  onStartRest,
  onMoveExercise,
  onEditExercise,
  onDeleteExercise,
  onMoveUp,
  onMoveDown,
  lang = "ar",
  t
}) {
  const currentDayRaw = plan[currentWorkoutId] || (order.length > 0 ? plan[order[0]] : null);
  const activeDayId = currentWorkoutId || order[0];

  if (!currentDayRaw) {
    return (
      <div style={{ padding: "40px 14px", textAlign: "center" }} dir={lang === "ar" ? "rtl" : "ltr"}>
        <h3>{lang === "de" ? "Noch keine Trainingstage vorhanden" : "لا توجد أيام تدريبية بعد"}</h3>
        <p style={{ color: "var(--muted)" }}>{lang === "de" ? "Füge einen neuen Trainingstag hinzu, um zu beginnen" : "أضف يوماً تدريبياً جديداً للبدء"}</p>
      </div>
    );
  }

  const currentDay = getLocalizedDay({ ...currentDayRaw, id: activeDayId }, lang);

  const exercises = currentDayRaw.exercises || [];
  const completedCount = exercises.filter((e) => sessionProgress?.[e.id]?.isDone).length;
  const totalCount = exercises.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="workout-view" dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* Day Selector Pills */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          overflowX: "auto",
          padding: "10px 0 4px",
          scrollbarWidth: "none"
        }}
      >
        {order.map((dayId) => {
          const rawD = plan[dayId];
          if (!rawD) return null;
          const d = getLocalizedDay({ ...rawD, id: dayId }, lang);
          const isSelected = dayId === activeDayId;
          return (
            <button
              key={dayId}
              type="button"
              className={`btn btn-sm ${isSelected ? "btn-primary" : "btn-ghost"}`}
              style={{ whiteSpace: "nowrap" }}
              onClick={() => onSelectWorkout(dayId)}
            >
              <span>{d.emoji}</span>
              <span>{d.short || d.title}</span>
            </button>
          );
        })}
      </div>

      {/* Workout Head Banner */}
      <div className="workout-header">
        <div className="workout-header-top">
          <div>
            <div className="eyebrow" style={{ color: currentDay.accent || "var(--blue)" }}>
              {currentDay.emoji} {t.workoutSessionBadge}
            </div>
            <h2>{currentDay.title}</h2>
            <p>{currentDay.desc || (lang === "de" ? "Übungen für diese Einheit" : "تمارين مخصصة لهذا اليوم")}</p>
          </div>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => onOpenAddExercise(activeDayId)}
          >
            {t.addExerciseBtn}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="progress-box">
          <div className="progress-label-row">
            <span>{t.progressTitle} {completedCount} {t.todayCompletedExercises} {totalCount}</span>
            <span>{progressPct}%</span>
          </div>
          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill"
              style={{
                width: `${progressPct}%`,
                background: currentDay.accent ? `linear-gradient(90deg, #4e7cff, ${currentDay.accent})` : undefined
              }}
            />
          </div>
        </div>
      </div>

      {/* Exercises List */}
      <div style={{ marginTop: "14px" }}>
        {exercises.length === 0 ? (
          <div
            style={{
              padding: "40px 14px",
              textAlign: "center",
              background: "var(--panel)",
              borderRadius: "18px",
              border: "1px dashed var(--line)"
            }}
          >
            <p style={{ color: "var(--muted)", margin: "0 0 12px" }}>
              {t.noExercisesDay}
            </p>
            <button
              className="btn btn-primary"
              onClick={() => onOpenAddExercise(activeDayId)}
            >
              {t.addFirstExerciseBtn}
            </button>
          </div>
        ) : (
          exercises.map((ex, index) => {
            const isCompleted = !!sessionProgress?.[ex.id]?.isDone;
            const setsDone = sessionProgress?.[ex.id]?.setsDone || 0;
            const weightData = weights?.[ex.id];

            return (
              <ExerciseCard
                key={ex.id}
                exercise={ex}
                index={index}
                setsDone={setsDone}
                isCompleted={isCompleted}
                weightData={weightData}
                onUpdateSets={onUpdateSets}
                onToggleComplete={onToggleComplete}
                onUpdateWeight={onUpdateWeight}
                onStartRest={onStartRest}
                onMoveExercise={onMoveExercise}
                onEditExercise={onEditExercise}
                onDeleteExercise={onDeleteExercise}
                onMoveUp={onMoveUp}
                onMoveDown={onMoveDown}
                isFirst={index === 0}
                isLast={index === exercises.length - 1}
                lang={lang}
                t={t}
              />
            );
          })
        )}
      </div>

      {exercises.length > 0 && (
        <div style={{ textAlign: "center", margin: "20px 0" }}>
          <button
            className="btn btn-ghost"
            style={{ width: "100%", padding: "12px" }}
            onClick={() => onOpenAddExercise(activeDayId)}
          >
            {t.addAnotherExerciseBtn} {currentDay.title}
          </button>
        </div>
      )}
    </div>
  );
}
