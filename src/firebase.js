import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyAg606-kl6hqkiZGmb7h7qS1lR-tQhmKGE",
    authDomain: "edfirebase-ca837.firebaseapp.com",
    projectId: "edfirebase-ca837",
    storageBucket: "edfirebase-ca837.firebasestorage.app",
    messagingSenderId: "760750649214",
    appId: "1:760750649214:web:1974478a2a9e2aaec00d2f",
    measurementId: "G-LV1FBC670T"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
