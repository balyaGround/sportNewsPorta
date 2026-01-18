import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBW7FZjorsiZT4ABnYz2HPDgjo0OUxsuCo",
  authDomain: "sportnewsporta.firebaseapp.com",
  projectId: "sportnewsporta",
  storageBucket: "sportnewsporta.firebasestorage.app",
  messagingSenderId: "2203145258",
  appId: "1:2203145258:web:f146408cce689b19369f53",
  measurementId: "G-H0DYJSWV0M"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
