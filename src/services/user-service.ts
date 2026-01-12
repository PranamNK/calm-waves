import { db } from "@/lib/firebase/admin";

export interface UserProfile {
    uid: string;
    email: string;
    displayName?: string;
    stressLevel?: string;
    preferences?: string[];
    preferredDuration?: string;
    createdAt: Date;
    onboardingCompleted: boolean;
}

// Minimal interface compatible with both client 'User' and admin 'DecodedIdToken'
export interface AuthUser {
    uid: string;
    email?: string | null;
    displayName?: string | null;
}

const COLLECTION = "users";

export async function createUserProfile(user: AuthUser) {
    const userRef = db.collection(COLLECTION).doc(user.uid);
    const snapshot = await userRef.get();

    if (!snapshot.exists) {
        const newProfile: UserProfile = {
            uid: user.uid,
            email: user.email || "",
            displayName: user.displayName || "",
            createdAt: new Date(),
            onboardingCompleted: false,
        };
        await userRef.set(newProfile);
        return newProfile;
    }

    return snapshot.data() as UserProfile;
}

export async function getUserProfile(uid: string) {
    const doc = await db.collection(COLLECTION).doc(uid).get();
    return doc.exists ? (doc.data() as UserProfile) : null;
}

export async function updateUserPreferences(uid: string, preferences: string[], stressLevel?: string) {
    const updateData: any = { preferences };
    if (stressLevel) updateData.stressLevel = stressLevel;

    await db.collection(COLLECTION).doc(uid).update(updateData);
}

export async function completeOnboarding(uid: string, data: { nickname: string, stressLevel: string, goals: string[], duration: string }) {
    await db.collection(COLLECTION).doc(uid).update({
        displayName: data.nickname,
        stressLevel: data.stressLevel,
        preferences: data.goals,
        preferredDuration: data.duration,
        onboardingCompleted: true,
        onboardedAt: new Date()
    });
}
