export const TRANSLATIONS = {
  ar: {
    // Header & Status
    appTitle: "MY WORKOUT",
    appSubtitle: "خطة التدريب المخصصة",
    syncConnected: "متصل بالسحابة 🟢",
    syncSyncing: "جاري الحفظ... 🟡",
    syncOffline: "محفوظ محلياً ⚪",
    syncPermissionError: "تحديث قواعد Firestore ⚠️",
    resetTodayBtn: "إعادة اليوم",
    switchLanguage: "Deutsch 🇩🇪",

    // Language
    languageTitle: "لغة التطبيق",

    // Tabs
    tabHome: "الرئيسية",
    tabWorkout: "التمرين",
    tabRoutine: "الأيام والجدول",
    tabLibrary: "المكتبة",
    tabSettings: "الإعدادات",

    // Home
    heroEyebrow: "PERSONAL TRAINING SYSTEM",
    heroTitle: "تمرّن بوضوح.\nوسجّل أوزانك وتقدمك.",
    heroDesc: "خطتك التدريبية الشخصية: تمارينك، أوزانك المحفوظة، وتخصيص كامل للأيام والتمارين مع مؤقت راحة ذكي ومزامنة سحابية.",
    heroStartBtn: "🚀 ابدأ تمرين اليوم",
    heroManageDaysBtn: "📅 تخصيص الأيام والجدول",
    quickTimerTitle: "⏱️ مؤقت الراحة بين التمارين",
    quickTimerDesc: "اضبط وقت الاستراحة الافتراضي أو ابدأ وقت راحة فوري بالمدة التي تختارها:",
    quickTimerStartBtn: "▶️ بدء مؤقت راحة الآن",
    secondsUnit: "ثانية",
    todayBannerEyebrow: "التمرين المحدد لليوم",
    todayCompletedExercises: "من",
    todayExercisesDone: "تمارين مكتملة",
    openWorkoutBtn: "فتح التمرين",
    workoutDaysHead: "الأيام التدريبية",
    workoutDaysSub: "اضغط على أي يوم لفتح تمارينه وتعديلها",
    manageDaysBtn: "⚙️ إدارة الأيام",
    todayBadge: "🌟 اليوم الحالي",
    dayLabel: "اليوم",
    exercisesCount: "تمارين",
    openArrow: "فتح ➔",

    // Workout View
    workoutSessionBadge: "حصة تدريبية",
    addExerciseBtn: "+ إضافة تمرين",
    progressTitle: "إنجاز التمارين:",
    noExercisesDay: "لا توجد تمارين مضافة في هذا اليوم حتى الآن.",
    addFirstExerciseBtn: "+ إضافة أول تمرين لهذا اليوم",
    addAnotherExerciseBtn: "+ إضافة تمرين آخر إلى",
    completedBadge: "مكتمل ✓",
    exerciseIndexPrefix: "تمرين",
    setsLabel: "جولات",
    repsLabel: "تكرار",
    restLabel: "راحة",
    weightLabel: "⚖️ الوزن المستخدم:",
    weightInputPlaceholder: "0 kg",
    noteInputPlaceholder: "ملاحظة (مثال: دمبل 20 كل يد)",
    clearBtn: "مسح",
    quickWeights: "سريع:",
    setsDoneLabel: "الجولات",
    restTimerBtn: "⏱ راحة",
    doneBtn: "✓ تم",
    finishBtn: "إنهاء",
    moveUpBtn: "⬆️ للأعلى",
    moveDownBtn: "⬇️ للأسفل",
    moveToDayBtn: "🔄 نقل ليوم آخر",
    editBtn: "✏️ تعديل",
    deleteBtn: "🗑️ حذف",
    deleteExerciseConfirm: "هل تريد بالتأكيد حذف هذا التمرين؟",

    // Floating Timer
    timerHeader: "مؤقت الراحة",
    timerResting: "استشفاء بين الجولات",
    timerFinished: "انتهت ✓",
    timerPause: "إيقاف مؤقت",
    timerResume: "استئناف",
    timerAdjustTime: "⏱️ وقت",
    timerClose: "إغلاق",
    timerQuickPresets: "اختر مدة راحة سريعة:",

    // Routine View
    routineHeadTitle: "الأيام والجدول المخصص",
    routineHeadDesc: "حدد عدد الأيام، أسماءها، وتمارين كل يوم بحرية تامة",
    addNewDayBtn: "+ إضافة يوم جديد",
    setAsTodayBtn: "🌟 جعله تمرين اليوم",
    openDayWorkoutBtn: "🏋️ فتح التمارين",
    editDayBtn: "✏️ تعديل اليوم",
    deleteDayConfirm: "هل أنت متأكد من حذف هذا اليوم وكل تمارينه؟",
    exercisesOfThisDay: "تمارين هذا اليوم",
    noExercisesInRoutine: "لا توجد تمارين بعد. اضغط على \"+ إضافة تمرين\" لإضافة تمارين لهذا اليوم.",
    moveExBtn: "🔄 نقل",

    // Library View
    libraryHeadTitle: "مكتبة التمارين والحركات",
    libraryHeadDesc: "استعرض التمارين بالصور والعضلات وأضفها لأي يوم تريده",
    filterAll: "الكل",
    filterChest: "الصدر",
    filterBack: "الظهر",
    filterLegs: "الأرجل",
    filterArms: "الأذرع والأكتاف",
    filterCore: "البطن والكور",
    addToWorkoutBtn: "+ إضافة إلى يوم تمرين",
    addToScheduleTitle: "إضافة تمرين إلى الجدول",
    chooseDayTarget: "اختر اليوم الذي تريد إضافة التمرين إليه:",
    addExerciseNowBtn: "إضافة التمرين الآن",
    cancelBtn: "إلغاء",

    // Modals
    addExerciseModalTitle: "إضافة تمرين جديد",
    editExerciseModalTitle: "تعديل بيانات التمرين",
    exerciseNameLabel: "اسم التمرين *",
    exerciseNamePlaceholder: "مثال: ضغط صدر بالدمبل أو رفرفة جانبي",
    targetMuscleLabel: "العضلة المستهدفة",
    targetMusclePlaceholder: "مثال: أكتاف • ترايسبس",
    setsCountLabel: "عدد الجولات",
    repsRangeLabel: "التكرارات",
    repsPlaceholder: "مثال: 8–12",
    restSecLabel: "مدة الراحة (ثوانٍ)",
    initialWeightLabel: "الوزن الأولي (kg)",
    formTipLabel: "نصيحة الأداء أو التكنيك",
    formTipPlaceholder: "مثال: تحكم في النزول وركز على تمدد العضلة...",
    saveChangesBtn: "حفظ التعديلات",
    addExerciseSubmitBtn: "إضافة التمرين الآن",
    suggestedExercises: "تمارين مقترحة سريعة:",
    moveExerciseModalTitle: "نقل التمرين إلى يوم آخر",
    movingExerciseLabel: "نقل تمرين:",
    chooseTargetDayLabel: "اختر اليوم المستهدف:",
    currentlyHasExercises: "يحتوي حالياً على",
    confirmMoveBtn: "نقل التمرين الآن",
    dayEditModalAddTitle: "إضافة يوم تدريبي جديد",
    dayEditModalEditTitle: "تعديل اليوم التدريبي",
    dayTitleLabel: "عنوان اليوم التدريبي *",
    dayTitlePlaceholder: "مثال: الصدر + البايسبس أو يوم الأرجل الشامل",
    shortNameLabel: "الاسم المختصر (للأزرار والتبويبات)",
    shortNamePlaceholder: "مثال: صدر + باي",
    dayEmojiLabel: "أيقونة اليوم (Emoji)",
    accentColorLabel: "لون التمييز",
    dayDescLabel: "الوصف أو التركيز العضلي",
    dayDescPlaceholder: "مثال: التركيز على الزوايا العلوية والسفلية للصدر مع عزل البايسبس.",
    saveDayBtn: "حفظ اليوم التدريبي",

    // Settings Modal
    settingsModalTitle: "⚙️ إعدادات التطبيق والمزامنة",
    cloudFirestoreStatusLabel: "حالة Cloud Firestore:",
    firestoreRulesAlert: "ملاحظة هامة: لتفعيل الحفظ في Firestore، يجب تحديث القواعد في Firebase Console.",
    viewRulesBtn: "عرض قواعد Firestore وطريقة تفعيلها 📋",
    userIdLabel: "معرف المستخدم (User ID):",
    userIdSubtitle: "(كل مستخدم له قاعدة بياناته المستقلة)",
    applyBtn: "تطبيق",
    restoreDefaultUidBtn: "استعادة المعرف الافتراضي",
    forceSyncBtn: "🔄 مزامنة فورية مع Cloud Firestore الآن",
    defaultRestSettingLabel: "⏱️ مدة الراحة الافتراضية بين التمارين (ثوانٍ):",
    customSecPlaceholder: "وقت مخصص بالثواني",
    saveBtn: "حفظ",
    soundAlertLabel: "🔔 نغمة وتنبيه انتهاء مؤقت الراحة",
    vibrationAlertLabel: "📳 اهتزاز الهاتف عند انتهاء الراحة",
    statusEnabled: "مفعل ✓",
    statusDisabled: "معطل",
    resetTodaySectionBtn: "إعادة جلسة اليوم الحالية",
    restoreDefaultPlanSectionBtn: "استعادة الخطة الافتراضية",
    resetTodayConfirm: "هل تريد بالتأكيد إعادة تصفير جلسة اليوم والبدء من جديد؟",
    resetPlanConfirm: "تحذير: هل أنت متأكد من استعادة الخطة الافتراضية؟ سيتم مسح أي تعديلات قمت بها على الأيام والتمارين.",
    rulesModalTitle: "قواعد حماية Cloud Firestore (Rules)",
    rulesModalInstructions: "انسخ الكود التالي وضعه في Firebase Console ➔ Firestore Database ➔ علامة تبويب Rules ثم اضغط Publish:",
    copyRulesBtn: "📋 نسخ القواعد",
    copiedRulesSuccess: "تم نسخ القواعد إلى الحافظة! ✓",

    // Auth & Accounts
    authTitleLogin: "تسجيل الدخول",
    authTitleRegister: "إنشاء حساب جديد",
    authSubtitleLogin: "سجّل دخولك لمزامنة تمارينك وأوزانك بأمان على السحابة",
    authSubtitleRegister: "أنشئ حسابك الشخصي وابدأ بتتبع تقدمك الرياضي",
    authEmail: "البريد الإلكتروني",
    authEmailPlaceholder: "name@example.com",
    authPassword: "كلمة المرور",
    authPasswordPlaceholder: "••••••••",
    authConfirmPassword: "تأكيد كلمة المرور",
    authConfirmPasswordPlaceholder: "أعد إدخال كلمة المرور",
    authName: "الاسم الكامل (اختياري)",
    authNamePlaceholder: "مثال: فيصل",
    authLoginBtn: "تسجيل الدخول",
    authRegisterBtn: "إنشاء الحساب الآن",
    authLoggingIn: "جاري التحقق والدخول...",
    authCreating: "جاري إنشاء الحساب...",
    authNoAccount: "ليس لديك حساب؟",
    authHaveAccount: "لديك حساب بالفعل؟",
    authGoToRegister: "إنشاء حساب جديد",
    authGoToLogin: "تسجيل الدخول هنا",
    authForgotPassword: "نسيت كلمة المرور؟",
    authResetTitle: "استعادة كلمة المرور",
    authResetDesc: "أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور",
    authSendReset: "إرسال رابط الاستعادة",
    authResetSent: "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني! ✓",
    authBackToLogin: "العودة لتسجيل الدخول",
    authGuestBtn: "المتابعة كضيف (تجربة بدون حساب)",
    authGuestNotice: "تنبيه: في وضع الضيف، تُحفظ بياناتك محلياً على هذا الجهاز فقط.",
    authLogout: "تسجيل الخروج",
    authLoggedInAs: "الحساب الحالي:",
    authAccountBadge: "حساب شخصي",
    authGuestBadge: "وضع الضيف (محلي)",
    authPasswordMismatch: "كلمتا المرور غير متطابقتين!",
    authPasswordTooShort: "يجب أن تكون كلمة المرور 6 أحرف على الأقل",
    authFillRequired: "يرجى ملء جميع الحقول المطلوبة",

    // Alerts and messages
    selectDayWarning: "الرجاء اختيار اليوم التدريبي",
    enterExerciseNameWarning: "الرجاء كتابة اسم التمرين",
    enterDayTitleWarning: "الرجاء كتابة عنوان اليوم التدريبي",
    daySingular: "يوم",
    daysPlural: "أيام"
  },

  de: {
    // Header & Status
    appTitle: "MY WORKOUT",
    appSubtitle: "Dein personalisierter Trainingsplan",
    syncConnected: "Mit Cloud verbunden 🟢",
    syncSyncing: "Wird gespeichert... 🟡",
    syncOffline: "Lokal gespeichert ⚪",
    syncPermissionError: "Firestore-Regeln anpassen ⚠️",
    resetTodayBtn: "Tag zurücksetzen",
    switchLanguage: "العربية 🇸🇦",

    // Language
    languageTitle: "App-Sprache",

    // Tabs
    tabHome: "Start",
    tabWorkout: "Training",
    tabRoutine: "Plan & Tage",
    tabLibrary: "Bibliothek",
    tabSettings: "Einstellungen",

    // Home
    heroEyebrow: "PERSONAL TRAINING SYSTEM",
    heroTitle: "Trainiere mit System.\nTracke Gewichte & Erfolge.",
    heroDesc: "Dein individueller Trainingsplan: Deine Übungen, gespeicherte Gewichte, flexible Trainingstage mit smartem Pausentimer und Cloud-Synchronisation.",
    heroStartBtn: "🚀 Heutiges Training starten",
    heroManageDaysBtn: "📅 Tage & Plan anpassen",
    quickTimerTitle: "⏱️ Pausentimer zwischen den Sätzen",
    quickTimerDesc: "Stelle die Standard-Pausenzeit ein oder starte sofort einen Pausentimer:",
    quickTimerStartBtn: "▶️ Pausentimer jetzt starten",
    secondsUnit: "Sekunden",
    todayBannerEyebrow: "Heutige Trainingseinheit",
    todayCompletedExercises: "von",
    todayExercisesDone: "Übungen abgeschlossen",
    openWorkoutBtn: "Training öffnen",
    workoutDaysHead: "Trainingstage",
    workoutDaysSub: "Klicke auf einen Tag, um Übungen anzuzeigen & zu bearbeiten",
    manageDaysBtn: "⚙️ Tage verwalten",
    todayBadge: "🌟 Heutiger Tag",
    dayLabel: "Tag",
    exercisesCount: "Übungen",
    openArrow: "Öffnen ➔",

    // Workout View
    workoutSessionBadge: "Trainingseinheit",
    addExerciseBtn: "+ Übung hinzufügen",
    progressTitle: "Übungsfortschritt:",
    noExercisesDay: "Für diesen Tag sind noch keine Übungen hinzugefügt.",
    addFirstExerciseBtn: "+ Erste Übung für diesen Tag hinzufügen",
    addAnotherExerciseBtn: "+ Weitere Übung hinzufügen zu",
    completedBadge: "Erledigt ✓",
    exerciseIndexPrefix: "Übung",
    setsLabel: "Sätze",
    repsLabel: "Wdh.",
    restLabel: "Pause",
    weightLabel: "⚖️ Verwendetes Gewicht:",
    weightInputPlaceholder: "0 kg",
    noteInputPlaceholder: "Notiz (z.B. 20 kg pro Kurzhantel)",
    clearBtn: "Löschen",
    quickWeights: "Schnell:",
    setsDoneLabel: "Sätze",
    restTimerBtn: "⏱ Pause",
    doneBtn: "✓ Fertig",
    finishBtn: "Abschließen",
    moveUpBtn: "⬆️ Nach oben",
    moveDownBtn: "⬇️ Nach unten",
    moveToDayBtn: "🔄 An anderen Tag verschieben",
    editBtn: "✏️ Bearbeiten",
    deleteBtn: "🗑️ Löschen",
    deleteExerciseConfirm: "Möchtest du diese Übung wirklich aus diesem Tag entfernen?",

    // Floating Timer
    timerHeader: "Pausentimer",
    timerResting: "Erholung zwischen Sätzen",
    timerFinished: "Fertig ✓",
    timerPause: "Pause",
    timerResume: "Fortsetzen",
    timerAdjustTime: "⏱️ Zeit",
    timerClose: "Schließen",
    timerQuickPresets: "Schnellauswahl Pausenzeit:",

    // Routine View
    routineHeadTitle: "Individueller Trainingsplan & Tage",
    routineHeadDesc: "Bestimme Tageanzahl, Namen und Übungen komplett nach deinen Wünschen",
    addNewDayBtn: "+ Neuen Tag hinzufügen",
    setAsTodayBtn: "🌟 Als heutigen Tag festlegen",
    openDayWorkoutBtn: "🏋️ Übungen öffnen",
    editDayBtn: "✏️ Tag bearbeiten",
    deleteDayConfirm: "Möchtest du diesen Tag und alle darin enthaltenen Übungen wirklich löschen?",
    exercisesOfThisDay: "Übungen dieses Tages",
    noExercisesInRoutine: "Noch keine Übungen vorhanden. Klicke auf '+ Übung hinzufügen'.",
    moveExBtn: "🔄 Verschieben",

    // Library View
    libraryHeadTitle: "Übungsbibliothek",
    libraryHeadDesc: "Übungen mit Fotos & Zielmuskeln durchsuchen und direkt zu Trainingstagen hinzufügen",
    filterAll: "Alle",
    filterChest: "Brust",
    filterBack: "Rücken",
    filterLegs: "Beine",
    filterArms: "Arme & Schultern",
    filterCore: "Bauch & Core",
    addToWorkoutBtn: "+ Zu Trainingstag hinzufügen",
    addToScheduleTitle: "Übung zum Trainingsplan hinzufügen",
    chooseDayTarget: "Wähle den Ziel-Trainingstag aus:",
    addExerciseNowBtn: "Übung jetzt hinzufügen",
    cancelBtn: "Abbrechen",

    // Modals
    addExerciseModalTitle: "Neue Übung hinzufügen",
    editExerciseModalTitle: "Übungsdaten bearbeiten",
    exerciseNameLabel: "Übungsname *",
    exerciseNamePlaceholder: "z.B. Kurzhantel-Schulterdrücken oder Bankdrücken",
    targetMuscleLabel: "Zielmuskel",
    targetMusclePlaceholder: "z.B. Schultern • Trizeps",
    setsCountLabel: "Anzahl Sätze",
    repsRangeLabel: "Wiederholungen",
    repsPlaceholder: "z.B. 8–12",
    restSecLabel: "Pausenzeit (Sekunden)",
    initialWeightLabel: "Startgewicht (kg)",
    formTipLabel: "Ausführungshinweis / Technik-Tipp",
    formTipPlaceholder: "z.B. Kontrollierte exzentrische Phase, voller Bewegungsradius...",
    saveChangesBtn: "Änderungen speichern",
    addExerciseSubmitBtn: "Übung jetzt hinzufügen",
    suggestedExercises: "Schnellvorschläge aus der Bibliothek:",
    moveExerciseModalTitle: "Übung an einen anderen Tag verschieben",
    movingExerciseLabel: "Übung:",
    chooseTargetDayLabel: "Ziel-Trainingstag auswählen:",
    currentlyHasExercises: "Enthält aktuell",
    confirmMoveBtn: "Übung jetzt verschieben",
    dayEditModalAddTitle: "Neuen Trainingstag hinzufügen",
    dayEditModalEditTitle: "Trainingstag bearbeiten",
    dayTitleLabel: "Name des Trainingstags *",
    dayTitlePlaceholder: "z.B. Brust + Bizeps oder Beine Komplett",
    shortNameLabel: "Kurzname (für Tabs & Buttons)",
    shortNamePlaceholder: "z.B. Brust/Bizeps",
    dayEmojiLabel: "Tag-Icon (Emoji)",
    accentColorLabel: "Akzentfarbe",
    dayDescLabel: "Beschreibung / Muskel-Fokus",
    dayDescPlaceholder: "z.B. Fokus auf obere und mittlere Brust mit isoliertem Bizepstraining.",
    saveDayBtn: "Tag speichern",

    // Settings Modal
    settingsModalTitle: "⚙️ Einstellungen & Synchronisation",
    cloudFirestoreStatusLabel: "Cloud Firestore Status:",
    firestoreRulesAlert: "Wichtiger Hinweis: Um in Firestore zu speichern, müssen die Regeln in der Firebase Console angepasst werden.",
    viewRulesBtn: "Firestore-Regeln anzeigen & Anleitung 📋",
    userIdLabel: "Benutzer-ID (User ID):",
    userIdSubtitle: "(Jeder Benutzer hat seine eigene separate Datenbank)",
    applyBtn: "Anwenden",
    restoreDefaultUidBtn: "Standard-ID wiederherstellen",
    forceSyncBtn: "🔄 Jetzt mit Cloud Firestore synchronisieren",
    defaultRestSettingLabel: "⏱️ Standard-Pausenzeit zwischen Sätzen (Sekunden):",
    customSecPlaceholder: "Eigene Zeit in Sekunden",
    saveBtn: "Speichern",
    soundAlertLabel: "🔔 Signalton bei Timer-Ende",
    vibrationAlertLabel: "📳 Vibration bei Timer-Ende",
    statusEnabled: "Aktiviert ✓",
    statusDisabled: "Deaktiviert",
    resetTodaySectionBtn: "Heutige Einheit zurücksetzen",
    restoreDefaultPlanSectionBtn: "Standard-Trainingsplan wiederherstellen",
    resetTodayConfirm: "Möchtest du das heutige Training wirklich zurücksetzen und von vorne beginnen?",
    resetPlanConfirm: "Achtung: Möchtest du wirklich den Standard-Trainingsplan wiederherstellen? Alle individuellen Anpassungen an Tagen und Übungen werden zurückgesetzt.",
    rulesModalTitle: "Cloud Firestore Sicherheitsregeln (Rules)",
    rulesModalInstructions: "Kopiere den folgenden Code und füge ihn in der Firebase Console ➔ Firestore Database ➔ Tab 'Rules' ein und klicke auf 'Publish':",
    copyRulesBtn: "📋 Regeln kopieren",
    copiedRulesSuccess: "Regeln in die Zwischenablage kopiert! ✓",

    // Auth & Accounts
    authTitleLogin: "Anmelden",
    authTitleRegister: "Konto erstellen",
    authSubtitleLogin: "Melde dich an, um dein Training und deine Gewichte sicher in der Cloud zu synchronisieren",
    authSubtitleRegister: "Erstelle dein persönliches Profil und tracke deine Fortschritte auf jedem Gerät",
    authEmail: "E-Mail-Adresse",
    authEmailPlaceholder: "name@beispiel.de",
    authPassword: "Passwort",
    authPasswordPlaceholder: "••••••••",
    authConfirmPassword: "Passwort bestätigen",
    authConfirmPasswordPlaceholder: "Passwort wiederholen",
    authName: "Vollständiger Name (optional)",
    authNamePlaceholder: "z.B. Alex oder Faisal",
    authLoginBtn: "Jetzt anmelden",
    authRegisterBtn: "Konto jetzt erstellen",
    authLoggingIn: "Wird angemeldet...",
    authCreating: "Konto wird erstellt...",
    authNoAccount: "Noch kein Konto?",
    authHaveAccount: "Bereits registriert?",
    authGoToRegister: "Jetzt registrieren",
    authGoToLogin: "Hier anmelden",
    authForgotPassword: "Passwort vergessen?",
    authResetTitle: "Passwort zurücksetzen",
    authResetDesc: "Gib deine E-Mail-Adresse ein, um einen Link zum Zurücksetzen deines Passworts zu erhalten",
    authSendReset: "Link zum Zurücksetzen senden",
    authResetSent: "Link zum Zurücksetzen wurde an deine E-Mail gesendet! ✓",
    authBackToLogin: "Zurück zur Anmeldung",
    authGuestBtn: "Als Gast fortfahren (Offline-Modus)",
    authGuestNotice: "Hinweis: Im Gast-Modus werden Daten nur lokal auf diesem Gerät gespeichert.",
    authLogout: "Abmelden",
    authLoggedInAs: "Angemeldet als:",
    authAccountBadge: "Persönliches Konto",
    authGuestBadge: "Gast-Modus (Lokal)",
    authPasswordMismatch: "Die Passwörter stimmen nicht überein!",
    authPasswordTooShort: "Das Passwort muss mindestens 6 Zeichen lang sein.",
    authFillRequired: "Bitte fülle alle Pflichtfelder aus.",

    // Alerts and messages
    selectDayWarning: "Bitte wähle einen Trainingstag aus",
    enterExerciseNameWarning: "Bitte gib einen Übungsnamen ein",
    enterDayTitleWarning: "Bitte gib einen Namen für den Trainingstag ein",
    daySingular: "Tag",
    daysPlural: "Tage"
  }
};

