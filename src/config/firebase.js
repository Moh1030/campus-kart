import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBQJiC-703IxyuVgzIydBviawG7gPo_c4I",
  authDomain: "campus-kart-c9d9a.firebaseapp.com",
  projectId: "campus-kart-c9d9a",
  storageBucket: "campus-kart-c9d9a.firebasestorage.app",
  messagingSenderId: "905916053929",
  appId: "1:905916053929:web:f79b069b46d91ffc75ecb8",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
