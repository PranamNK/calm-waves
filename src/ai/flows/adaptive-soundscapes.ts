// src/ai/flows/adaptive-soundscapes.ts
'use server';

/**
 * @fileOverview A Genkit flow for generating personalized music playlists based on user data.
 *
 * - generatePlaylist - A function that generates a personalized music playlist.
 * - PlaylistInput - The input type for the generatePlaylist function.
 * - PlaylistOutput - The return type for the generatePlaylist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PlaylistInputSchema = z.object({
  audioPreferences: z
    .array(z.string())
    .describe('List of audio preferences selected by the user (e.g., Rain, Ocean, ASMR).'),
  moodLogs: z
    .array(z.string())
    .describe('Array of mood logs with mood check-in data (e.g., emojis or colors)'),
  stressLevel: z
    .string()
    .describe('The user stress level based on the onboarding questionnaire (Healthy, Mildly stressed, Moderately stressed, Severely stressed)'),
});
export type PlaylistInput = z.infer<typeof PlaylistInputSchema>;

const PlaylistOutputSchema = z.object({
  playlistDescription: z
    .string()
    .describe('A description of the generated playlist, including the rational for the list.'),
  playlist: z.array(z.string()).describe('An array of music tracks suited for the user.'),
});
export type PlaylistOutput = z.infer<typeof PlaylistOutputSchema>;

export async function generatePlaylist(input: PlaylistInput): Promise<PlaylistOutput> {
  return generatePlaylistFlow(input);
}

const prompt = ai.definePrompt({
  name: 'playlistPrompt',
  input: {schema: PlaylistInputSchema},
  output: {schema: PlaylistOutputSchema},
  prompt: `You are a music therapist AI. Given a user's mood logs, audio preferences, and stress level, you will generate a personalized music playlist suited for relaxation.

Stress Level: {{{stressLevel}}}
Audio Preferences: {{#each audioPreferences}}{{{this}}}, {{/each}}
Mood Logs: {{#each moodLogs}}{{{this}}}, {{/each}}

Based on this information, create a playlist with songs that would be most relaxing for the user. Explain the rational for the playlist in playlistDescription field.
`,
});

const generatePlaylistFlow = ai.defineFlow(
  {
    name: 'generatePlaylistFlow',
    inputSchema: PlaylistInputSchema,
    outputSchema: PlaylistOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
