
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAuth, Auth, initializeAuth, browserLocalPersistence } from "firebase/auth";


export const firebaseConfig = {
  "projectId": "culture-compass-irixd",
  "appId": "1:12313483986:web:3852630daeec2d52c16b0b",
  "storageBucket": "culture-compass-irixd.firebasestorage.app",
  "apiKey": "AIzaSyC9T5-yl2A7onAEoCTIpFPZTCzvkP3rjYg",
  "authDomain": "culture-compass-irixd.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "12313483986"
};


// Initialize Firebase
let app: FirebaseApp;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const db: Firestore = getFirestore(app);
// Explicitly initialize Auth with browser-local persistence to avoid CSP issues.
const auth: Auth = initializeAuth(app, {
  persistence: browserLocalPersistence
});


export { app, db, auth };
