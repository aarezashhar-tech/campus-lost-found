import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBQYk7yWNvWMpwr2Seqp7mm1PaGJMaM-g0",
  authDomain: "campus-lost-and-found-d63ba.firebaseapp.com",
  projectId: "campus-lost-and-found-d63ba",
  storageBucket: "campus-lost-and-found-d63ba.firebasestorage.app",
  messagingSenderId: "134880373980",
  appId: "1:134880373980:web:d7312e983955191b609819"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
