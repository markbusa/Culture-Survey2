
'use server';

import * as admin from 'firebase-admin';
import { firebaseConfig } from './firebase'; 

// This is a server-side only file.
// Do not import this on the client.

// Initialize Firebase Admin SDK only if it hasn't been initialized yet.
if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
      projectId: firebaseConfig.projectId,
      storageBucket: firebaseConfig.storageBucket,
    });
  } catch (error) {
    console.error('Error initializing Firebase Admin SDK:', error);
    // In a real app, you might want to handle this more gracefully
    throw new Error('Failed to initialize Firebase Admin SDK.');
  }
}

const auth = admin.auth();
const db = admin.firestore();

export { auth, db };
