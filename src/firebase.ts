import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";
import { getAnalytics } from "firebase/analytics";

const config = {
    apiKey: "REDACTED_FIREBASE_API_KEY",
    authDomain: "your-project-id.firebaseapp.com",
    databaseURL: "https://your-project-id-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:7cbb9f1480377b62bb6787",
    measurementId: "G-JRBW9ERYYJ"
};

const app = initializeApp(config);
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);

const functions = getFunctions();
const generateElectionKeys = httpsCallable(functions, "generateElectionKeys");
const calculateResults = httpsCallable(functions, "calculateResults");

export { auth, db, analytics, functions, generateElectionKeys, calculateResults };