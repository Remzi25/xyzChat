// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyByqVyjMwrrDLhHr5Cbr90OVLk1yrbmT6o",
  authDomain: "xyzchat-f3623.firebaseapp.com",
  projectId: "xyzchat-f3623",
  storageBucket: "xyzchat-f3623.firebasestorage.app",
  messagingSenderId: "355640843331",
  appId: "1:355640843331:web:5e6db961aa3a4db7ff88f6",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