// Arabic translations for the 4 core default days
export const ARABIC_PLAN_DATA = {
  legs: {
    title: "الرجلين + الحركة والمرونة",
    short: "الرجلين",
    desc: "تركيز شامل على المؤخرة، السمانة، والمقربات مع إحماء واستشفاء حركي."
  },
  back: {
    title: "الظهر وعضلات السحب",
    short: "الظهر",
    desc: "سحب أفقي + منتصف وأعلى الظهر + عضلات الكتف الخلفي والترابيس."
  },
  core: {
    title: "الصدر + البطن والكور",
    short: "صدر + بطن",
    desc: "تمارين الصدر الأساسية والمائلة أولاً، متبوعة بتمارين البطن واستقرار الكور."
  },
  arms: {
    title: "الأذرع + الأكتاف والقبضة",
    short: "الأذرع",
    desc: "بايسبس + ترايسبس + ساعد وقوة القبضة مع تمارين متوازنة للأكتاف."
  }
};

// German translations for the 4 core default days
export const GERMAN_PLAN_DATA = {
  legs: {
    title: "Beine & Beweglichkeit",
    short: "Beine",
    desc: "Fokus auf Gesäß, Waden und Adduktoren mit gezieltem Warm-up & Cool-down."
  },
  back: {
    title: "Rücken & Zugmuskulatur",
    short: "Rücken",
    desc: "Horizontales Rudern + oberer Rücken + hintere Schultern & Nacken."
  },
  core: {
    title: "Brust + Bauch & Core",
    short: "Brust + Bauch",
    desc: "Schwere Brust-Grundübungen gefolgt von gezieltem Bauch- & Core-Training."
  },
  arms: {
    title: "Arme & Schultern & Griffkraft",
    short: "Arme",
    desc: "Bizeps + Trizeps + Unterarme & Griffkraft mit ausgewogenem Schultertraining."
  }
};

