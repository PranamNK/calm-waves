
'use client';

import { useEffect, useState } from 'react';
import { PlaylistGenerator } from '@/components/playlist-generator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Music, Search, Wand2, Sparkles, PlayCircle } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface RecommendedSession {
  title: string;
  description: string;
  duration: string;
  imageHint: string;
  localImageSrc: string;
}

const getRecommendedSession = (
  stressLevel: string | null,
  audioPreferences: string[],
  preferredDuration: string | null
): RecommendedSession => {
  let session: RecommendedSession = {
    title: "General Relaxation Mix",
    description: `A balanced mix of calming sounds to help you unwind. Duration: ${preferredDuration || "15 minutes"}.`,
    duration: preferredDuration || "15 minutes",
    imageHint: "calm",
    localImageSrc: "/images/music/session-calm.png"
  };

  const primaryPreference = audioPreferences.length > 0 ? audioPreferences[0].toLowerCase() : "nature";
  const baseDuration = "15 minutes";

  if (stressLevel === 'Severely Stressed') {
    const duration = preferredDuration || "20 minutes";
    session = {
      title: "Deep Calm Anchor",
      description: `A ${duration} guided session with ${primaryPreference} sounds, designed to ground you and reduce intense stress. Focus on your breath.`,
      duration: duration,
      imageHint: "serene meditation",
      localImageSrc: "/images/music/session-serene-meditation.png"
    };
  } else if (stressLevel === 'Moderately Stressed') {
    const duration = preferredDuration || "15 minutes";
    session = {
      title: "Mindful Release",
      description: `A ${duration} session combining ${primaryPreference} ambiances with gentle melodies to ease tension and promote mindfulness.`,
      duration: duration,
      imageHint: "peaceful landscape",
      localImageSrc: "/images/music/session-peaceful-landscape.png"
    };
  } else if (stressLevel === 'Mildly Stressed') {
    const duration = preferredDuration || "10 minutes";
    session = {
      title: "Gentle Unwind",
      description: `A ${duration} soundscape featuring soothing ${primaryPreference} tones to help you relax and find a moment of peace.`,
      duration: duration,
      imageHint: "soft nature",
      localImageSrc: "/images/music/session-soft-nature.png"
    };
  } else if (stressLevel === 'Healthy') {
    const duration = preferredDuration || "10 minutes";
    session = {
      title: "Focus & Flow Boost",
      description: `An energizing ${duration} ${primaryPreference} audio experience to enhance focus and uplift your mood.`,
      duration: duration,
      imageHint: "abstract light",
      localImageSrc: "/images/music/session-abstract-light.png"
    };
  } else {
     session.duration = preferredDuration || baseDuration;
     session.description = `A balanced mix of calming ${primaryPreference} sounds to help you unwind. Duration: ${session.duration}.`;
     session.imageHint = session.imageHint || "calm abstract";
     session.localImageSrc = session.localImageSrc || "/images/music/session-calm-abstract.png";
  }

  return session;
};

