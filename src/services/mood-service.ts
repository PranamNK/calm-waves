import { db } from "@/lib/firebase/admin";

export interface MoodLog {
    id: string;
    userId: string;
    mood: string; // Emoji or value
    note?: string;
    timestamp: Date;
}

const COLLECTION = "mood_logs";

export async function logMood(userId: string, mood: string, note?: string) {
    const docRef = db.collection(COLLECTION).doc();
    const log: MoodLog = {
        id: docRef.id,
        userId,
        mood,
        note,
        timestamp: new Date(),
    };

    await docRef.set(log);
    return log;
}

export async function getMoodHistory(userId: string) {
    const snapshot = await db
        .collection(COLLECTION)
        .where("userId", "==", userId)
        .orderBy("timestamp", "desc")
        .limit(30)
        .get();

    return snapshot.docs.map(doc => {
        const data = doc.data();
        return {
            ...data,
            timestamp: data.timestamp.toDate().toISOString()
        };
    });
}
