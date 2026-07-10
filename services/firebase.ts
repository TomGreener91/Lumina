import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";

const firebaseConfig = {
  apiKey: "AIzaSyAy94OGZUiTsaetUCDnWX0oiSJAPF4Gl1Q",
  authDomain: "cd-lumina.firebaseapp.com",
  projectId: "cd-lumina",
  storageBucket: "cd-lumina.firebasestorage.app",
  messagingSenderId: "713233788024",
  appId: "1:713233788024:web:bd28a8733adef8a447918d",
  measurementId: "G-34RSHL7D4K"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const functions = getFunctions(app, 'europe-west2');

// Connect to local functions emulator in development
if (import.meta.env.DEV) {
  connectFunctionsEmulator(functions, "127.0.0.1", 5001);
}
