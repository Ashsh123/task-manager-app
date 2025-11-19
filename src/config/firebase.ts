// src/config/firebase.ts
// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth'; // For Firebase Authentication
import { getFirestore } from 'firebase/firestore'; // For Cloud Firestore
import { getAnalytics } from "firebase/analytics"; // For Google Analytics

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBdvg-hXsfOlM_W03jB1RJS01QtlEQwMrI",
  authDomain: "task-manager-9fda2.firebaseapp.com",
  projectId: "task-manager-9fda2",
  storageBucket: "task-manager-9fda2.firebasestorage.app",
  messagingSenderId: "288530475644",
  appId: "1:288530475644:web:b4d110fa6de3d7315737f9",
  measurementId: "G-RRH30DVB7S" // Your Google Analytics Measurement ID
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firebase services and export them
export const auth = getAuth(app);         // For Authentication (Email/Password)
export const db = getFirestore(app);     // For Cloud Firestore (Tasks data)
export const analytics = getAnalytics(app); // For Google Analytics

export default app; // Export the initialized app instance
