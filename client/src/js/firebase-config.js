// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyARaGGJAxgJ4ETTNOOzl4voy9NB6LI1w_o",
    authDomain: "coffee-management-51517.firebaseapp.com",
    projectId: "coffee-management-51517",
    storageBucket: "coffee-management-51517.firebasestorage.app",
    messagingSenderId: "2997070716",
    appId: "1:2997070716:web:8ed9471f04c9eb9bd452f9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

export{auth, db};