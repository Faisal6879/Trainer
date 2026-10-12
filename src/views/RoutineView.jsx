import React, { useState } from "react";
import { DEFAULT_NAMES } from "../data/defaultPlan";
import { GERMAN_PLAN_DATA, GERMAN_EXERCISE_DATA } from "../data/translations";

export default function RoutineView({
  plan,
  order,
  activeTodayId,
  onSetActiveToday,
  onOpenAddDay,
  onOpenEditDay,
  onDeleteDay,
  onMoveDayUp,
  onMoveDayDown,
  onOpenWorkout,
  onOpenAddExercise,
  onMoveExercise,
  onDeleteExercise,
  lang = "ar",
  t
}) {
  const [expandedDayId, setExpandedDayId] = useState(null);

  const toggleExpand = (dayId) => {
    setExpandedDayId((prev) => (prev === dayId ? null : dayId));
  };

  const getDayTitle = (dayId, original) => {
    if (lang === "de" && GERMAN_PLAN_DATA[dayId]) {
      return GERMAN_PLAN_DATA[dayId].title;
    }
    return original;
  };

  const getDayDesc = (dayId, original) => {
    if (lang === "de" && GERMAN_PLAN_DATA[dayId]) {
      return GERMAN_PLAN_DATA[dayId].desc;
    }
    return original;
  };

  const getExerciseName = (ex) => {
    if (lang === "de" && GERMAN_EXERCISE_DATA[ex.id]) {
      return GERMAN_EXERCISE_DATA[ex.id].name;
    }
    return ex.name || DEFAULT_NAMES[ex.id] || ex.id;
  };

  const getExerciseMuscle = (ex) => {
    if (lang === "de" && GERMAN_EXERCISE_DATA[ex.id]) {
      return GERMAN_EXERCISE_DATA[ex.id].muscle;
    }
    return ex.muscle;
  };

  return (
    <div className="routine-view" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="section-head">
        <div>
          <h3>{t.routineHeadTitle}</h3>
          <p>{t.routineHeadDesc}</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={onOpenAddDay}>
          {t.addNewDayBtn}
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
        {order.map((dayId, index) => {
          const d = plan[dayId];
          if (!d) return null;
          const isToday = dayId === activeTodayId;
          const isExpanded = expandedDayId === dayId;
          const exercises = d.exercises || [];

          const title = getDayTitle(dayId, d.title);
          const desc = getDayDesc(dayId, d.desc);

          return (
            <div
              key={dayId}
              style={{
                background: "var(--panel)",
                border: `1px solid ${isToday ? "var(--blue)" : "var(--line)"}`,
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: isToday ? "0 4px 20px rgba(78, 124, 255, 0.2)" : "none"
              }}
            >
              {/* Day Header Row */}
              <div
                style={{
                  padding: "14px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer"
                }}
                onClick={() => toggleExpand(dayId)}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "24px" }}>{d.emoji}</span>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <h4 style={{ margin: 0, fontSize: "16px", fontWeight: 900 }}>
                        {title}
                      </h4>
                      {isToday && (
                        <span
                          style={{
                            background: "var(--blue)",
                            color: "#fff",
                            fontSize: "10px",
                            fontWeight: 800,
                            padding: "2px 8px",
                            borderRadius: "999px"
                          }}
                        >
                          {t.todayBadge}
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                      {exercises.length} {t.exercisesCount} • {desc || (lang === "de" ? "Ohne Beschreibung" : "بدون وصف")}
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontSize: "13px", color: "var(--muted)" }}>
                    {isExpanded ? "▲" : "▼"}
                  </span>
                </div>
              </div>

              {/* Day Action Buttons Bar */}
              <div
                style={{
                  display: "flex",
                  gap: "6px",
                  padding: "8px 16px",
                  background: "var(--panel2)",
                  borderTop: "1px solid var(--line)",
                  flexWrap: "wrap",
                  alignItems: "center"
                }}
              >
                {!isToday && (
                  <button
                    className="btn btn-ghost btn-sm"
                    style={{ fontSize: "11px" }}
                    onClick={() => onSetActiveToday(dayId)}
                  >
                    {t.setAsTodayBtn}
                  </button>
                )}

                <button
                  className="btn btn-ghost btn-sm"
                  style={{ fontSize: "11px" }}
                  onClick={() => onOpenWorkout(dayId)}
                >
                  {t.openDayWorkoutBtn}
                </button>

                <button
                  className="btn btn-ghost btn-sm"
                  style={{ fontSize: "11px" }}
                  onClick={() => onOpenAddExercise(dayId)}
                >
                  {t.addExerciseBtn}
                </button>

                <button
                  className="btn btn-ghost btn-sm"
                  style={{ fontSize: "11px" }}
                  onClick={() => onOpenEditDay(d)}
                >
                  {t.editDayBtn}
                </button>

                {index > 0 && (
                  <button
                    className="btn btn-ghost btn-sm"
                    style={{ fontSize: "11px" }}
                    onClick={() => onMoveDayUp(index)}
                    title={t.moveUpBtn}
                  >
                    ⬆️
                  </button>
                )}

                {index < order.length - 1 && (
                  <button
                    className="btn btn-ghost btn-sm"
                    style={{ fontSize: "11px" }}
                    onClick={() => onMoveDayDown(index)}
                    title={t.moveDownBtn}
                  >
                    ⬇️
                  </button>
                )}

                <button
                  className="btn btn-ghost btn-sm"
                  style={{ fontSize: "11px", color: "var(--danger)", marginInlineStart: "auto" }}
                  onClick={() => {
                    if (confirm(t.deleteDayConfirm)) {
                      onDeleteDay(dayId);
                    }
                  }}
                >
                  {t.deleteBtn}
                </button>
              </div>

              {/* Expanded Exercises Sub-List */}
              {isExpanded && (
                <div style={{ padding: "12px 16px", background: "var(--panel)" }}>
                  <h5 style={{ margin: "0 0 10px", fontSize: "13px", color: "var(--muted)" }}>
                    {t.exercisesOfThisDay} ({exercises.length}):
                  </h5>
                  {exercises.length === 0 ? (
                    <p style={{ margin: 0, fontSize: "12px", color: "var(--muted)" }}>
                      {t.noExercisesInRoutine}
                    </p>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {exercises.map((ex, exIdx) => {
                        const exName = getExerciseName(ex);
                        const exMuscle = getExerciseMuscle(ex);
                        return (
                          <div
                            key={ex.id}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              padding: "8px 10px",
                              background: "var(--panel2)",
                              borderRadius: "10px",
                              border: "1px solid var(--line)"
                            }}
                          >
                            <div>
                              <div style={{ fontSize: "13px", fontWeight: 800 }}>
                                {exIdx + 1}. {exName}
                              </div>
                              <small style={{ color: "var(--muted)", fontSize: "11px" }}>
                                {exMuscle} • {ex.sets} {t.setsLabel} × {ex.reps} • {ex.rest || 60}s {t.restLabel}
                              </small>
                            </div>

                            <div style={{ display: "flex", gap: "4px" }}>
                              <button
                                className="menu-link-btn"
                                onClick={() => onMoveExercise(ex, dayId)}
                                title={t.moveToDayBtn}
                              >
                                {t.moveExBtn}
                              </button>
                              <button
                                className="menu-link-btn"
                                style={{ color: "var(--danger)" }}
                                onClick={() => onDeleteExercise(dayId, ex.id)}
                                title={t.deleteBtn}
                              >
                                ✕
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: "center", marginTop: "24px" }}>
        <button
          className="btn btn-primary"
          style={{ width: "100%", padding: "14px" }}
          onClick={onOpenAddDay}
        >
          {t.addNewDayBtn}
        </button>
      </div>
    </div>
  );
}
