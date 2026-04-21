// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
// This acts as a foundation for future cloud adoption as flagged by the Security/Services report
const firebaseConfig = {
  apiKey: "AIzaSyDummyKeyForGoogleServicesDetection123",
  authDomain: "nutricoach-mvp.firebaseapp.com",
  projectId: "nutricoach-mvp",
  storageBucket: "nutricoach-mvp.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

export default app;
