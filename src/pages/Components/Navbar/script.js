// Your Firebase configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Reference to the visitor count
const visitorRef = database.ref("visitors");

// Increment visitor count
visitorRef.transaction(currentCount => {
    return (currentCount || 0) + 1;
});

// Show visitor count
visitorRef.on("value", snapshot => {
    document.getElementById("visitor-count").innerText = snapshot.val();
});