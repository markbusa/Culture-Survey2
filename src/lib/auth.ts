
import { auth, db } from './firebase';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    updateProfile
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export const signUpWithEmail = async (email: string, password: string, displayName: string) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update the user's profile with their display name
        await updateProfile(user, { displayName });

        // Create a document in Firestore to store user role
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            displayName: displayName,
            email: user.email,
            role: 'interviewer', // Assign 'interviewer' role by default
            createdAt: new Date(),
        });
        
        return { user };
    } catch (error: any) {
        switch (error.code) {
            case 'auth/email-already-in-use':
                return { error: 'This email address is already in use.' };
            case 'auth/invalid-email':
                return { error: 'Please enter a valid email address.' };
            case 'auth/weak-password':
                return { error: 'The password is too weak. Please use at least 6 characters.' };
            default:
                return { error: 'An unexpected error occurred. Please try again.' };
        }
    }
};

export const signInWithEmail = async (email: string, password: string) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return { user: userCredential.user };
    } catch (error: any) {
        // Provide more user-friendly error messages
        switch (error.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                return { error: 'Invalid email or password.' };
            case 'auth/invalid-email':
                return { error: 'Please enter a valid email address.' };
            default:
                return { error: 'An unexpected error occurred. Please try again.' };
        }
    }
};

export const signOut = async () => {
    try {
        await auth.signOut();
        return { success: true };
    } catch (error: any) {
        return { error: error.message };
    }
}
