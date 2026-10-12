import React, { useState, useEffect, useCallback, useRef } from "react";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import FloatingTimer from "./components/FloatingTimer";
import AddExerciseModal from "./components/AddExerciseModal";
import MoveExerciseModal from "./components/MoveExerciseModal";
import DayEditModal from "./components/DayEditModal";
import SettingsModal from "./components/SettingsModal";

import HomeView from "./views/HomeView";
import WorkoutView from "./views/WorkoutView";
import RoutineView from "./views/RoutineView";
import LibraryView from "./views/LibraryView";
import AuthView from "./views/AuthView";

import { DEFAULT_PLAN, DEFAULT_ORDER } from "./data/defaultPlan";
import { TRANSLATIONS, getLocalizedDay } from "./data/translations";
import {
  DEFAULT_UID,
  getLocalData,
  subscribeToUserData,
  saveUserDataToCloud
} from "./firebase/dbService";
import { subscribeToAuth, logoutUser } from "./firebase/authService";

const getTodayISO = () => new Date().toISOString().split("T")[0];

export default function App() {
  // Current authenticated user from Firebase Auth
  const [currentUser, setCurrentUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [isGuest, setIsGuest] = useState(() => {
    return localStorage.getItem("trainer_is_guest") === "true";
  });
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Current active UID (user.uid when logged in, or fallback UID)
  const [uid, setUid] = useState(() => {
    return localStorage.getItem("trainer_active_uid") || DEFAULT_UID;
  });

  // Language state: 'ar' or 'de'
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("trainer_language") || "de";
  });

  const t = TRANSLATIONS[lang] || TRANSLATIONS.de;

  useEffect(() => {
    localStorage.setItem("trainer_language", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const handleSelectLanguage = (newLang) => {
    if (newLang !== "ar" && newLang !== "de") return;
    setLang(newLang);
    localStorage.setItem("trainer_language", newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
    // Persist language to Cloud Firestore without un-subscribing
    saveUserDataToCloud(uid, { language: newLang });
  };

  const toggleLanguage = () => {
    const nextLang = lang === "ar" ? "de" : "ar";
    handleSelectLanguage(nextLang);
  };

  const [_syncStatus, setSyncStatus] = useState("offline");
  const [activeTab, setActiveTab] = useState("home");

  // Core workout plan & days order
  const [plan, setPlan] = useState(DEFAULT_PLAN);
  const [order, setOrder] = useState(DEFAULT_ORDER);
  const [activeTodayId, setActiveTodayId] = useState("legs");
  const [currentWorkoutId, setCurrentWorkoutId] = useState("legs");

  // Weights tracker { [exerciseId]: { weight, note } }
  const [weights, setWeights] = useState({});

  // Daily session progress: sets done & completed flag per exercise for today
  const [sessionProgress, setSessionProgress] = useState({});

  // Settings
  const [defaultRestTime, setDefaultRestTime] = useState(60);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);

  // Floating Rest Timer
  const [timerState, setTimerState] = useState({
    isOpen: false,
    timeLeft: 60,
    exerciseName: ""
  });

  // Modals state
  const [addExerciseModal, setAddExerciseModal] = useState({
    isOpen: false,
    dayId: "",
    editData: null
  });

  const [moveExerciseModal, setMoveExerciseModal] = useState({
    isOpen: false,
    exercise: null,
    currentDayId: ""
  });

  const [dayEditModal, setDayEditModal] = useState({
    isOpen: false,
    editDay: null
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Avoid circular saving loops with a ref
  const isSyncingFromCloud = useRef(false);

  // Subscribe to Firebase Auth state
  useEffect(() => {
    const unsubscribe = subscribeToAuth((user) => {
      if (user) {
        setCurrentUser(user);
        setUid(user.uid);
        setIsGuest(false);
        localStorage.removeItem("trainer_is_guest");
        setShowAuthModal(false);
      } else {
        setCurrentUser(null);
      }
      setAuthChecking(false);
    });

    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
      setCurrentUser(null);
      setIsGuest(false);
      localStorage.removeItem("trainer_is_guest");
      localStorage.removeItem("trainer_active_uid");
      setPlan(DEFAULT_PLAN);
      setOrder(DEFAULT_ORDER);
      setWeights({});
      setSessionProgress({});
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const handleContinueAsGuest = () => {
    setIsGuest(true);
    localStorage.setItem("trainer_is_guest", "true");
    setUid(DEFAULT_UID);
    setShowAuthModal(false);
  };

  // Load local cache immediately on mount or UID change
  useEffect(() => {
    localStorage.setItem("trainer_active_uid", uid);
    const cached = getLocalData(uid);
    if (cached) {
      if (cached.plan) {
        const currentPlan = { ...cached.plan };
        if (currentPlan.arms && currentPlan.arms.exercises) {
          const hasGripper = currentPlan.arms.exercises.some((e) => e.id === "hand-gripper");
          if (!hasGripper && DEFAULT_PLAN.arms) {
            const gripperDef = DEFAULT_PLAN.arms.exercises.find((e) => e.id === "hand-gripper");
            if (gripperDef) currentPlan.arms.exercises.push(gripperDef);
          }
        }
        setPlan(currentPlan);
      }
      if (cached.order) setOrder(cached.order);
      if (cached.activeTodayId) setActiveTodayId(cached.activeTodayId);
      if (cached.weights) setWeights(cached.weights);
      if (cached.language) setLang(cached.language);
      if (cached.settings) {
        if (cached.settings.defaultRestTime) setDefaultRestTime(cached.settings.defaultRestTime);
        if (cached.settings.soundEnabled !== undefined) setSoundEnabled(cached.settings.soundEnabled);
        if (cached.settings.vibrationEnabled !== undefined) setVibrationEnabled(cached.settings.vibrationEnabled);
      }
      const today = getTodayISO();
      if (cached.progress && cached.progress[today]) {
        setSessionProgress(cached.progress[today]);
      }
    }
  }, [uid]);

  // Subscribe to Cloud Firestore for real-time sync
  useEffect(() => {
    const unsubscribe = subscribeToUserData(
      uid,
      (cloudData) => {
        if (cloudData) {
          isSyncingFromCloud.current = true;
          if (cloudData.plan) {
            const currentPlan = { ...cloudData.plan };
            if (currentPlan.arms && currentPlan.arms.exercises) {
              const hasGripper = currentPlan.arms.exercises.some((e) => e.id === "hand-gripper");
              if (!hasGripper && DEFAULT_PLAN.arms) {
                const gripperDef = DEFAULT_PLAN.arms.exercises.find((e) => e.id === "hand-gripper");
                if (gripperDef) currentPlan.arms.exercises.push(gripperDef);
              }
            }
            setPlan(currentPlan);
          }
          if (cloudData.order) setOrder(cloudData.order);
          if (cloudData.activeTodayId) setActiveTodayId(cloudData.activeTodayId);
          if (cloudData.weights) setWeights(cloudData.weights);
          if (cloudData.language && (cloudData.language === "ar" || cloudData.language === "de")) {
            setLang(cloudData.language);
            localStorage.setItem("trainer_language", cloudData.language);
            document.documentElement.lang = cloudData.language;
            document.documentElement.dir = cloudData.language === "ar" ? "rtl" : "ltr";
          }
          if (cloudData.settings) {
            if (cloudData.settings.defaultRestTime) setDefaultRestTime(cloudData.settings.defaultRestTime);
            if (cloudData.settings.soundEnabled !== undefined) setSoundEnabled(cloudData.settings.soundEnabled);
            if (cloudData.settings.vibrationEnabled !== undefined) setVibrationEnabled(cloudData.settings.vibrationEnabled);
          }
          const today = getTodayISO();
          if (cloudData.progress && cloudData.progress[today]) {
            setSessionProgress(cloudData.progress[today]);
          }
          setTimeout(() => {
            isSyncingFromCloud.current = false;
          }, 300);
        } else {
          // Document does not exist yet in Firestore: initial seed
          const currentCachedLang = localStorage.getItem("trainer_language") || "de";
          const initialData = {
            plan: DEFAULT_PLAN,
            order: DEFAULT_ORDER,
            activeTodayId: "legs",
            weights: {},
            language: currentCachedLang,
            settings: { defaultRestTime: 60, soundEnabled: true, vibrationEnabled: true }
          };
          saveUserDataToCloud(uid, initialData, setSyncStatus);
        }
      },
      setSyncStatus
    );

    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, [uid]);

  // Sync to Cloud Firestore helper
  const syncChanges = useCallback(
    (updatedPlan, updatedOrder, updatedWeights, updatedProgress, updatedSettings) => {
      if (isSyncingFromCloud.current) return;

      const p = updatedPlan !== undefined ? updatedPlan : plan;
      const o = updatedOrder !== undefined ? updatedOrder : order;
      const w = updatedWeights !== undefined ? updatedWeights : weights;
      const pr = updatedProgress !== undefined ? updatedProgress : sessionProgress;
      const st = updatedSettings !== undefined ? updatedSettings : {
        defaultRestTime,
        soundEnabled,
        vibrationEnabled
      };

      const today = getTodayISO();
      const existingCache = getLocalData(uid) || {};
      const fullProgress = existingCache.progress || {};
      fullProgress[today] = pr;

      const payload = {
        plan: p,
        order: o,
        activeTodayId,
        weights: w,
        progress: fullProgress,
        language: lang,
        settings: st
      };

      saveUserDataToCloud(uid, payload, setSyncStatus);
    },
    [uid, plan, order, weights, sessionProgress, defaultRestTime, soundEnabled, vibrationEnabled, activeTodayId, lang]
  );

  // --- Handlers ---

  // Weight updates
  const handleUpdateWeight = (exerciseId, weightVal, noteVal) => {
    const updated = {
      ...weights,
      [exerciseId]: {
        weight: weightVal,
        note: noteVal,
        updatedAt: new Date().toISOString()
      }
    };
    setWeights(updated);
    syncChanges(undefined, undefined, updated);
  };

  // Sets stepper
  const handleUpdateSets = (exerciseId, newSets) => {
    const current = sessionProgress[exerciseId] || {};
    const updated = {
      ...sessionProgress,
      [exerciseId]: {
        ...current,
        setsDone: newSets
      }
    };
    setSessionProgress(updated);
    syncChanges(undefined, undefined, undefined, updated);
  };

  // Toggle exercise completion
  const handleToggleComplete = (exerciseId) => {
    const current = sessionProgress[exerciseId] || {};
    const updated = {
      ...sessionProgress,
      [exerciseId]: {
        ...current,
        isDone: !current.isDone
      }
    };
    setSessionProgress(updated);
    syncChanges(undefined, undefined, undefined, updated);
  };

  // Timer start
  const handleStartRest = (sec, name) => {
    setTimerState({
      isOpen: true,
      timeLeft: sec || defaultRestTime,
      exerciseName: name || t.timerResting
    });
  };

  const handleCloseTimer = () => {
    setTimerState((prev) => ({ ...prev, isOpen: false }));
  };

  // Day Navigation & Select
  const handleOpenWorkout = (dayId) => {
    setCurrentWorkoutId(dayId);
    setActiveTab("workout");
  };

  // Move exercise between days
  const handleConfirmMoveExercise = (exercise, sourceDayId, targetDayId) => {
    if (!plan[sourceDayId] || !plan[targetDayId]) return;

    const newSourceExercises = plan[sourceDayId].exercises.filter((e) => e.id !== exercise.id);
    const newTargetExercises = [...plan[targetDayId].exercises, exercise];

    const updatedPlan = {
      ...plan,
      [sourceDayId]: {
        ...plan[sourceDayId],
        exercises: newSourceExercises
      },
      [targetDayId]: {
        ...plan[targetDayId],
        exercises: newTargetExercises
      }
    };

    setPlan(updatedPlan);
    syncChanges(updatedPlan);
    const targetDay = getLocalizedDay({ ...plan[targetDayId], id: targetDayId }, lang);
    const targetTitle = targetDay.title || plan[targetDayId]?.title;
    alert(lang === "de" ? `Übung wurde erfolgreich nach ${targetTitle} verschoben!` : `تم نقل التمرين إلى ${targetTitle} بنجاح!`);
  };

  // Reorder exercises within a day
  const handleMoveExerciseOrder = (dayId, exerciseId, direction) => {
    const day = plan[dayId];
    if (!day) return;
    const list = [...day.exercises];
    const index = list.findIndex((e) => e.id === exerciseId);
    if (index === -1) return;

    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= list.length) return;

    const temp = list[index];
    list[index] = list[newIndex];
    list[newIndex] = temp;

    const updatedPlan = {
      ...plan,
      [dayId]: {
        ...day,
        exercises: list
      }
    };

    setPlan(updatedPlan);
    syncChanges(updatedPlan);
  };

  // Delete exercise
  const handleDeleteExercise = (dayId, exerciseId) => {
    if (!confirm(lang === "de" ? "Möchtest du diese Übung wirklich löschen?" : "هل أنت متأكد من حذف هذا التمرين؟")) return;
    const day = plan[dayId];
    if (!day) return;

    const updatedPlan = {
      ...plan,
      [dayId]: {
        ...day,
        exercises: day.exercises.filter((e) => e.id !== exerciseId)
      }
    };
    setPlan(updatedPlan);
    syncChanges(updatedPlan);
  };

  // Save new or edited exercise
  const handleSaveExercise = (exerciseObj, initialWeight) => {
    const dayId = addExerciseModal.dayId || currentWorkoutId;
    const day = plan[dayId];
    if (!day) return;

    let updatedExercises;
    if (addExerciseModal.editData) {
      updatedExercises = day.exercises.map((e) =>
        e.id === exerciseObj.id ? { ...e, ...exerciseObj } : e
      );
    } else {
      updatedExercises = [...day.exercises, exerciseObj];
    }

    const updatedPlan = {
      ...plan,
      [dayId]: {
        ...day,
        exercises: updatedExercises
      }
    };

    let updatedWeights = weights;
    if (initialWeight !== "" && initialWeight !== undefined) {
      updatedWeights = {
        ...weights,
        [exerciseObj.id]: {
          weight: initialWeight,
          note: "",
          updatedAt: new Date().toISOString()
        }
      };
      setWeights(updatedWeights);
    }

    setPlan(updatedPlan);
    syncChanges(updatedPlan, undefined, updatedWeights);
  };

  // Save day (Add or Edit)
  const handleSaveDay = (dayObj) => {
    const isEdit = !!dayEditModal.editDay;
    const updatedPlan = {
      ...plan,
      [dayObj.id]: dayObj
    };

    let updatedOrder = order;
    if (!isEdit && !order.includes(dayObj.id)) {
      updatedOrder = [...order, dayObj.id];
    }

    setPlan(updatedPlan);
    setOrder(updatedOrder);
    syncChanges(updatedPlan, updatedOrder);
  };

  // Delete day
  const handleDeleteDay = (dayId) => {
    const updatedOrder = order.filter((id) => id !== dayId);
    const updatedPlan = { ...plan };
    delete updatedPlan[dayId];

    setOrder(updatedOrder);
    setPlan(updatedPlan);
    if (activeTodayId === dayId && updatedOrder.length > 0) {
      setActiveTodayId(updatedOrder[0]);
    }
    if (currentWorkoutId === dayId && updatedOrder.length > 0) {
      setCurrentWorkoutId(updatedOrder[0]);
    }
    syncChanges(updatedPlan, updatedOrder);
  };

  // Reorder days
  const handleMoveDay = (index, direction) => {
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= order.length) return;

    const newOrder = [...order];
    const temp = newOrder[index];
    newOrder[index] = newOrder[newIndex];
    newOrder[newIndex] = temp;

    setOrder(newOrder);
    syncChanges(undefined, newOrder);
  };

  // Reset today
  const handleResetToday = () => {
    setSessionProgress({});
    const today = getTodayISO();
    const existingCache = getLocalData(uid) || {};
    const fullProgress = existingCache.progress || {};
    fullProgress[today] = {};
    syncChanges(undefined, undefined, undefined, {});
  };

  // Reset to default
  const handleResetToDefaultPlan = () => {
    setPlan(DEFAULT_PLAN);
    setOrder(DEFAULT_ORDER);
    setActiveTodayId("legs");
    setCurrentWorkoutId("legs");
    setSessionProgress({});
    syncChanges(DEFAULT_PLAN, DEFAULT_ORDER, {}, {});
  };


  // Add from Library
  const handleAddExerciseFromLibrary = (targetDayId, exObj) => {
    const day = plan[targetDayId];
    if (!day) return;
    const updatedPlan = {
      ...plan,
      [targetDayId]: {
        ...day,
        exercises: [...day.exercises, exObj]
      }
    };
    setPlan(updatedPlan);
    syncChanges(updatedPlan);
  };

  const currentDayInfo = plan[currentWorkoutId] || (order.length > 0 ? plan[order[0]] : null);
  const localizedCurrentDay = currentDayInfo
    ? getLocalizedDay({ ...currentDayInfo, id: currentWorkoutId }, lang)
    : null;
  const currentDayHeaderTitle = localizedCurrentDay
    ? `${localizedCurrentDay.emoji} ${localizedCurrentDay.title}`
    : "";

  // 1. Initial auth state verification screen
  if (authChecking) {
    return (
      <div className="auth-wrapper" style={{ minHeight: "100vh" }}>
        <div style={{ textAlign: "center" }}>
          <div className="auth-logo-badge" style={{ margin: "0 auto 16px", animation: "pulseDot 1s infinite alternate" }}>⚡</div>
          <h2 style={{ fontSize: "20px", fontWeight: 900, fontFamily: "var(--font-en)", margin: 0, color: "#fff" }}>MY WORKOUT</h2>
          <div className="spinner-dot" style={{ margin: "16px auto 0", width: "22px", height: "22px" }} />
        </div>
      </div>
    );
  }

  // 2. Unauthenticated user not in guest mode -> Full login/register view
  if (!currentUser && !isGuest) {
    return (
      <AuthView
        onAuthSuccess={(user) => {
          setCurrentUser(user);
          setUid(user.uid);
          setIsGuest(false);
          localStorage.removeItem("trainer_is_guest");
        }}
        onContinueAsGuest={handleContinueAsGuest}
        lang={lang}
        onToggleLanguage={toggleLanguage}
        t={t}
      />
    );
  }

  return (
    <div className="app-root" dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* Top Header */}
      <Header
        onOpenSettings={() => setIsSettingsOpen(true)}
        onResetToday={handleResetToday}
        activeDayTitle={currentDayHeaderTitle}
        lang={lang}
        onToggleLanguage={toggleLanguage}
        currentUser={currentUser}
        isGuest={isGuest}
        onLogout={handleLogout}
        onOpenLogin={() => setShowAuthModal(true)}
        t={t}
      />

      <main className="app-container">
        {/* Main Tab Views */}
        {activeTab === "home" && (
          <HomeView
            plan={plan}
            order={order}
            activeTodayId={activeTodayId}
            onOpenWorkout={handleOpenWorkout}
            onOpenDayManagement={() => setActiveTab("routine")}
            defaultRestTime={defaultRestTime}
            onChangeDefaultRestTime={(s) => {
              setDefaultRestTime(s);
              syncChanges(undefined, undefined, undefined, undefined, {
                defaultRestTime: s,
                soundEnabled,
                vibrationEnabled
              });
            }}
            onStartRest={handleStartRest}
            sessionProgress={sessionProgress}
            lang={lang}
            t={t}
          />
        )}

        {activeTab === "workout" && (
          <WorkoutView
            plan={plan}
            order={order}
            currentWorkoutId={currentWorkoutId}
            onSelectWorkout={(id) => setCurrentWorkoutId(id)}
            onOpenAddExercise={(dayId) =>
              setAddExerciseModal({ isOpen: true, dayId, editData: null })
            }
            sessionProgress={sessionProgress}
            weights={weights}
            onUpdateSets={handleUpdateSets}
            onToggleComplete={handleToggleComplete}
            onUpdateWeight={handleUpdateWeight}
            onStartRest={handleStartRest}
            onMoveExercise={(ex) =>
              setMoveExerciseModal({
                isOpen: true,
                exercise: ex,
                currentDayId: currentWorkoutId
              })
            }
            onEditExercise={(ex) =>
              setAddExerciseModal({
                isOpen: true,
                dayId: currentWorkoutId,
                editData: ex
              })
            }
            onDeleteExercise={(exId) => handleDeleteExercise(currentWorkoutId, exId)}
            onMoveUp={(exId) => handleMoveExerciseOrder(currentWorkoutId, exId, "up")}
            onMoveDown={(exId) => handleMoveExerciseOrder(currentWorkoutId, exId, "down")}
            lang={lang}
            t={t}
          />
        )}

        {activeTab === "routine" && (
          <RoutineView
            plan={plan}
            order={order}
            activeTodayId={activeTodayId}
            onSetActiveToday={(dayId) => {
              setActiveTodayId(dayId);
              syncChanges();
            }}
            onOpenAddDay={() => setDayEditModal({ isOpen: true, editDay: null })}
            onOpenEditDay={(day) => setDayEditModal({ isOpen: true, editDay: day })}
            onDeleteDay={handleDeleteDay}
            onMoveDayUp={(idx) => handleMoveDay(idx, "up")}
            onMoveDayDown={(idx) => handleMoveDay(idx, "down")}
            onOpenWorkout={handleOpenWorkout}
            onOpenAddExercise={(dayId) =>
              setAddExerciseModal({ isOpen: true, dayId, editData: null })
            }
            onMoveExercise={(ex, dayId) =>
              setMoveExerciseModal({
                isOpen: true,
                exercise: ex,
                currentDayId: dayId
              })
            }
            onDeleteExercise={(dayId, exId) => handleDeleteExercise(dayId, exId)}
            lang={lang}
            t={t}
          />
        )}

        {activeTab === "library" && (
          <LibraryView
            plan={plan}
            order={order}
            onAddExerciseToDay={handleAddExerciseFromLibrary}
            lang={lang}
            t={t}
          />
        )}

        {activeTab === "settings" && (
          <div style={{ padding: "16px 0" }}>
            <button
              className="btn btn-primary"
              style={{ width: "100%", padding: "14px", marginBottom: "14px" }}
              onClick={() => setIsSettingsOpen(true)}
            >
              {t.settingsModalTitle}
            </button>
          </div>
        )}
      </main>

      {/* Floating Rest Timer Bar */}
      <FloatingTimer
        isOpen={timerState.isOpen}
        timeLeft={timerState.timeLeft}
        setTimeLeft={(val) => {
          if (typeof val === "function") {
            setTimerState((prev) => ({ ...prev, timeLeft: val(prev.timeLeft) }));
          } else {
            setTimerState((prev) => ({ ...prev, timeLeft: val }));
          }
        }}
        exerciseName={timerState.exerciseName}
        onClose={handleCloseTimer}
        soundEnabled={soundEnabled}
        vibrationEnabled={vibrationEnabled}
        lang={lang}
        t={t}
      />

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onChangeTab={(tab) => {
          if (tab === "settings") {
            setIsSettingsOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        t={t}
      />

      {/* Modals */}
      <AddExerciseModal
        isOpen={addExerciseModal.isOpen}
        onClose={() => setAddExerciseModal({ isOpen: false, dayId: "", editData: null })}
        onSave={handleSaveExercise}
        editData={addExerciseModal.editData}
        dayTitle={
          (() => {
            const dId = addExerciseModal.dayId || currentWorkoutId;
            const d = plan[dId];
            return d ? getLocalizedDay({ ...d, id: dId }, lang).title : "";
          })()
        }
        lang={lang}
        t={t}
      />

      <MoveExerciseModal
        isOpen={moveExerciseModal.isOpen}
        onClose={() => setMoveExerciseModal({ isOpen: false, exercise: null, currentDayId: "" })}
        exercise={moveExerciseModal.exercise}
        currentDayId={moveExerciseModal.currentDayId}
        days={order.map((id) => plan[id]).filter(Boolean)}
        onConfirmMove={handleConfirmMoveExercise}
        lang={lang}
        t={t}
      />

      <DayEditModal
        isOpen={dayEditModal.isOpen}
        onClose={() => setDayEditModal({ isOpen: false, editDay: null })}
        onSave={handleSaveDay}
        editDay={dayEditModal.editDay}
        lang={lang}
        t={t}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        defaultRestTime={defaultRestTime}
        onChangeDefaultRestTime={(s) => {
          setDefaultRestTime(s);
          syncChanges(undefined, undefined, undefined, undefined, {
            defaultRestTime: s,
            soundEnabled,
            vibrationEnabled
          });
        }}
        soundEnabled={soundEnabled}
        onToggleSound={() => {
          const next = !soundEnabled;
          setSoundEnabled(next);
          syncChanges(undefined, undefined, undefined, undefined, {
            defaultRestTime,
            soundEnabled: next,
            vibrationEnabled
          });
        }}
        vibrationEnabled={vibrationEnabled}
        onToggleVibration={() => {
          const next = !vibrationEnabled;
          setVibrationEnabled(next);
          syncChanges(undefined, undefined, undefined, undefined, {
            defaultRestTime,
            soundEnabled,
            vibrationEnabled: next
          });
        }}
        onResetToday={handleResetToday}
        onResetToDefaultPlan={handleResetToDefaultPlan}
        lang={lang}
        onSelectLanguage={handleSelectLanguage}
        currentUser={currentUser}
        isGuest={isGuest}
        onLogout={handleLogout}
        onOpenLogin={() => setShowAuthModal(true)}
        t={t}
      />

      {/* Guest Login / Register Modal */}
      {showAuthModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowAuthModal(false)}
          dir={lang === "ar" ? "rtl" : "ltr"}
        >
          <div
            className="modal-sheet"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "480px", padding: "12px 16px 24px" }}
          >
            <div className="sheet-handle" />
            <div className="sheet-header" style={{ marginBottom: "0px" }}>
              <span style={{ fontSize: "14px", fontWeight: 800 }}>🔐 {t.authTitleLogin}</span>
              <button className="close-btn" onClick={() => setShowAuthModal(false)}>✕</button>
            </div>
            <AuthView
              onAuthSuccess={(user) => {
                setCurrentUser(user);
                setUid(user.uid);
                setIsGuest(false);
                setShowAuthModal(false);
              }}
              lang={lang}
              onToggleLanguage={toggleLanguage}
              t={t}
            />
          </div>
        </div>
      )}
    </div>
  );
}
