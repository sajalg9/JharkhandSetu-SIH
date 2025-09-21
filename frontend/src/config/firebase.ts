// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDhq3RRQ6ogwjAVv6AGFsbAPNJBw-NqPU8",
  authDomain: "jharkhandsetu.firebaseapp.com",
  projectId: "jharkhandsetu",
  storageBucket: "jharkhandsetu.firebasestorage.app",
  messagingSenderId: "67764213703",
  appId: "1:67764213703:web:8d4cc4ea618dc24795ebe2",
  measurementId: "G-J9V8V49BT4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Analytics (optional)
export const analytics = getAnalytics(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Configure Google Provider
googleProvider.setCustomParameters({
  prompt: 'select_account' // Force account selection
});

export default app;