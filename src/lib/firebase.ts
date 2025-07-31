
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";


const firebaseConfig = {
  "projectId": "culture-compass-irixd",
  "appId": "1:12313483986:web:b042b87f4c9c193c16b0b3",
  "storageBucket": "culture-compass-irixd.appspot.com",
  "apiKey": "AIzaSyAz_-_y0Z_nKGVoWq4U7I43S9YKq-J3MQA",
  "authDomain": "culture-compass-irixd.firebaseapp.com",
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
const auth: Auth = getAuth(app);

export { app, db, auth };
