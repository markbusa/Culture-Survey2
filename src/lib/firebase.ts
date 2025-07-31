
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";


const firebaseConfig = {
    apiKey: "AIzaSyBw4Qh4zL-n2_s4T9zY3wRk_xV7cIeLgHo",
    authDomain: "prompt-lab-da25f.firebaseapp.com",
    projectId: "prompt-lab-da25f",
    storageBucket: "prompt-lab-da25f.appspot.com",
    messagingSenderId: "991668833947",
    appId: "1:991668833947:web:a62e316d337c7f3851505c"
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
