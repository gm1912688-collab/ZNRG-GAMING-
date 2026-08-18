// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCvtKIiswzj0KqyPzFZOWUNgK08JSbqbT0",
  authDomain: "znrg-gaming.firebaseapp.com",
  databaseURL: "https://znrg-gaming-default-rtdb.firebaseio.com",
  projectId: "znrg-gaming",
  storageBucket: "znrg-gaming.firebasestorage.app",
  messagingSenderId: "443800827421",
  appId: "1:443800827421:web:6f7bf8fbb4cd303ecef8f4",
  measurementId: "G-SD6BDFWM3J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };