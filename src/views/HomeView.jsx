import React from "react";
import { getLocalizedDay } from "../data/translations";

export default function HomeView({
  plan,
  order,
  activeTodayId,
  onOpenWorkout,
  onOpenDayManagement,
  defaultRestTime,
  onChangeDefaultRestTime,
  onStartRest,
  sessionProgress,
  lang = "ar",
  t
}) {
  const activeDayRaw = plan[activeTodayId] || (order.length > 0 ? plan[order[0]] : null);
  const activeDayId = activeDayRaw ? (plan[activeTodayId] ? activeTodayId : order[0]) : null;
  const activeDay = activeDayRaw ? getLocalizedDay({ ...activeDayRaw, id: activeDayId }, lang) : null;

  const activeExercises = activeDay?.exercises || [];
  const completedCount = activeExercises.filter(
    (e) => sessionProgress?.[e.id]?.isDone
  ).length;
  const totalCount = activeExercises.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="home-view" dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* Hero Card */}
      <div className="hero-card">
        <div className="eyebrow">{t.heroEyebrow}</div>
        <h2 style={{ whiteSpace: "pre-line" }}>
          {t.heroTitle}
        </h2>
        <p>{t.heroDesc}</p>

        <div className="hero-actions">
          {activeDay && (
            <button
              className="btn btn-primary"
              onClick={() => onOpenWorkout(activeDay.id || activeDayId)}
            >
              {t.heroStartBtn} ({activeDay.short || activeDay.title})
            </button>
          )}
          <button
            className="btn btn-ghost"
            onClick={onOpenDayManagement}
          >
            {t.heroManageDaysBtn}
          </button>
        </div>
      </div>

      {/* Rest Timer Customizer on Main Screen */}
      <div className="quick-timer-box">
        <div className="quick-timer-header">
          <span className="quick-timer-title">
            {t.quickTimerTitle}
          </span>
          <span style={{ fontSize: "12px", color: "var(--blue)", fontWeight: 800 }}>
            {defaultRestTime} {t.secondsUnit}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: "12px", color: "var(--muted)" }}>
          {t.quickTimerDesc}
        </p>
        <div className="quick-timer-chips">
          {[30, 45, 60, 75, 90, 120, 180].map((s) => (
            <button
              key={s}
              className={`timer-chip ${defaultRestTime === s ? "active" : ""}`}
              onClick={() => onChangeDefaultRestTime(s)}
            >
              {s} {t.secondsUnit}
            </button>
          ))}
        </div>
        <button
          className="btn btn-ghost"
          style={{ width: "100%", borderColor: "var(--line-active)", color: "#fff", marginTop: "4px" }}
          onClick={() => onStartRest(defaultRestTime, lang === "de" ? "Erholungspause" : "استراحة سريعة")}
        >
          {t.quickTimerStartBtn} ({defaultRestTime}s)
        </button>
      </div>

      {/* Today Active Card */}
      {activeDay && (
        <div className="today-banner">
          <div>
            <div className="eyebrow">{t.todayBannerEyebrow}</div>
            <h3>
              {activeDay.emoji} {activeDay.title}
            </h3>
            <p>
              {completedCount} {t.todayCompletedExercises} {totalCount} {t.todayExercisesDone} ({progressPct}%)
            </p>
          </div>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => onOpenWorkout(activeDay.id || activeDayId)}
          >
            {t.openWorkoutBtn}
          </button>
        </div>
      )}

      {/* Days Grid Section */}
      <div className="section-head">
        <div>
          <h3>{t.workoutDaysHead} ({order.length} {order.length === 1 ? t.daySingular : t.daysPlural})</h3>
          <p>{t.workoutDaysSub}</p>
        </div>
        <button
          className="btn btn-ghost btn-sm"
          onClick={onOpenDayManagement}
        >
          {t.manageDaysBtn}
        </button>
      </div>

      <div className="days-grid">
        {order.map((dayId, idx) => {
          const rawDay = plan[dayId];
          if (!rawDay) return null;
          const d = getLocalizedDay({ ...rawDay, id: dayId }, lang);
          const isToday = dayId === activeTodayId;
          const exCount = d.exercises?.length || 0;

          return (
            <article
              key={dayId}
              className={`day-card ${isToday ? "active-day" : ""}`}
              onClick={() => onOpenWorkout(dayId)}
            >
              <div className="day-card-top">
                <span className="day-tag">
                  {isToday ? t.todayBadge : `${t.dayLabel} ${idx + 1}`}
                </span>
                <span className="day-emoji">{d.emoji}</span>
              </div>
              <h4>{d.title}</h4>
              <p>{d.desc || `${exCount} ${t.exercisesCount}`}</p>
              <div className="day-meta">
                <span>{exCount} {t.exercisesCount}</span>
                <span style={{ color: d.accent || "var(--blue)", fontWeight: 800 }}>
                  {t.openArrow}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
