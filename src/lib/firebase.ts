
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, initializeFirestore, memoryLocalCache, Firestore } from "firebase/firestore";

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

let db: Firestore;

if (process.env.NODE_ENV === 'development') {
    // In development mode, use a global variable so that the value
    // is preserved across module reloads caused by HMR (Hot Module Replacement).
    if (!(global as any)._firestore) {
        (global as any)._firestore = initializeFirestore(app, {
            localCache: memoryLocalCache(),
        });
    }
    db = (global as any)._firestore;
} else {
    // In production mode, it's safe to use a global variable.
    db = initializeFirestore(app, {
        localCache: memoryLocalCache(),
    });
}


export { app, db };
