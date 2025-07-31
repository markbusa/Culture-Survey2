
'use client';

import { 
    getAuth, 
    onAuthStateChanged, 
    GoogleAuthProvider, 
    signInWithPopup, 
    signOut as firebaseSignOut,
    User
} from "firebase/auth";
import { app, db } from "./firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";

export const auth = getAuth(app);

export type Role = 'super-admin' | 'interviewer' | null;

const SUPER_ADMIN_UID = 'bXk5a0229wc6kYkQn431qT6xHoz2'; // A fixed UID for the super-admin

export async function signInWithGoogle(): Promise<User | null> {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    // Add user to Firestore if they don't exist
    const userDocRef = doc(db, "users", user.uid);
    const userDoc = await getDoc(userDocRef);
    if (!userDoc.exists()) {
        const role = user.uid === SUPER_ADMIN_UID ? 'super-admin' : 'interviewer';
        await setDoc(userDocRef, {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            role: role,
            createdAt: new Date(),
        });
    }

    return user;
  } catch (error) {
    console.error("Error signing in with Google: ", error);
    return null;
  }
}

export async function signOut() {
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    console.error("Error signing out: ", error);
  }
}

export function onAuthStateChangeWrapper(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export async function getUserRole(uid: string): Promise<Role> {
    if (uid === SUPER_ADMIN_UID) {
        return 'super-admin';
    }
    const userDocRef = doc(db, "users", uid);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
        const userData = userDoc.data();
        return userData.role || 'interviewer';
    }
    return 'interviewer';
}
