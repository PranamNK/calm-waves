
"use client";

import { useState, type FormEvent, useEffect } from 'react';
import { generatePlaylist, type PlaylistInput, type PlaylistOutput } from '@/ai/flows/adaptive-soundscapes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Music, ListMusic, Bot } from 'lucide-react';

const audioPreferencesOptions = ["Rain", "Ocean", "ASMR", "Forest", "White Noise", "Binaural Beats"];
const stressLevels = [
  { id: "healthy", label: "Healthy" },
  { id: "mildly_stressed", label: "Mildly Stressed" },
  { id: "moderately_stressed", label: "Moderately Stressed" },
  { id: "severely_stressed", label: "Severely Stressed" },
];

export function PlaylistGenerator() {
  const [formData, setFormData] = useState<PlaylistInput>({
    audioPreferences: [],
    moodLogs: ['Felt good today, productive morning.'], // Default example
    stressLevel: 'Mildly Stressed', // Default
  });
  const [playlistOutput, setPlaylistOutput] = useState<PlaylistOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load preferences from localStorage on component mount
    const storedStressLevel = localStorage.getItem('userStressLevel');
    const storedAudioPreferences = localStorage.getItem('userAudioPreferences');

    let initialAudioPrefs: string[] = [];
    if (storedAudioPreferences) {
      try {
        initialAudioPrefs = JSON.parse(storedAudioPreferences);
      } catch (e) {
        console.error("Failed to parse stored audio preferences", e);
      }
    }

    setFormData((prev) => ({
      ...prev,
      stressLevel: storedStressLevel || prev.stressLevel,
      audioPreferences: initialAudioPrefs.length > 0 ? initialAudioPrefs : prev.audioPreferences,
    }));
  }, []);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === 'moodLogs' ? value.split('\n') : value }));
  };

  const handleCheckboxChange = (preference: string) => {
    setFormData((prev) => {
      const newPreferences = prev.audioPreferences.includes(preference)
        ? prev.audioPreferences.filter((p) => p !== preference)
        : [...prev.audioPreferences, preference];
      return { ...prev, audioPreferences: newPreferences };
    });
  };

  const handleStressLevelChange = (value: string) => {
    setFormData((prev) => ({ ...prev, stressLevel: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setPlaylistOutput(null);

    try {
      if (formData.audioPreferences.length === 0) {
        setError("Please select at least one audio preference.");
        setIsLoading(false);
        return;
      }
      const result = await generatePlaylist(formData);
      setPlaylistOutput(result);

      // Save to backend
      // We pass mood context (preferences + stress level) for future reference
      const context = [...formData.audioPreferences, formData.stressLevel];
      try {
        // Dynamically import to separate server/client concerns if strict separating is needed, 
        // but since it's a Server Action imported in Client Component, Next.js handles it.
        const { saveGeneratedPlaylistAction } = await import("@/actions/playlist-actions");
        await saveGeneratedPlaylistAction(result, context);
      } catch (saveError) {
        console.error("Failed to save playlist to history:", saveError);
        // Don't block the UI result, just log it
      }

    } catch (err) {
      console.error("Error generating playlist:", err);
      setError("Failed to generate playlist. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center"><Music className="mr-2 h-6 w-6 text-primary" /> Create Your Adaptive Soundscape</CardTitle>
          <CardDescription className="font-body">
            Your current stress level is set to: <span className="font-semibold text-primary">{formData.stressLevel}</span>.
            Adjust preferences and our AI will craft a personalized playlist.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label className="font-body text-lg">Audio Preferences</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-1">
                {audioPreferencesOptions.map((pref) => (
                  <div key={pref} className="flex items-center space-x-2">
                    <Checkbox
                      id={`pref-${pref}`}
                      checked={formData.audioPreferences.includes(pref)}
                      onCheckedChange={() => handleCheckboxChange(pref)}
                    />
                    <Label htmlFor={`pref-${pref}`} className="font-body font-normal text-sm">{pref}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="moodLogs" className="font-body text-lg">Recent Mood / Thoughts (Optional)</Label>
              <Textarea
                id="moodLogs"
                name="moodLogs"
                value={formData.moodLogs.join('\n')}
                onChange={handleInputChange}
                placeholder="e.g., Feeling a bit overwhelmed today.&#10;Had a calm morning walk."
                className="font-body min-h-[80px]"
              />
              <p className="text-xs text-muted-foreground font-body">Enter each thought on a new line.</p>
            </div>

            <div className="space-y-2">
              <Label className="font-body text-lg">Override Current Stress Level (Optional)</Label>
              <RadioGroup
                value={formData.stressLevel}
                onValueChange={handleStressLevelChange}
                className="flex flex-col space-y-1"
              >
                {stressLevels.map((level) => (
                  <div key={level.id} className="flex items-center space-x-2">
                    <RadioGroupItem value={level.label} id={`form-${level.id}`} />
                    <Label htmlFor={`form-${level.id}`} className="font-body font-normal">{level.label}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Bot className="mr-2 h-4 w-4" />
                  Generate Playlist
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertTitle className="font-headline">Error</AlertTitle>
          <AlertDescription className="font-body">{error}</AlertDescription>
        </Alert>
      )}

      {playlistOutput && (
        <Card className="shadow-lg animate-fade-in">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center"><ListMusic className="mr-2 h-6 w-6 text-accent" /> Your Personalized Playlist</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold font-body text-lg">AI Rationale:</h3>
              <p className="font-body text-muted-foreground">{playlistOutput.playlistDescription}</p>
            </div>
            <div>
              <h3 className="font-semibold font-body text-lg">Tracks:</h3>
              <ul className="list-disc list-inside space-y-1 pl-2 font-body text-muted-foreground">
                {playlistOutput.playlist.map((track, index) => (
                  <li key={index}>{track}</li>
                ))}
              </ul>
            </div>
            {/* Placeholder for audio player */}
            <div className="mt-4 p-4 border rounded-lg bg-muted/50">
              <p className="text-center text-muted-foreground font-body">Audio player controls would go here.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
