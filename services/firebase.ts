import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";

const firebaseConfig = {
  apiKey: "AIzaSyCzkVSnClqgejC6YSJ34-fNeyexd-MU-Fs",
  authDomain: "lumina-development-7830d.firebaseapp.com",
  projectId: "lumina-development-7830d",
  storageBucket: "lumina-development-7830d.firebasestorage.app",
  messagingSenderId: "849502595105",
  appId: "1:849502595105:web:5c8c76e001a61284095b60",
  measurementId: "G-14J5WY9X5G"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const functions = getFunctions(app, 'europe-west2');

// Connect to local functions emulator in development
if (import.meta.env.DEV) {
  connectFunctionsEmulator(functions, "127.0.0.1", 5001);
}
