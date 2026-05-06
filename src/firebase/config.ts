import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Capacitor } from '@capacitor/core';

const firebaseConfig = {
  apiKey: "AIzaSyD4Sd_VpWiqe8bM89qzmFaQd2de_Jthe2M",
  authDomain: "legsl-b4ce5.firebaseapp.com",
  projectId: "legsl-b4ce5",
  storageBucket: "legsl-b4ce5.firebasestorage.app",
  messagingSenderId: "943263178465",
  appId: "1:943263178465:web:2da4fc1490334113caa1a0",
  measurementId: "G-TJR20T85Y6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// Configure auth for mobile
if (Capacitor.isNativePlatform()) {
  // For mobile apps, configure OAuth to avoid external browser popup
  auth.settings.appVerificationDisabledForTesting = false;
}

export default app;