// Arabic translations for all 21 default exercises
export const ARABIC_EXERCISE_DATA = {
  "adductor-dynamic": {
    name: "إطالة المقربات الحركية (Adductor Stretch Dynamic)",
    muscle: "عضلات الفخذ الضامة (المقربات) • إحماء الورك",
    reps: "8–10 / جهة",
    tip: "حركة انسيابية هادئة بدون ارتداد عنيف. الهدف فتح مفصل الورك وتدفئة الحوض قبل التمرين."
  },
  "dumbbell-glute-bridge": {
    name: "رفع الحوض بالدمبل (Dumbbell Glute Bridge)",
    muscle: "عضلة المؤخرة (Glutes) • الفخذ الخلفي",
    reps: "10–15 تكرار",
    tip: "ادفع بقوة من الكعبين للأعلى، واعتصر المؤخرة في القمة لمدة ثانية كاملة، وتجنب تقويس أسفل الظهر بشكل مفرط."
  },
  "dumbbell-calf-raise": {
    name: "رفع السمانة واقفاً بالدمبل (Dumbbell Calf Raise)",
    muscle: "عضلة السمانة السطحية (Gastrocnemius)",
    reps: "12–20 تكرار",
    tip: "انزل ببطء وتحكم تام حتى التمدد الكامل، ثم ارفع لأعلى نقطة ممكنة واثبت لحظة. تجنب النط أو الارتداد."
  },
  "dumbbell-seated-calf-raise": {
    name: "رفع السمانة جالساً بالدمبل (Dumbbell Seated Calf Raise)",
    muscle: "عضلة السمانة العميقة (Soleus)",
    reps: "15–20 تكرار",
    tip: "ثبت الدمبل فوق الفخذين واستند بأطراف أصابعك، ركز على المدى الحركي الكامل لمفصل الكاحل فقط."
  },
  "adductor-static": {
    name: "إطالة المقربات الثابتة (Adductor Stretch Static)",
    muscle: "عضلات الفخذ الضامة • إطالة واستشفاء",
    reps: "30–45 ثانية",
    tip: "تمدد مريح وثابت بعد نهاية التمرين لمساعدة العضلات على الاسترخاء، تنفس بعمق وتجنب الألم الحاد."
  },
  "dumbbell-row-unilateral": {
    name: "سحب دمبل فردي بذراع واحدة (Dumbbell Row Unilateral)",
    muscle: "عضلات الظهر العريضة (Lats) • منتصف الظهر • البايسبس",
    reps: "8–12 / جهة",
    tip: "ثبت الجذع وميل الظهر بزاوية ثابتة، اسحب الكوع للخلف بمحاذاة الورك ولا تقم بتدوير جذعك مع الوزن."
  },
  "dumbbell-rear-delt-fly": {
    name: "رفرفة خلفي بالدمبل منحنياً (Dumbbell Rear Delt Fly)",
    muscle: "الكتف الخلفي • أعلى الظهر والترابيس",
    reps: "12–15 تكرار",
    tip: "استخدم وزناً خفيفاً إلى متوسط، افتح الذراعين جانباً بتحكم واعتصر الجزء الخلفي من الكتف بدون أرجحة الجسم."
  },
  "dumbbell-shrug": {
    name: "سحب الأكتاف والترابيس بالدمبل (Dumbbell Shrug)",
    muscle: "عضلة الترابيس (Traps) • الرقبة وأعلى الظهر",
    reps: "10–15 تكرار",
    tip: "ارفع الكتفين مباشرة للأعلى باتجاه الأذنين، اثبت لثانية في القمة، ثم انزل ببطء. لا تقم بتدوير الكتفين بحركة دائرية."
  },
  "barbell-bench-press": {
    name: "ضغط الصدر المستوي بالبار (Barbell Bench Press)",
    muscle: "عضلة الصدر • الترايسبس • الكتف الأمامي",
    reps: "6–10 تكرارات",
    tip: "ثبت القدمين جيداً على الأرض والكتفين على المقعد، انزل البار بتحكم حتى منتصف الصدر وادفعه بقوة للأعلى."
  },
  "dumbbell-incline-bench-press": {
    name: "ضغط الصدر المائل بالدمبل (Dumbbell Incline Bench Press)",
    muscle: "الصدر العلوي • الترايسبس • الكتف الأمامي",
    reps: "8–12 تكرار",
    tip: "اضبط المقعد بميل معتدل (30–45 درجة)، انزل الدمبلز بتحكم واحتفظ بلوحي الكتف ثابتين للخلف وللأسفل."
  },
  "push-up": {
    name: "تمرين الضغط الكلاسيكي (Push Up)",
    muscle: "عضلة الصدر • الترايسبس • عضلات الكور",
    reps: "8–15 تكرار",
    tip: "حافظ على استقامة الجسم كخط واحد، انزل الصدر حتى يقترب من الأرض وادفع للأعلى بدون تقويس الظهر أو هبوط الحوض."
  },
  "crunches": {
    name: "طحن البطن (Crunches)",
    muscle: "عضلات البطن المستقيمة (Rectus Abdominis)",
    reps: "15–20 تكرار",
    tip: "ارفع لوحي الكتف عن الأرض فقط مع شد البطن بقوة، لا تسحب رقبتك بيديك للأمام بل دع عضلات بطنك تقوم بالرفع."
  },
  "dumbbell-russian-twist": {
    name: "تويست روسي بالدمبل (Dumbbell Russian Twist)",
    muscle: "عضلات البطن الجانبية (Obliques) • الكور",
    reps: "10–16 / جهة",
    tip: "دوران محكوم من الجذع يميناً ويساراً مع تثبيت الحوض، وإذا شعرت بضغط على أسفل الظهر ثبت قدميك على الأرض."
  },
  "long-lever-plank": {
    name: "بلانك الذراعين الطويل (Long Lever Plank)",
    muscle: "عضلات الكور العميقة • ثبات الجذع",
    reps: "20–45 ثانية",
    tip: "مد الكوعين للأمام قليلاً لزيادة المقاومة، شد عضلات البطن والمؤخرة بقوة وحافظ على استقامة جسدك."
  },
  "dumbbell-seated-overhead-press": {
    name: "ضغط الكتف جالساً بالدمبل (Dumbbell Seated Overhead Press)",
    muscle: "الكتف الأمامي والجانبي • الترايسبس",
    reps: "8–12 تكرار",
    tip: "ثبت الظهر جيداً على المقعد، ارفع الدمبلز للأعلى بتحكم بدون قفل المرفقين بعنف، ولا تبالغ في تقويس أسفل الظهر."
  },
  "dumbbell-lateral-raise": {
    name: "رفرفة كتف جانبي بالدمبل (Dumbbell Lateral Raise)",
    muscle: "عضلة الكتف الجانبية (Lateral Delt)",
    reps: "12–15 تكرار",
    tip: "ارفع الذراعين جانباً حتى مستوى الكتف فقط مع انحناء خفيف جداً في الكوع، تجنب التأرجح بالظهر أو دفع الوزن بالرجلين."
  },
  "dumbbell-hammer-curl": {
    name: "تبادل هامر بالدمبل (Dumbbell Hammer Curl)",
    muscle: "البايسبس • العضلة العضدية الكعبرية (Brachialis)",
    reps: "8–12 تكرار",
    tip: "حافظ على قبضة محايدة (الكفان يواجهان بعضهما)، ثبت المرفقين بجانب الخصر وتحكم في الهبوط بدون أرجحة."
  },
  "ez-bar-curl": {
    name: "تبادل بايسبس بالبار المتعرج (EZ Bar Curl)",
    muscle: "عضلة البايسبس ذات الرأسين (Biceps)",
    reps: "8–12 تكرار",
    tip: "ثبت الكوعين تماماً، ارفع البار باعتصار البايسبس وانزل ببطء خلال ثانيتين إلى ثلاث ثوانٍ لتحفيز التضخيم العضلي."
  },
  "dumbbell-skullcrusher": {
    name: "تكسير الجمجمة للترايسبس بالدمبل (Dumbbell Skullcrusher)",
    muscle: "عضلة الترايسبس ذات الرؤوس الثلاثة",
    reps: "10–12 تكرار",
    tip: "ثبت الجزء العلوي من الذراعين عمودياً، واثنِ المرفقين فقط نحو جانبي الرأس ثم افرد للأعلى بتحكم كامل."
  },
  "dumbbell-wrist-extension": {
    name: "بسط الرسغ والساعد بالدمبل (Dumbbell Wrist Extension)",
    muscle: "عضلات باسطات الساعد (Forearms)",
    reps: "15–20 تكرار",
    tip: "اسند الساعدين على الفخذين أو حافة المقعد، حرك مفصل الرسغ فقط لأعلى ولأسفل بوزن خفيف وتحكم سلس."
  },
  "hand-gripper": {
    name: "مقبض تقوية اليد وقبضة الساعد (Hand Grip Strengthener)",
    muscle: "عضلات الساعد القابضة • قوة قبضة اليد • عضلات الأصابع",
    reps: "12–20 تكرار",
    tip: "اضغط المقبض حتى التلامس التام واثبت لثانية واحدة، ثم افتح يدك ببطء وبتحكم كامل. اضبط المقاومة من العجلة حسب مستواك."
  }
};

