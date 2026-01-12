import "server-only";
import { initializeApp, getApps, getApp, cert, type ServiceAccount } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";

// Parse the service account JSON from the environment variable
const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

let app;

if (getApps().length === 0) {
    if (!serviceAccountKey) {
        throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_KEY environment variable");
    }

    try {
        // Sanitize: Remove wrapping single quotes if Next.js loaded them
        let jsonString = serviceAccountKey;
        if (jsonString.startsWith("'") && jsonString.endsWith("'")) {
            jsonString = jsonString.slice(1, -1);
        }

        const serviceAccount = JSON.parse(jsonString) as ServiceAccount;

        // Fix for "private_key" having literal "\n" characters instead of real newlines
        if (serviceAccount.private_key) {
            serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
        }

        app = initializeApp({
            credential: cert(serviceAccount),
        });
    } catch (error) {
        console.error("Firebase Admin initialization error:", error);
        console.error("Debug: Key content (safe-ish):", serviceAccountKey ? serviceAccountKey.substring(0, 20) + "..." : "undefined");
        throw new Error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY. Ensure it is a valid JSON string.");
    }
} else {
    app = getApp();
}

const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
