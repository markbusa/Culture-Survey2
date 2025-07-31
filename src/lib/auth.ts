
'use client';

import { auth, db } from '@/lib/firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';


// Hardcoded super-admin UID for demo purposes
const SUPER_ADMIN_UID = 'bX1x2y3z4a5b6c7d8e9f0g1h';

export async function getUserRole(uid: string): Promise<'super-admin' | 'interviewer'> {
    if (uid === SUPER_ADMIN_UID) {
        return 'super-admin';
    }
    const userDocRef = doc(db, 'users', uid);
    const userDoc = await getDoc(userDocRef);

    if (userDoc.exists() && userDoc.data()?.role) {
        return userDoc.data()?.role;
    }
    // Default to 'interviewer' if no specific role is found
    return 'interviewer';
}

export async function signUpWithEmail(
  email: string,
  password: string
): Promise<{ user: User; role: 'interviewer' } | { error: string }> {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Assign 'interviewer' role to new users on the client side
    await setDoc(doc(db, 'users', user.uid), {
        email: user.email,
        role: 'interviewer',
        createdAt: serverTimestamp(),
    });
    
    return { user, role: 'interviewer' };
  } catch (error: any) {
    console.error('Sign up error:', error);
    let errorMessage = error.message || 'Failed to create account.';
    if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'An account with this email address already exists.'
    }
    return { error: errorMessage };
  }
}

export async function signInWithEmail(
  email: string,
  password:string
): Promise<{ user: User; role: string } | { error: string }> {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    const role = await getUserRole(user.uid);
    return { user, role };
  } catch (error: any) {
    console.error('Sign in error:', error);
    let errorMessage = error.message || 'Failed to sign in.';
    if(error.code === 'auth/invalid-credential') {
        errorMessage = 'Invalid email or password. Please try again.';
    }
    return { error: errorMessage };
  }
}

export async function signOut() {
  try {
    await firebaseSignOut(auth);
    return { success: true };
  } catch (error: any) {
    console.error('Sign out error:', error);
    return { error: error.message || 'Failed to sign out.' };
  }
}
