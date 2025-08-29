// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDASiUe4P_20au9F2suZ5fSlxa6fwbJoIA",
    authDomain: "digitalwinx-6625f.firebaseapp.com",
    projectId: "digitalwinx-6625f",
    storageBucket: "digitalwinx-6625f.firebasestorage.app",
    messagingSenderId: "755373214896",
    appId: "1:755373214896:web:bf1fa5abe8dc28f978ff75",
    measurementId: "G-K3BC1560RR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);