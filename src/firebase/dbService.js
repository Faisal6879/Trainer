import { doc, setDoc, onSnapshot } from "firebase/firestore";
import { firestore } from "./config";

export const DEFAULT_UID = "spJhhiFL75hbugzXAPLn3rUoMeD2";

export const RECOMMENDED_FIRESTORE_RULES = `rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}`;

const STORAGE_KEY_PREFIX = "trainer_app_state_";

export const getLocalData = (uid) => {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${uid}`);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error("Error reading localStorage:", e);
  }
  return null;
};

export const setLocalData = (uid, data) => {
  try {
    const existing = getLocalData(uid) || {};
    const merged = { ...existing, ...data };
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${uid}`, JSON.stringify(merged));
  } catch (e) {
    console.error("Error writing localStorage:", e);
  }
};

/**
 * Subscribes to real-time updates for a given UID from Cloud Firestore.
 * Returns an unsubscribe function.
 */
export const subscribeToUserData = (uid, onData, onStatusChange) => {
  if (!firestore) {
    if (onStatusChange) onStatusChange("offline");
    return () => {};
  }

  if (onStatusChange) onStatusChange("syncing");

  try {
    const userDocRef = doc(firestore, "users", uid);

    const unsubscribe = onSnapshot(
      userDocRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const cloudData = docSnap.data();
          if (onStatusChange) onStatusChange("connected");
          onData(cloudData);
        } else {
          // Document does not exist yet in Firestore
          if (onStatusChange) onStatusChange("connected");
          onData(null);
        }
      },
      (error) => {
        console.warn("Firestore snapshot error:", error.code, error.message);
        if (error.code === "permission-denied") {
          if (onStatusChange) onStatusChange("permission_error");
        } else {
          if (onStatusChange) onStatusChange("offline");
        }
      }
    );

    return unsubscribe;
  } catch (err) {
    console.warn("Firestore subscribe failed:", err.message);
    if (onStatusChange) onStatusChange("offline");
    return () => {};
  }
};

/**
 * Saves all user data to Cloud Firestore and local storage.
 */
export const saveUserDataToCloud = async (uid, data, onStatusChange) => {
  // Always update local storage first (offline-first)
  setLocalData(uid, data);

  if (!firestore) {
    if (onStatusChange) onStatusChange("offline");
    return false;
  }

  if (onStatusChange) onStatusChange("syncing");

  try {
    const userDocRef = doc(firestore, "users", uid);
    await setDoc(
      userDocRef,
      {
        ...data,
        lastUpdated: new Date().toISOString()
      },
      { merge: true }
    );
    if (onStatusChange) onStatusChange("connected");
    return true;
  } catch (err) {
    console.warn("Firestore save error:", err.code, err.message);
    if (err.code === "permission-denied") {
      if (onStatusChange) onStatusChange("permission_error");
    } else {
      if (onStatusChange) onStatusChange("offline");
    }
    return false;
  }
};
