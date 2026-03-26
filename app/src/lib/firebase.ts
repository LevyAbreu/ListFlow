import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Sua configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBoep5qwO1_ZeShMiyUzog3mqUZgPKb-x8",
  authDomain: "comprago-9f764.firebaseapp.com",
  projectId: "comprago-9f764",
  storageBucket: "comprago-9f764.firebasestorage.app",
  messagingSenderId: "910627532829",
  appId: "1:910627532829:web:e8fbc4822e91d7ceb916f4",
  measurementId: "G-6YPB2Z1V6C"
};

// Singleton para evitar múltiplas instâncias no Next.js (Hot Reload)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Exportando as instâncias dos serviços que o ListFlow vai usar
export const db = getFirestore(app);
export const auth = getAuth(app);

// Analytics só funciona no navegador (Client-side)
export const initAnalytics = async () => {
  if (typeof window !== "undefined") {
    const { getAnalytics } = await import("firebase/analytics");
    return getAnalytics(app);
  }
};

export default app;