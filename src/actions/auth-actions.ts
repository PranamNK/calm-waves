"use server";

import { cookies } from "next/headers";
import { auth } from "@/lib/firebase/admin";

import { createUserProfile } from "@/services/user-service";

export async function createSession(idToken: string) {
    try {
        const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days

        // 1. Verify the ID token first to get user details
        console.log("Debug: Verifying ID Token...");
        const decodedToken = await auth.verifyIdToken(idToken);
        console.log("Debug: ID Token Verified for UID:", decodedToken.uid);

        // 2. Ensure User Profile exists in Firestore
        console.log("Debug: Creating/Updating User Profile...");
        const userProfile = await createUserProfile({
            uid: decodedToken.uid,
            email: decodedToken.email,
            displayName: decodedToken.name || "",
        });
        console.log("Debug: User Profile Confirmed.");

        // 3. Create Session Cookie
        console.log("Debug: Creating Session Cookie...");
        const sessionCookie = await auth.createSessionCookie(idToken, { expiresIn });
        console.log("Debug: Session Cookie Created.");

        cookies().set("__session", sessionCookie, {
            maxAge: expiresIn,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            path: "/",
            sameSite: "lax",
        });

        // Determine if onboarding is needed (default to true if flag is missing)
        const isOnboarding = userProfile.onboardingCompleted === false;

        return { success: true, isOnboarding };
    } catch (error: any) {
        console.error("Failed to create session cookie:", error);
        return { success: false, error: error.message || "Authentication failed" };
    }
}

export async function removeSession() {
    cookies().delete("__session");
    return { success: true };
}

export async function getSession() {
    const sessionCookie = cookies().get("__session")?.value;
    if (!sessionCookie) return null;

    try {
        const decodedClaims = await auth.verifySessionCookie(sessionCookie, true);
        return decodedClaims;
    } catch (error) {
        // console.warn("Invalid session cookie", error);
        return null;
    }
}
