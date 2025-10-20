// src/services/firebaseConfig.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
  getAuth,
} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

// 🔹 Pegue essas informações do google-services.json
const firebaseConfig = {
  apiKey: "AIzaSyAXxuImqOE0ar2MGIGbsdBqJQEE_XJUgMs",
  authDomain: "consciousbet.firebaseapp.com",
  projectId: "consciousbet",
  storageBucket: "consciousbet.firebasestorage.app",
  messagingSenderId: "80382563475",
  appId: "1:80382563475:android:bb93a7ba15d10ce432ba76",
};

// Garante inicialização única
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Inicializa o Auth com persistência local (Android)
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

const db = getFirestore(app);

export { app, auth, db };
