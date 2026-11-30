import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBffbqMocDXlxOoR6ejmSvwXooC93bFsDw",
  authDomain: "atomize-classroom.firebaseapp.com",
  projectId: "atomize-classroom",
  storageBucket: "atomize-classroom.firebasestorage.app",
  messagingSenderId: "735497227626",
  appId: "1:735497227626:web:461479d55c812184dbe913",
  measurementId: "G-TTX1QBGXTE"
};

// Teacher/Admin Panel password (chaile ekhan theke change korte paro)
export const ADMIN_PASSWORD = "atomize2026";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
