import app from "firebase/compat/app";

import "firebase/compat/auth";
import "firebase/compat/database";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDzHX60Mp0aqCdFf9jDoKrD7RP_e2HU7Ao",
    authDomain: "whatsappmo-ad153.firebaseapp.com",
    databaseURL: "https://whatsappmo-ad153-default-rtdb.firebaseio.com",
    projectId: "whatsappmo-ad153",
    storageBucket: "whatsappmo-ad153.firebasestorage.app",
    messagingSenderId: "560194981470",
    appId: "1:560194981470:web:98c856c8b76a3bb7cf2ecf"
};

// Initialize Firebase
const firebase = app.initializeApp(firebaseConfig);
export default firebase;