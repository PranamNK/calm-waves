"use server";

import { getSession } from "@/actions/auth-actions";
import { logMood, getMoodHistory } from "@/services/mood-service";
import { revalidatePath } from "next/cache";

export async function submitMoodCheckInAction(mood: string, note?: string) {
    const session = await getSession();
    if (!session) {
        throw new Error("Unauthorized");
    }

    await logMood(session.uid, mood, note);
    revalidatePath("/dashboard");
    return { success: true };
}

export async function fetchMoodHistoryAction() {
    const session = await getSession();
    if (!session) return [];
    return await getMoodHistory(session.uid);
}
