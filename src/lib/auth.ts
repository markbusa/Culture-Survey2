
'use client';

import { auth, db } from '@/lib/firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';


// Hardcoded list is removed to rely solely on the database.

export async function getUserRole(user: User | null): Promise<'super-admin' | 'interviewer'> {
    if (!user || !user.email) {
        return 'interviewer';
    }
    
    // Check the 'admins' collection in Firestore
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
): Promise<{ user: User; role: 'interviewer' } | { error: string }> {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // New users are always assigned the 'interviewer' role upon creation.
    // Super admin status would need to be granted separately.
    await setDoc(doc(db, 'users', user.uid), {
        email: user.email,
        role: 'interviewer',
        createdAt: serverTimestamp(),
    });
    
    // If the new user is a pre-designated admin, add them to the admins collection
    if (email === 'markbusaosowo@gmail.com' || email === 'admin@example.com') {
         await setDoc(doc(db, 'admins', email), {
            email: email,
            role: 'super-admin',
            addedAt: serverTimestamp(),
        });
    }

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
