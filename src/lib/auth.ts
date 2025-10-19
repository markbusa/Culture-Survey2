
'use client';

import { auth, db } from '@/lib/firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';


const SUPER_ADMIN_EMAILS = ['admin@example.com', 'markbusaosowo@gmail.com'];

export async function getUserRole(user: User | null): Promise<'super-admin' | 'interviewer'> {
    if (!user || !user.email) {
        return 'interviewer';
    }
    
    // Check the hardcoded list first
    if (SUPER_ADMIN_EMAILS.includes(user.email)) {
        return 'super-admin';
    }

    // Then check the 'admins' collection in Firestore
    const adminDocRef = doc(db, 'admins', user.email);
    const adminDoc = await getDoc(adminDocRef);

    if (adminDoc.exists() && adminDoc.data()?.role === 'super-admin') {
        return 'super-admin';
    }

    // Default to 'interviewer' if no specific role is found
    return 'interviewer';
}


export async function signUpWithEmail(
  email: string,
  password: string
): Promise<{ user: User; role: 'interviewer' | 'super-admin' } | { error: string }> {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const role = await getUserRole(user);

    // Create a user document in the 'users' collection
    await setDoc(doc(db, 'users', user.uid), {
        email: user.email,
        role: role,
        createdAt: serverTimestamp(),
    });
    
    // If the new user is a super admin based on the hardcoded list, ensure they are in the admins collection too
    if (role === 'super-admin') {
         await setDoc(doc(db, 'admins', email), {
            email: email,
            role: 'super-admin',
            addedAt: serverTimestamp(),
        }, { merge: true });
    }

    return { user, role };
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
    const role = await getUserRole(user);
    return { user, role };
  } catch (error: any)
{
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
