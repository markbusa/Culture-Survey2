
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, initializeFirestore, memoryLocalCache } from "firebase/firestore";

const firebaseConfig = {
    projectId: "culture-compass-irixd",
    appId: "1:12313483986:web:3852630daeec2d52c16b0b",
    storageBucket: "culture-compass-irixd.firebasestorage.app",
    apiKey: "AIzaSyC9T5-yl2A7onAEoCTIpFPZTCzvkP3rjYg",
    authDomain: "culture-compass-irixd.firebaseapp.com",
    messagingSenderId: "12313483986",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Use initializeFirestore for more control, especially in server environments
const db = initializeFirestore(app, {
    localCache: memoryLocalCache(),
});


export { app, db };
