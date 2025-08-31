import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: "rental-e8457.firebaseapp.com",
  projectId: "rental-e8457",
  storageBucket: "rental-e8457.firebasestorage.app",
  messagingSenderId: "582801818220",
  appId: "1:582801818220:web:c648e9af7998c0604e0e49",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
