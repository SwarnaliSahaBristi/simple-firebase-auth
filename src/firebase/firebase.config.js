//do not send firebase to repo

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCAv1W-M7qCc5hiA1URFnWQM0mXjtg6vxU",
  authDomain: "simple-firebase-auth-fe2eb.firebaseapp.com",
  projectId: "simple-firebase-auth-fe2eb",
  storageBucket: "simple-firebase-auth-fe2eb.firebasestorage.app",
  messagingSenderId: "139707168879",
  appId: "1:139707168879:web:e0fac3a1d9d49b60a3b59a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);