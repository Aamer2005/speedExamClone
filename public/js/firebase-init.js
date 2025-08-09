import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import firebaseConfig from "./firebase-config";

// Your web app's Firebase configuration
const firebaseConfig = {
   apiKey: "AIzaSyBuHPxaKVot658_q6YDWmHaNBKvxBkiSBc",
  authDomain: "speedexamclone.firebaseapp.com",
  projectId: "speedexamclone",
  storageBucket: "speedexamclone.firebasestorage.app",
  messagingSenderId: "419441786113",
  appId: "1:419441786113:web:5b39b697a535893c1def00",
  measurementId: "G-980EX15S20"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize services
const auth = firebase.auth();
const db = firebase.firestore();

export { auth, db };