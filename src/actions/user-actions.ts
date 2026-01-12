"use server";

import { auth } from "@/lib/firebase/admin";
import { completeOnboarding } from "@/services/user-service";
import { getSession } from "@/actions/auth-actions";
import { revalidatePath } from "next/cache";

export async function saveOnboardingDataAction(data: { nickname: string, stressLevel: string, goals: string[], duration: string }) {
    try {
        const session = await getSession();
        if (!session || !session.uid) {
            throw new Error("Unauthorized");
        }

        await completeOnboarding(session.uid, data);

        revalidatePath('/dashboard');
        revalidatePath('/dashboard/music');

        return { success: true };
    } catch (error: any) {
        console.error("Failed to save onboarding data:", error);
        return { success: false, error: error.message };
    }
}
