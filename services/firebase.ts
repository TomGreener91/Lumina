import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";

const firebaseConfig = {
  apiKey: "AIzaSyDU7cvmtOIH0Qyy4h3CGviv_h0cRrIvnYI",
  authDomain: "lumina-dev-a31e8.firebaseapp.com",
  projectId: "lumina-dev-a31e8",
  storageBucket: "lumina-dev-a31e8.firebasestorage.app",
  messagingSenderId: "807709823726",
  appId: "1:807709823726:web:9abc2d8989b7f263b5d9ff",
  measurementId: "G-6CT686H5DH"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app, 'europe-west2');

// Connect to local Functions and Firestore emulators in development
if (import.meta.env.DEV) {
  connectFunctionsEmulator(functions, "127.0.0.1", 5001);
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
}
