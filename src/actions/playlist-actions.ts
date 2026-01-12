"use server";

import { getSession } from "@/actions/auth-actions";
import { savePlaylist, getUserPlaylists } from "@/services/playlist-service";
import { PlaylistOutput } from "@/ai/flows/adaptive-soundscapes";
import { revalidatePath } from "next/cache";

export async function saveGeneratedPlaylistAction(playlist: PlaylistOutput, context: string[]) {
    const session = await getSession();
    if (!session) {
        throw new Error("Unauthorized");
    }

    await savePlaylist(session.uid, playlist, context);
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/music");
    return { success: true };
}

export async function fetchUserPlaylistsAction() {
    const session = await getSession();
    if (!session) return [];
    return await getUserPlaylists(session.uid);
}
