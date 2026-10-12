import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updateProfile
} from "firebase/auth";
import { auth } from "./config";

/**
 * Maps Firebase Auth error codes to localized friendly messages
 */
export const getAuthErrorMessage = (code, lang = "de") => {
  const isDe = lang === "de";

  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return isDe
        ? "E-Mail-Adresse oder Passwort ist nicht korrekt."
        : "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
    case "auth/email-already-in-use":
      return isDe
        ? "Diese E-Mail-Adresse ist bereits registriert. Bitte melde dich an."
        : "هذا البريد الإلكتروني مسجل بالفعل. يرجى تسجيل الدخول.";
    case "auth/weak-password":
      return isDe
        ? "Das Passwort muss mindestens 6 Zeichen lang sein."
        : "كلمة المرور ضعيفة (يجب أن تحتوي على 6 أحرف أو أرقام على الأقل).";
    case "auth/invalid-email":
      return isDe
        ? "Bitte gib eine gültige E-Mail-Adresse ein."
        : "يرجى إدخال عنوان بريد إلكتروني صالح.";
    case "auth/too-many-requests":
      return isDe
        ? "Zu viele Fehlversuche: Firebase hat die Anmeldung vorübergehend gesperrt. Klicke auf 'Passwort vergessen?', um es sofort zurückzusetzen, oder warte ca. 15 Minuten."
        : "تم حظر الحساب مؤقتاً بسبب كثرة المحاولات الخاطئة. اضغط على 'نسيت كلمة المرور؟' لإعادة تعيينها فوراً أو انتظر 15 دقيقة.";
    case "auth/network-request-failed":
      return isDe
        ? "Verbindungsfehler. Bitte prüfe deine Internetverbindung."
        : "خطأ في الشبكة. يرجى التحقق من اتصال الإنترنت.";
    case "auth/user-disabled":
      return isDe
        ? "Dieses Benutzerkonto wurde deaktiviert."
        : "تم تعطيل هذا الحساب من قبل المسؤول.";
    default:
      return isDe
        ? "Ein Fehler ist aufgetreten. Bitte versuche es erneut."
        : "حدث خطأ غير متوقع. يرجى إعادة المحاولة.";
  }
};

/**
 * Sign in an existing user with email and password
 */
export const loginUser = async (email, password) => {
  if (!auth) throw new Error("Firebase Auth is not initialized");
  const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
  return userCredential.user;
};

/**
 * Register a new user with email, password, and optional display name
 */
export const registerUser = async (email, password, displayName = "") => {
  if (!auth) throw new Error("Firebase Auth is not initialized");
  const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const user = userCredential.user;

  if (displayName && displayName.trim()) {
    try {
      await updateProfile(user, { displayName: displayName.trim() });
    } catch (err) {
      console.warn("Could not update display name:", err);
    }
  }

  return user;
};

/**
 * Send password reset email
 */
export const resetUserPassword = async (email) => {
  if (!auth) throw new Error("Firebase Auth is not initialized");
  await sendPasswordResetEmail(auth, email.trim());
};

/**
 * Sign out current user
 */
export const logoutUser = async () => {
  if (!auth) return;
  await signOut(auth);
};

/**
 * Subscribe to authentication state changes
 */
export const subscribeToAuth = (callback) => {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
};
