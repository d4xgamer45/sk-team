// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDgmubZMsmHxcYNxNJUOOzcluyyHXClJOM",
  authDomain: "skteam47-b3908.firebaseapp.com",
  databaseURL: "https://skteam47-b3908-default-rtdb.firebaseio.com",
  projectId: "skteam47-b3908",
  storageBucket: "skteam47-b3908.firebasestorage.app",
  messagingSenderId: "975373710417",
  appId: "1:975373710417:web:113a04a3b1ce715c923470",
  measurementId: "G-D485DV0G2C"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };b };