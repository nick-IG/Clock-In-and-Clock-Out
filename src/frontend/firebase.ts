// import { initializeApp } from "firebase/app";
// import { getFirestore, Firestore } from "firebase/firestore";
// import { } from 'https://www.gstatic.com/firebasejs/12.8.0/firebase-SERVICE.js

//@ts-ignore
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";

import {
  getFirestore,
  Firestore, //@ts-ignore
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";
import { firebaseConfig } from "./config.js";

let db: Firestore;

export function initFirebase(): Firestore {
  if (!db) {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
  }
  return db;
}
export function getDB(): Firestore {
  if (!db) {
    throw new Error("Firebase NOT Initialized. Call initFirebase()");
  }
  return db;
}
