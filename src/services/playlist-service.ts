import { db } from "@/lib/firebase/admin";
import { PlaylistOutput } from "@/ai/flows/adaptive-soundscapes";

export interface SavedPlaylist extends PlaylistOutput {
    id: string;
    userId: string;
    createdAt: Date;
    moodContext: string[]; // e.g. ["Rain", "High Stress"]
}

const COLLECTION = "playlists";

export async function savePlaylist(userId: string, playlist: PlaylistOutput, context: string[]) {
    const docRef = db.collection(COLLECTION).doc();
    const newPlaylist: SavedPlaylist = {
        id: docRef.id,
        userId,
        ...playlist,
        moodContext: context,
        createdAt: new Date(),
    };

    await docRef.set(newPlaylist);
    return newPlaylist;
}

export async function getUserPlaylists(userId: string) {
    const snapshot = await db
        .collection(COLLECTION)
        .where("userId", "==", userId)
        .orderBy("createdAt", "desc")
        .limit(20)
        .get();

    return snapshot.docs.map(doc => {
        const data = doc.data();
        // Convert Timestamp to Date for client component serialization
        return {
            ...data,
            createdAt: data.createdAt.toDate().toISOString()
        };
    });
}
