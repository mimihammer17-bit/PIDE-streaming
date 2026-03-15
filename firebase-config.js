// js/firebase-config.js
// Ce fichier initialise Firebase pour toutes les pages

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBmVFW68wgt6x0AsAKxhi8mXsuwFVEErZ0",
  authDomain: "pide-streaming.firebaseapp.com",
  projectId: "pide-streaming",
  storageBucket: "pide-streaming.firebasestorage.app",
  messagingSenderId: "659902528117",
  appId: "1:659902528117:web:77eb7419642a108379963c"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
export { signInWithPopup, signOut, onAuthStateChanged };
