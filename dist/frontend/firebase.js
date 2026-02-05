// import { initializeApp } from "firebase/app";
// import { getFirestore, Firestore } from "firebase/firestore";
// import { } from 'https://www.gstatic.com/firebasejs/12.8.0/firebase-SERVICE.js
//@ts-ignore
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getFirestore, } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";
import { firebaseConfig } from "./config.js";
let db;
export function initFirebase() {
    if (!db) {
        const app = initializeApp(firebaseConfig);
        db = getFirestore(app);
    }
    return db;
}
export function getDB() {
    if (!db) {
        throw new Error("Firebase NOT Initialized. Call initFirebase()");
    }
    return db;
}
