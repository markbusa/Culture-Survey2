
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";


const firebaseConfig = {
    apiKey: "AIzaSyA4Yk8P6V-2yJ6R8zX1wBqJ_zX7vYcFtDo",
    authDomain: "culture-compass-430200.firebaseapp.com",
    projectId: "culture-compass-430200",
    storageBucket: "culture-compass-430200.appspot.com",
    messagingSenderId: "107129754346",
    appId: "1:107129754346:web:a66bff9442a926f743555f",
    measurementId: "G-9V4Y32GEB9"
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
