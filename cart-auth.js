import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyC8MUZNnVwUGbocrPhGuGEZKLZM7iWMPiM",
    authDomain: "shopnow-41e7e.firebaseapp.com",
    projectId: "shopnow-41e7e",
    storageBucket: "shopnow-41e7e.firebasestorage.app",
    messagingSenderId: "440575913124",
    appId: "1:440575913124:web:e2c7800ae871f73af54a31"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "index.html";
  }
});
