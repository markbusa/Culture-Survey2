
import * as admin from 'firebase-admin';

// This is a server-side only file.
// Do not import this on the client.

// Check if the service account key is available in environment variables
const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

if (!serviceAccountKey) {
  // This check is primarily for local development. In a hosted environment,
  // the variable should always be set.
  if (process.env.NODE_ENV !== 'production') {
    console.warn(
      'Firebase service account key not found. Firebase Admin SDK will not be initialized. This is expected for client-side rendering, but will cause errors in server-side logic.'
    );
  } else {
    throw new Error(
      'Firebase service account key not found in environment variables.'
    );
  }
}

// Initialize Firebase Admin SDK only if it hasn't been initialized yet
// and the service account key is available.
if (serviceAccountKey && !admin.apps.length) {
  try {
    const serviceAccount = JSON.parse(serviceAccountKey);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } catch (error) {
    console.error('Error parsing Firebase service account key:', error);
    throw new Error('Failed to initialize Firebase Admin SDK.');
  }
}

// Export admin services if initialized, otherwise export null or throw error
// to prevent runtime failures in code that conditionally uses the Admin SDK.
const auth = admin.apps.length ? admin.auth() : null;
const db = admin.apps.length ? admin.firestore() : null;

if (!auth || !db) {
    if (process.env.NODE_ENV === 'production' || serviceAccountKey) {
         throw new Error("Firebase Admin SDK could not be initialized. This is a fatal error for server-side operations.");
    }
}


export { auth, db };
