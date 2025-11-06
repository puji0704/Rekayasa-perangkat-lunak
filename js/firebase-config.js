// firebase-config.js
const firebaseConfig = {
  apiKey: "AIzaSyCH2f4DCUrtV17OVJpWZ-PFHKB45CaGTDg",
  authDomain: "input-nilai-mahasiswa-5a1e5.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-5a1e5",
  storageBucket: "input-nilai-mahasiswa-5a1e5.firebasestorage.app",
  messagingSenderId: "936205320647",
  appId: "1:936205320647:web:cb4dfd21190e4accd2d9e2",
  measurementId: "G-4RG69EJFDE"
};

// Initialize Firebase
try {
    const app = firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();
    
    // Test connection dengan collection yang benar
    db.collection("nilai_mahasiswa").doc("test").set({
        test: "connection",
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
        console.log("Firestore connection test successful");
    }).catch((error) => {
        console.error("Firestore connection test failed:", error);
    });
    
    console.log("Firebase initialized successfully");
} catch (error) {
    console.error("Firebase initialization error:", error);
}