export default function MusicTherapyPage() {
  const router = useRouter();
  const [stressLevel, setStressLevel] = useState<string | null>(null);
  const [audioPreferences, setAudioPreferences] = useState<string[]>([]);
  const [preferredDuration, setPreferredDuration] = useState<string | null>(null);
  const [sessionEnhancement, setSessionEnhancement] = useState<string | null>(null);
  const [recommendedSession, setRecommendedSession] = useState<RecommendedSession | null>(null);

  useEffect(() => {
    const storedStressLevel = localStorage.getItem('userStressLevel');
    const storedAudioPreferences = localStorage.getItem('userAudioPreferences');
    const storedSessionDuration = localStorage.getItem('userSessionDuration');
    const storedSessionEnhancement = localStorage.getItem('userSessionEnhancement');

    if (storedStressLevel) setStressLevel(storedStressLevel);
    if (storedSessionDuration) setPreferredDuration(storedSessionDuration);
    if (storedSessionEnhancement) setSessionEnhancement(storedSessionEnhancement);

    let currentAudioPrefs: string[] = [];
    if (storedAudioPreferences) {
      try {
        currentAudioPrefs = JSON.parse(storedAudioPreferences);
        setAudioPreferences(currentAudioPrefs);
      } catch (e) {
        console.error("Failed to parse stored audio preferences for daily session", e);
      }
    }

    setRecommendedSession(getRecommendedSession(storedStressLevel, currentAudioPrefs, storedSessionDuration));

  }, []);

  const handleStartSession = () => {
    if (!recommendedSession) return;

    const queryParams = new URLSearchParams();
    queryParams.append('title', recommendedSession.title);
    queryParams.append('duration', recommendedSession.duration);
    queryParams.append('imageHint', recommendedSession.imageHint.split(' ')[0]);
    queryParams.append('localImageSrc', recommendedSession.localImageSrc);
    if (sessionEnhancement) {
      queryParams.append('enhancement', sessionEnhancement);
    }

    router.push(`/dashboard/session/active?${queryParams.toString()}`);
  };
  
  return (
    <div className="space-y-10 animate-fade-in">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl font-semibold flex items-center">
          <Music className="mr-3 h-10 w-10 text-primary" />
          Music Therapy
        </h1>
        <p className="text-muted-foreground font-body max-w-2xl">
          Discover AI-curated playlists and sounds designed to enhance your mood, focus, or relaxation.
        </p>
      </header>

      {recommendedSession && (
        <section className="space-y-4">
          <h2 className="font-headline text-2xl flex items-center">
            <Sparkles className="mr-2 h-6 w-6 text-accent" />
            Your Daily Serenity Session
          </h2>
          <Card className="shadow-lg bg-gradient-to-r from-primary/10 to-accent/10">
            <CardHeader>
              <CardTitle className="font-headline text-xl">{recommendedSession.title}</CardTitle>
              <CardDescription className="font-body">{recommendedSession.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground font-body">
                <span>Based on your assessment: <span className="font-semibold text-primary">{stressLevel || "General"}</span></span>
                <span>Approx. Duration: {recommendedSession.duration}</span>
              </div>
               <div className="flex items-center text-sm text-muted-foreground font-body">
                <span>Session Type: <span className="font-semibold text-primary">{sessionEnhancement?.replace('_', ' ') || "Audio Only"}</span></span>
              </div>
              <div className="relative h-48 w-full rounded-lg overflow-hidden shadow-md">
                <Image
                  src={recommendedSession.localImageSrc}
                  alt={recommendedSession.title}
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint={recommendedSession.imageHint} 
                  className="rounded-lg"
                  key={recommendedSession.localImageSrc} 
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                   <PlayCircle className="h-16 w-16 text-white/70 hover:text-white transition-colors" />
                </div>
              </div>
               <Button onClick={handleStartSession} className="w-full mt-2 bg-accent text-accent-foreground hover:bg-accent/90">
                Start Session
              </Button>
            </CardContent>
          </Card>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="font-headline text-2xl flex items-center">
            <Search className="mr-2 h-6 w-6 text-accent" />
            Explore Sound Categories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {['For Sleep', 'For Focus', 'Stress Relief', 'Morning Energy', 'Ambient Worlds', 'Nature Escapes'].map(category => (
            <Card
              key={category}
              className="p-6 border rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer bg-card hover:bg-muted/50"
            >
              <CardTitle className="font-semibold font-body text-lg">{category}</CardTitle>
              <CardDescription className="text-sm text-muted-foreground font-body mt-1">Sounds for {category.toLowerCase()}.</CardDescription>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4">
         <h2 className="font-headline text-2xl flex items-center">
            <Wand2 className="mr-2 h-6 w-6 text-accent" />
            Craft Your Own Soundscape
        </h2>
        <PlaylistGenerator />
      </section>
    </div>
  );
}
