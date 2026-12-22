import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getFunctions, connectFunctionsEmulator } from 'firebase/functions';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDU7cvmtOIH0Qyy4h3CGviv_h0cRrIvnYI',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'lumina-dev-a31e8.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'lumina-dev-a31e8',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'lumina-dev-a31e8.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '807709823726',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:807709823726:web:9abc2d8989b7f263b5d9ff',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-6CT686H5DH',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app, 'europe-west2');

// Connect to local Functions, Firestore, and (when configured) Auth emulators in development
if (import.meta.env.DEV) {
  const functionsPort = Number(import.meta.env.VITE_FUNCTIONS_EMULATOR_PORT) || 5001;
  const firestorePort = Number(import.meta.env.VITE_FIRESTORE_EMULATOR_PORT) || 8080;
  const authPort = Number(import.meta.env.VITE_AUTH_EMULATOR_PORT);
  connectFunctionsEmulator(functions, '127.0.0.1', functionsPort);
  connectFirestoreEmulator(db, '127.0.0.1', firestorePort);
  if (authPort) {
    connectAuthEmulator(auth, `http://127.0.0.1:${authPort}`, { disableWarnings: true });
  }
}
