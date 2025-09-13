// Firebase configuration and initialization
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your Firebase config - Replace with your actual config
const firebaseConfig = {
  apiKey: "AIzaSyBzeG6WuEqje6r1QL14Io_mT6WnDwCCXN8",
  authDomain: "code0fiesta.firebaseapp.com",
  projectId: "code0fiesta",
  storageBucket: "code0fiesta.firebasestorage.app",
  messagingSenderId: "394323841419",
  appId: "1:394323841419:web:c0494cf26388d2c0a99f8e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
