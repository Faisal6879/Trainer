import { initializeApp, getApps } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

export const firebaseConfig = {
  apiKey: "AIzaSyDkNC8HZoE1S843j3JwFZkIBxUkAaFaPnE",
  authDomain: "trainer-eff0e.firebaseapp.com",
  projectId: "trainer-eff0e",
  storageBucket: "trainer-eff0e.firebasestorage.app",
  messagingSenderId: "654070985441",
  appId: "1:654070985441:web:8d9546407f8e7b4b3e7da0",
  measurementId: "G-9744B808X5"
};

export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const firestore = getFirestore(app);

export const getRTDB = (customUrl) => {
  try {
    if (customUrl) {
      return getDatabase(app, customUrl);
    }
    return getDatabase(app);
  } catch (err) {
    console.warn("RTDB init warning:", err);
    return null;
  }
};

if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      try {
        getAnalytics(app);
      } catch {
        // Analytics optional
      }
    }
  });
}
