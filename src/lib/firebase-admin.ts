
import * as admin from 'firebase-admin';

// This is a server-side only file.
// Do not import this on the client.

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

if (!serviceAccount) {
    throw new Error('Firebase service account key not found. Please set the FIREBASE_SERVICE_ACCOUNT_KEY environment variable.');
}

try {
    if (!admin.apps.length) {
        admin.initializeApp({
            credential: admin.credential.cert(JSON.parse(serviceAccount))
        });
    }
} catch (error: any) {
    console.error('Firebase admin initialization error', error.stack);
}


export const auth = admin.auth();
export const db = admin.firestore();
