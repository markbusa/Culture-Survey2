
'use server';

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth as clientAuth, db } from './firebase';

// Hardcoded super admin UID for demonstration purposes
const SUPER_ADMIN_UID = 'b6BUnA3emQWPsV5aK8aW3x3TJow1';

/**
 * Creates a new user with email and password, and assigns them the 'interviewer' role.
 */
export async function signUpWithEmail(email: string, password: string): Promise<{ error?: string }> {
  try {
    const userCredential = await createUserWithEmailAndPassword(clientAuth, email, password);
    const user = userCredential.user;

    // Create a document in Firestore to store user role
    await setDoc(doc(db, 'users', user.uid), {
      email: user.email,
      role: 'interviewer', // All new sign-ups are interviewers
    });

    return {};
  } catch (error: any) {
    let errorMessage = "An unexpected error occurred during sign up.";
    switch (error.code) {
        case 'auth/email-already-in-use':
            errorMessage = 'This email address is already in use by another account.';
            break;
        case 'auth/invalid-email':
            errorMessage = 'The email address is not valid.';
            break;
        case 'auth/operation-not-allowed':
            errorMessage = 'Email/password accounts are not enabled.';
            break;
        case 'auth/weak-password':
            errorMessage = 'The password is too weak.';
            break;
        default:
             errorMessage = error.message;
             break;
    }
    console.error("Sign up error:", error.code, error.message);
    return { error: `Sign Up Failed: ${errorMessage}` };
  }
}

/**
 * Signs in a user with their email and password.
 */
export async function signInWithEmail(email: string, password: string): Promise<{ error?: string }> {
  try {
    await signInWithEmailAndPassword(clientAuth, email, password);
    return {};
  } catch (error: any) {
    let errorMessage = "An unexpected error occurred during sign in.";
     switch (error.code) {
        case 'auth/invalid-credential':
             errorMessage = 'Invalid credentials. Please check your email and password.';
             break;
        case 'auth/user-disabled':
            errorMessage = 'This user account has been disabled.';
            break;
        case 'auth/user-not-found':
            errorMessage = 'No user found with this email.';
            break;
        case 'auth/wrong-password':
            errorMessage = 'Incorrect password. Please try again.';
            break;
        default:
             errorMessage = error.message;
             break;
    }
    console.error("Sign in error:", error.code, error.message);
    return { error: `Sign In Failed: ${errorMessage}` };
  }
}

/**
 * Signs out the current user.
 */
export async function signOutUser(): Promise<{ error?: string }> {
  try {
    await signOut(clientAuth);
    return {};
  } catch (error: any) {
    console.error("Sign out error:", error.message);
    return { error: 'Failed to sign out.' };
  }
}

/**
 * Retrieves the role of a user from Firestore.
 * Defaults to 'interviewer' if no role is found.
 */
export async function getUserRole(uid: string): Promise<'super-admin' | 'interviewer'> {
  // Check if the UID matches the hardcoded super admin
  if (uid === SUPER_ADMIN_UID) {
    return 'super-admin';
  }
  
  try {
    const userDocRef = doc(db, 'users', uid);
    const userDoc = await getDoc(userDocRef);

    if (userDoc.exists() && userDoc.data().role) {
      const role = userDoc.data().role;
      if (role === 'super-admin' || role === 'interviewer') {
        return role;
      }
    }
    // Default to 'interviewer' if no specific role is set or document doesn't exist
    return 'interviewer';
  } catch (error) {
    console.error("Error fetching user role:", error);
    // Return the most restrictive role in case of an error
    return 'interviewer';
  }
}