// German translations for all 21 default exercises
export const GERMAN_EXERCISE_DATA = {
  "adductor-dynamic": {
    name: "Dynamische Adduktorendehnung (Adductor Stretch Dynamic)",
    muscle: "Adduktoren (Innenschenkel) • Hüft-Aufwärmen",
    reps: "8–10 / Seite",
    tip: "Ruhige, kontrollierte Bewegung ohne starkes Nachfedern. Ziel ist die sanfte Hüftöffnung vor dem Training."
  },
  "dumbbell-glute-bridge": {
    name: "Kurzhantel Beckenheben (Dumbbell Glute Bridge)",
    muscle: "Gesäßmuskel (Gluteus) • Beinbeuger",
    reps: "10–15 Wdh.",
    tip: "Über die Fersen nach oben drücken, oben das Gesäß für 1 Sekunde fest anspannen, kein Hohlkreuz bilden."
  },
  "dumbbell-calf-raise": {
    name: "Stehendes Wadenheben mit Kurzhanteln (Dumbbell Calf Raise)",
    muscle: "Wadenmuskel (Gastrocnemius)",
    reps: "12–20 Wdh.",
    tip: "Langsam absenken für volle Dehnung, explosiv über die Fußballen anheben und kurz halten. Unten nicht federn."
  },
  "dumbbell-seated-calf-raise": {
    name: "Sitzendes Wadenheben mit Kurzhanteln (Dumbbell Seated Calf Raise)",
    muscle: "Schollenmuskel (Soleus) • Tiefere Wade",
    reps: "15–20 Wdh.",
    tip: "Kurzhanteln stabil auf den Oberschenkeln platzieren und die Bewegung rein über das Sprunggelenk steuern."
  },
  "adductor-static": {
    name: "Statische Adduktorendehnung (Adductor Stretch Static)",
    muscle: "Adduktoren • Abwärmen & Regeneration",
    reps: "30–45 Sek.",
    tip: "Angenehme, ruhige Dehnung nach dem Training zur Muskelentspannung. Tief atmen, kein stechender Schmerz."
  },
  "dumbbell-row-unilateral": {
    name: "Einarmiges Kurzhantelrudern (Dumbbell Row Unilateral)",
    muscle: "Breiter Rückenmuskel (Latissimus) • Oberer Rücken • Bizeps",
    reps: "8–12 / Seite",
    tip: "Rumpf stabil halten, Ellbogen eng entlang der Hüfte nach hinten ziehen, Oberkörper nicht zur Seite verdrehen."
  },
  "dumbbell-rear-delt-fly": {
    name: "Vorgebeugtes Seitheben für hintere Schulter (Dumbbell Rear Delt Fly)",
    muscle: "Hintere Schulter (Deltamuskel) • Oberer Rücken",
    reps: "12–15 Wdh.",
    tip: "Leichtes bis moderates Gewicht wählen, Arme kontrolliert zur Seite anheben und hinten kurz zusammenziehen."
  },
  "dumbbell-shrug": {
    name: "Kurzhantel Nackenziehen (Dumbbell Shrug)",
    muscle: "Kapuzenmuskel (Trapezius) • Nacken",
    reps: "10–15 Wdh.",
    tip: "Schultern geradlinig zu den Ohren nach oben ziehen, oben halten, dann langsam absenken. Keine Kreisbewegungen machen."
  },
  "barbell-bench-press": {
    name: "Langhantel-Bankdrücken (Barbell Bench Press)",
    muscle: "Brustmuskel • Trizeps • Vordere Schulter",
    reps: "6–10 Wdh.",
    tip: "Füße fest auf den Boden, Schulterblätter fixieren. Hantelstange kontrolliert zur Brust absenken und kraftvoll drücken."
  },
  "dumbbell-incline-bench-press": {
    name: "Kurzhantel-Schrägbankdrücken (Dumbbell Incline Bench Press)",
    muscle: "Obere Brust • Trizeps • Vordere Schulter",
    reps: "8–12 Wdh.",
    tip: "Bank auf ca. 30–45 Grad stellen, Hanteln kontrolliert absenken und Brustkorb während des Satzes aufrecht halten."
  },
  "push-up": {
    name: "Klassische Liegestütze (Push Up)",
    muscle: "Brust • Trizeps • Vordere Schulter • Rumpf",
    reps: "8–15 Wdh.",
    tip: "Körper in gerader Plank-Linie halten, Brust kontrolliert zwischen den Händen absenken und voll herausdrücken."
  },
  "crunches": {
    name: "Bauchpressen (Crunches)",
    muscle: "Gerader Bauchmuskel (Rectus Abdominis)",
    reps: "15–20 Wdh.",
    tip: "Nur Schulterblätter vom Boden abheben, nicht mit den Händen am Nacken reißen, Bauchmuskeln maximal komprimieren."
  },
  "dumbbell-russian-twist": {
    name: "Kurzhantel Russian Twist (Dumbbell Russian Twist)",
    muscle: "Schräge Bauchmuskeln (Obliques) • Rumpfstabilität",
    reps: "10–16 / Seite",
    tip: "Oberkörper kontrolliert rotieren. Bei Zug im unteren Rücken die Fersen sicher auf dem Boden absetzen."
  },
  "long-lever-plank": {
    name: "Langer Unterarmstütz (Long Lever Plank)",
    muscle: "Tiefe Core-Muskulatur • Rumpfstabilität",
    reps: "20–45 Sek.",
    tip: "Ellbogen etwas weiter vorne positionieren, Bauch und Gesäß fest anspannen und Körper in einer Linie halten."
  },
  "dumbbell-seated-overhead-press": {
    name: "Sitzendes Kurzhantel-Schulterdrücken (Dumbbell Seated Overhead Press)",
    muscle: "Schultern (Vordere & Seitliche) • Trizeps",
    reps: "8–12 Wdh.",
    tip: "Rücken fest an die Lehne lehnen, Hanteln über Kopf drücken ohne die Ellbogen durchzuschlagen. Hohlkreuz vermeiden."
  },
  "dumbbell-lateral-raise": {
    name: "Kurzhantel-Seitheben (Dumbbell Lateral Raise)",
    muscle: "Seitliche Schulter (Lateral Deltoid)",
    reps: "12–15 Wdh.",
    tip: "Hanteln seitlich bis auf Schulterhöhe führen, Ellbogen minimal gebeugt, keinen Schwung aus Beinen oder Hüfte nehmen."
  },
  "dumbbell-hammer-curl": {
    name: "Kurzhantel Hammercurls (Dumbbell Hammer Curl)",
    muscle: "Bizeps • Oberarm-Speichenmuskel (Brachialis)",
    reps: "8–12 Wdh.",
    tip: "Neutraler Griff (Handflächen zueinander), Ellbogen nah am Körper fixiert lassen und Bewegung ohne Schwung ausführen."
  },
  "ez-bar-curl": {
    name: "SZ-Stangen Bizepscurls (EZ Bar Curl)",
    muscle: "Zweiköpfiger Oberarmmuskel (Bizeps)",
    reps: "8–12 Wdh.",
    tip: "Ellbogen fixieren, Hantel durch Bizepskraft hochführen und 2–3 Sekunden lang betont langsam absenken."
  },
  "dumbbell-skullcrusher": {
    name: "Kurzhantel Trizepsdrücken liegend (Dumbbell Skullcrusher)",
    muscle: "Dreiköpfiger Armstrecker (Trizeps)",
    reps: "10–12 Wdh.",
    tip: "Oberarme senkrecht stabil halten und nur das Ellbogengelenk beugen, Hanteln kontrolliert neben den Kopf führen."
  },
  "dumbbell-wrist-extension": {
    name: "Kurzhantel Unterarm-Streckung (Dumbbell Wrist Extension)",
    muscle: "Unterarm-Strecker (Extensoren)",
    reps: "15–20 Wdh.",
    tip: "Unterarme auf den Oberschenkeln auflegen, leichtes Gewicht wählen und Handgelenke kontrolliert heben und senken."
  },
  "hand-gripper": {
    name: "Handtrainer & Griffkraft-Verstärker (Hand Grip Strengthener)",
    muscle: "Unterarm-Beugemuskeln • Griffkraft • Fingerbeuger",
    reps: "12–20 Wdh.",
    tip: "Zangengriff komplett zusammendrücken, 1 Sekunde halten und kontrolliert öffnen. Widerstand am Drehknopf einstellen."
  }
};

