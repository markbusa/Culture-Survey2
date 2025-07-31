
import * as admin from 'firebase-admin';
import { firebaseConfig } from './firebase'; // Import client-side config as a fallback

// This is a server-side only file.
// Do not import this on the client.

// Initialize Firebase Admin SDK only if it hasn't been initialized yet.
if (!admin.apps.length) {
  try {
    // Check if the service account key is available in environment variables
    const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
    if (serviceAccountKey) {
      const serviceAccount = JSON.parse(serviceAccountKey);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    } else {
      // Fallback for local development if the env var isn't set.
      // This uses Application Default Credentials.
      console.warn("Firebase service account key not found. Initializing with default project config. This is suitable for local development but not for production.");
      admin.initializeApp({
        projectId: firebaseConfig.projectId,
      });
    }
  } catch (error) {
    console.error('Error initializing Firebase Admin SDK:', error);
    // In a real app, you might want to handle this more gracefully
    throw new Error('Failed to initialize Firebase Admin SDK.');
  }
}

const auth = admin.auth();
const db = admin.firestore();

export { auth, db };
