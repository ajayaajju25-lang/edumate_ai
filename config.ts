
// NOTE: This is a "client" file and requires the "use client" directive
// at the top of the file. However, because it is not a React component,
// the Next.js compiler will still try to render it on the server.
// We are intentionally NOT including "use client" in this file.

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// These variables are exposed to the client-side
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

function initializeFirebase() {
    if (getApps().length > 0) {
        return {
            app: getApp(),
            auth: getAuth(getApp()),
            db: getFirestore(getApp())
        }
    }
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);
    return { app, auth, db };
}


export const { app, auth, db } = initializeFirebase();