// Suggested quick exercises for AddExerciseModal
export const SUGGESTED_EXERCISES = {
  ar: [
    { id: "hand-gripper", label: "مقبض تقوية اليد والساعد", group: "ساعد وقبضة", note: "تقوية قبضة اليد وعضلات الساعد" },
    { id: "dumbbell-incline-bench-press", label: "ضغط صدر مائل بالدمبل", group: "صدر علوي", note: "صدر علوي + ترايسبس" },
    { id: "barbell-bench-press", label: "ضغط صدر مستوي بالبار", group: "صدر", note: "صدر + ترايسبس + كتف أمامي" },
    { id: "push-up", label: "تمرين الضغط الكلاسيكي", group: "صدر وبطن", note: "صدر + ترايسبس بوزن الجسم" },
    { id: "dumbbell-lateral-raise", label: "رفرفة كتف جانبي", group: "أكتاف", note: "عضلة الكتف الجانبية" },
    { id: "dumbbell-row-unilateral", label: "سحب دمبل فردي للظهر", group: "ظهر", note: "سحب للاتس ومنتصف الظهر" }
  ],
  de: [
    { id: "hand-gripper", label: "Handtrainer & Griffkraft", group: "Unterarm & Griff", note: "Griffkraft & Unterarm-Beugemuskeln" },
    { id: "dumbbell-incline-bench-press", label: "Kurzhantel-Schrägbankdrücken", group: "Obere Brust", note: "Obere Brust + Trizeps" },
    { id: "barbell-bench-press", label: "Langhantel-Bankdrücken", group: "Brust", note: "Brust + Trizeps + Vordere Schulter" },
    { id: "push-up", label: "Klassische Liegestütze", group: "Brust & Core", note: "Brust & Trizeps mit eigenem Körpergewicht" },
    { id: "dumbbell-lateral-raise", label: "Kurzhantel-Seitheben", group: "Schultern", note: "Seitliche Schulter" },
    { id: "dumbbell-row-unilateral", label: "Einarmiges Kurzhantelrudern", group: "Rücken", note: "Latissimus & oberer Rücken" }
  ]
};

