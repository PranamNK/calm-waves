
require('dotenv').config({ path: '.env.local' });
const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

async function testConnection() {
    console.log("Testing Firebase Admin Connection...");

    const key = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
    if (!key) {
        console.error("❌ No Key Found");
        return;
    }

    try {
        let jsonString = key;
        if (jsonString.startsWith("'") && jsonString.endsWith("'")) {
            jsonString = jsonString.slice(1, -1);
        }

        const serviceAccount = JSON.parse(jsonString);
        // Fix newlines
        if (serviceAccount.private_key) {
            serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
        }

        const app = initializeApp({
            credential: cert(serviceAccount)
        });

        const db = getFirestore(app);

        console.log("Attempting to write to Firestore...");
        await db.collection('test_connectivity').add({
            timestamp: new Date(),
            connected: true
        });

        console.log("✅ SUCCESS: Successfully wrote to Firestore!");

    } catch (error) {
        console.error("❌ FAILED:", error);
    }
}

testConnection();
