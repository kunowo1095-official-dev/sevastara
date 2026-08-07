import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Template Firebase Configuration
// Tim SEVASTARA can replace these placeholders with their actual credentials
const firebaseConfig = {
  apiKey: "PLACEHOLDER_API_KEY",
  authDomain: "sevastara-fe546.firebaseapp.com",
  projectId: "sevastara-fe546",
  storageBucket: "sevastara-fe546.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};

let app;
let auth;
let db;
let isConfigured = false;

// Check if the config has been updated from default placeholders
if (
  firebaseConfig.apiKey &&
  firebaseConfig.apiKey !== "PLACEHOLDER_API_KEY" &&
  !firebaseConfig.apiKey.includes("PLACEHOLDER")
) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
    isConfigured = true;
    console.log("🔥 SEVASTARA: Firebase successfully initialized!");
  } catch (error) {
    console.error("❌ SEVASTARA: Firebase initialization error:", error);
  }
} else {
  console.warn("⚠️ SEVASTARA: Firebase runs in Mock Fallback Mode (LocalStorage). Update src/firebase.js with actual configuration details to connect to Firebase cloud.");
}

export { auth, db, isConfigured };