/**
 * Returns the localized exercise object with translated name, muscle, reps, and tip.
 */
export function getLocalizedExercise(exercise, lang = "ar") {
  if (!exercise) return {};
  const isDe = lang === "de";
  const map = isDe ? GERMAN_EXERCISE_DATA : ARABIC_EXERCISE_DATA;
  const loc = map[exercise.id];

  if (loc) {
    return {
      ...exercise,
      name: loc.name,
      muscle: loc.muscle,
      tip: loc.tip !== undefined ? loc.tip : exercise.tip,
      reps: loc.reps || exercise.reps
    };
  }

  return {
    ...exercise,
    name: exercise.name || exercise.id,
    muscle: exercise.muscle || "",
    tip: exercise.tip || "",
    reps: exercise.reps || "8–12"
  };
}

/**
 * Returns the localized day object with translated title, short name, and description.
 */
export function getLocalizedDay(day, lang = "ar") {
  if (!day) return {};
  const isDe = lang === "de";
  const map = isDe ? GERMAN_PLAN_DATA : ARABIC_PLAN_DATA;
  const loc = day.id ? map[day.id] : null;

  if (loc) {
    return {
      ...day,
      title: loc.title || day.title,
      short: loc.short || day.short,
      desc: loc.desc !== undefined ? loc.desc : day.desc
    };
  }

  return day;
}
