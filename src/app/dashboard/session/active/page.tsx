
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Headphones, MonitorPlay, Puzzle, Hourglass, ArrowLeftCircle, Play, Pause, SkipForward, Music2 } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const MOCK_PLAYLIST = [
  "Gentle Waves of Calm",
  "Forest Rain Ambience",
  "Meditative Flow State",
  "Starlight Serenity",
  "Quiet Mind Journey"
];

export default function ActiveSessionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const audioRef = useRef<HTMLAudioElement>(null);

  const [sessionTitle, setSessionTitle] = useState<string | null>(null);
  const [sessionDuration, setSessionDuration] = useState<string | null>(null);
  const [sessionEnhancement, setSessionEnhancement] = useState<string | null>(null);
  const [backgroundImageSrc, setBackgroundImageSrc] = useState<string>('');
  const [dataAiHint, setDataAiHint] = useState<string>('abstract');

  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setSessionTitle(searchParams.get('title'));
    setSessionDuration(searchParams.get('duration'));
    setSessionEnhancement(searchParams.get('enhancement'));
    const imageSeedParam = searchParams.get('imageSeed') || 'calm';
    setDataAiHint(imageSeedParam);

    const bgWidth = 1920;
    const bgHeight = 1080;
    setBackgroundImageSrc(`https://picsum.photos/seed/${imageSeedParam}/${bgWidth}/${bgHeight}`);
  }, [searchParams]);

  // Effect for controlling audio playback
  useEffect(() => {
    const audioElement = audioRef.current;
    if (audioElement) {
      if (isPlaying) {
        audioElement.play().catch(error => {
          console.error("Audio play failed (user interaction might be needed first):", error);
          // If autoplay fails, we might want to set isPlaying to false
          // depending on desired UX, but for now, we log it.
        });
      } else {
        audioElement.pause();
      }
    }
  }, [isPlaying]);

  // Effect for restarting audio when track changes (even if it's the same audio file looping)
  useEffect(() => {
    const audioElement = audioRef.current;
    if (audioElement && isPlaying) {
      audioElement.currentTime = 0;
      audioElement.play().catch(error => console.error("Audio restart/play failed:", error));
    }
  }, [currentTrackIndex, isPlaying]);


  // Effect for progress simulation and playlist logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && progress < 100) {
      timer = setInterval(() => {
        setProgress((prevProgress) => {
          const newProgress = prevProgress + 5; // Simulate progress
          if (newProgress >= 100) {
            clearInterval(timer);
            return 100;
          }
          return newProgress;
        });
      }, 1000); // Update progress every second
    } else if (progress >= 100 && isPlaying) { // Current track finished
      clearInterval(timer);
      if (currentTrackIndex < MOCK_PLAYLIST.length - 1) {
        setCurrentTrackIndex(prev => prev + 1);
        setProgress(0); // Reset progress for new track
      } else { // Playlist ended
        setIsPlaying(false); // Stop music
      }
    } else { // Not playing or already at 100% but paused
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isPlaying, progress, currentTrackIndex]);

  const handlePlayPause = () => {
    const playlistEnded = progress >= 100 && currentTrackIndex === MOCK_PLAYLIST.length - 1;
    const trackEndedButPaused = progress >= 100 && currentTrackIndex < MOCK_PLAYLIST.length - 1 && !isPlaying;

    if (playlistEnded) {
      // If playlist ended, clicking play starts it over
      setCurrentTrackIndex(0);
      setProgress(0);
      setIsPlaying(true);
    } else if (trackEndedButPaused) {
      // If track ended and was paused, clicking play moves to next and plays
      setCurrentTrackIndex(prev => prev + 1);
      setProgress(0);
      setIsPlaying(true);
    } else {
      // Otherwise, just toggle play/pause
      setIsPlaying(!isPlaying);
    }
  };

  const handleNextTrack = () => {
    setProgress(0); // Reset progress for the new track
    setCurrentTrackIndex((prevIndex) => {
      const newIndex = prevIndex + 1;
      if (newIndex >= MOCK_PLAYLIST.length) {
        return 0; // Loop back to the beginning
      }
      return newIndex;
    });
    setIsPlaying(true); // Ensure music plays on next track
  };

  const handleEndSession = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    router.push('/dashboard/music');
  };

  if (!sessionTitle) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6">
        <Hourglass className="h-16 w-16 text-primary animate-spin mb-4" />
        <p className="font-body text-muted-foreground">Loading session...</p>
      </div>
    );
  }

  const currentTrackName = MOCK_PLAYLIST[currentTrackIndex];

  return (
    <div className="flex flex-col min-h-screen animate-fade-in">
      {backgroundImageSrc && (
        <div className="absolute inset-0 z-[-1] overflow-hidden">
          <Image
            src={backgroundImageSrc}
            alt="Session background"
            layout="fill"
            objectFit="cover"
            data-ai-hint={dataAiHint}
            className="opacity-30 blur-sm"
            priority
            key={backgroundImageSrc}
          />
          <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
        </div>
      )}

      {/* Audio element - hidden but controlled by JS */}
      <audio ref={audioRef} src="/audio/calm-music-loop.mp3" loop preload="auto" />

      <div className="flex-grow flex flex-col items-center justify-center p-4 md:p-8 relative z-10">
        <Card className="w-full max-w-2xl shadow-2xl bg-card/90 backdrop-blur-md">
          <CardHeader className="text-center">
            <Headphones className="mx-auto h-12 w-12 text-primary mb-2" />
            <CardTitle className="font-headline text-3xl md:text-4xl">{sessionTitle}</CardTitle>
            <CardDescription className="font-body text-md text-muted-foreground">
              Duration: {sessionDuration || 'Not set'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 text-center">
            <div className="p-6 bg-muted/50 rounded-lg border shadow-inner space-y-4">
              <div className="flex items-center justify-center space-x-2 text-accent">
                <Music2 className="h-5 w-5" />
                <p className="font-body text-lg font-semibold truncate" title={currentTrackName}>{currentTrackName}</p>
              </div>
              <Progress value={progress} className="w-full h-2" />
              <div className="flex justify-center items-center space-x-4">
                <Button variant="ghost" size="icon" onClick={handlePlayPause} aria-label={isPlaying ? "Pause" : "Play"}>
                  {isPlaying ? <Pause className="h-8 w-8 text-primary" /> : <Play className="h-8 w-8 text-primary" />}
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={handleNextTrack} 
                  aria-label="Next Track"
                  disabled={MOCK_PLAYLIST.length <= 1} // Disable if only one track
                >
                  <SkipForward className="h-7 w-7 text-primary" />
                </Button>
              </div>
              <p className="font-body text-xs text-muted-foreground mt-1">
                {isPlaying ? "Playing" : "Paused"} ({currentTrackIndex + 1} / {MOCK_PLAYLIST.length})
              </p>
            </div>

            {sessionEnhancement === 'visuals' && (
              <div className="p-6 bg-muted/50 rounded-lg border shadow-inner">
                <MonitorPlay className="mx-auto h-10 w-10 text-accent mb-2" />
                <p className="font-body text-muted-foreground">Engaging visuals would appear here.</p>
                <p className="font-body text-xs text-muted-foreground mt-1">(Visuals enhanced session)</p>
              </div>
            )}

            {sessionEnhancement === 'games' && (
              <div className="p-6 bg-muted/50 rounded-lg border shadow-inner">
                <Puzzle className="mx-auto h-10 w-10 text-accent mb-2" />
                <p className="font-body text-muted-foreground">A focus-enhancing game would be here.</p>
                <p className="font-body text-xs text-muted-foreground mt-1">(Focus game enhanced session)</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <footer className="sticky bottom-0 p-4 bg-background/80 backdrop-blur-sm border-t border-border text-center z-20">
        <Button
          onClick={handleEndSession}
          variant="outline"
          size="lg"
          className="font-body text-lg shadow-md"
        >
          <ArrowLeftCircle className="mr-2 h-5 w-5" />
          End Session &amp; Return
        </Button>
      </footer>
    </div>
  );
}
