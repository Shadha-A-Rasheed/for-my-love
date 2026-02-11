import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// Firebase configuration - Replace with your own config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyAyqYmV4bVFPU9BP8IuKppWzcMgFLyPcqA",
  authDomain: "learn-8704f.firebaseapp.com",
  projectId: "learn-8704f",
  storageBucket: "learn-8704f.firebasestorage.app",
  messagingSenderId: "623984567026",
  appId: "1:623984567026:web:eef37fd307b5e640df266b",
  measurementId: "G-J3HGZLL0VN"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase Authentication
export const auth = getAuth(app)

// Initialize Firestore Database
export const db = getFirestore(app)

export default app
