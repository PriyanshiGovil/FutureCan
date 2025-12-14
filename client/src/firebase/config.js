import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAPx0YEXj12dO43y8X-kZCwLRosAdiG2Ig",
  authDomain: "futurecan-b83a2.firebaseapp.com",
  projectId: "futurecan-b83a2",
  storageBucket: "futurecan-b83a2.firebasestorage.app",
  messagingSenderId: "1078814455312",
  appId: "1:1078814455312:web:efd090296c8e73032b7c95",
  measurementId: "G-Z5J1JJL5CB",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;