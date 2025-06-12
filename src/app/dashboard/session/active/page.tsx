
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Headphones, MonitorPlay, Puzzle, Hourglass, ArrowLeftCircle, Play, Pause, SkipForward, Music2 } from 'lucide-react';
import { useEffect, useState } from 'react';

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

  const [sessionTitle, setSessionTitle] = useState<string | null>(null);
  const [sessionDuration, setSessionDuration] = useState<string | null>(null);
  const [sessionEnhancement, setSessionEnhancement] = useState<string | null>(null); 
  const [sessionImageHint, setSessionImageHint] = useState<string | null>(null); // Expects two words

  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setSessionTitle(searchParams.get('title'));
    setSessionDuration(searchParams.get('duration'));
    setSessionEnhancement(searchParams.get('enhancement')); 
    const imageHintParam = searchParams.get('imageHint');
    if (imageHintParam) {
        // Ensure imageHint is max two words, suitable for data-ai-hint
        setSessionImageHint(imageHintParam.split(' ').slice(0, 2).join(' '));
    }
  }, [searchParams]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && progress < 100) {
      timer = setInterval(() => {
        setProgress((prevProgress) => {
          if (prevProgress >= 100) {
            clearInterval(timer);
            if (currentTrackIndex < MOCK_PLAYLIST.length - 1) {
               setCurrentTrackIndex(prev => prev + 1);
               return 0; 
            } else {
                setIsPlaying(false); 
                return 100;
            }
          }
          return prevProgress + 5; 
        });
      }, 1000); 
    } else if (!isPlaying && progress < 100) {
      clearInterval(timer);
    } else if (progress >= 100) {
        if (currentTrackIndex < MOCK_PLAYLIST.length - 1) {
            // Ready for next track
        } else {
            setIsPlaying(false);
        }
    }
    return () => clearInterval(timer);
  }, [isPlaying, progress, currentTrackIndex]);

  const handlePlayPause = () => {
    if (progress >= 100 && currentTrackIndex === MOCK_PLAYLIST.length -1) { 
        setCurrentTrackIndex(0);
        setProgress(0);
    } else if (progress >= 100) { 
        handleNextTrack(); 
    }
    setIsPlaying(!isPlaying);
  };

  const handleNextTrack = () => {
    setProgress(0);
    setCurrentTrackIndex((prevIndex) => (prevIndex + 1) % MOCK_PLAYLIST.length);
    if (!isPlaying && progress < 100) { // If paused and skipping, start playing new track
        setIsPlaying(true);
    } else if (progress >= 100) { // If current track was finished, ensure it starts playing
        setIsPlaying(true);
    }
  };

  const handleEndSession = () => {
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
  // Use sessionImageHint (already processed to be 1-2 words) for Unsplash URL and data-ai-hint
  const unsplashKeywords = sessionImageHint ? sessionImageHint.replace(/ /g, ',') : 'abstract,calm';
  const bgImageSrc = `https://source.unsplash.com/random/1200x800/?${unsplashKeywords}`;

  return (
    <div className="flex flex-col min-h-screen animate-fade-in">
      {sessionImageHint && (
        <div className="absolute inset-0 z-[-1] overflow-hidden">
          <Image
            src={bgImageSrc}
            alt="Session background"
            layout="fill"
            objectFit="cover"
            data-ai-hint={sessionImageHint} // Use the 1-2 word hint
            className="opacity-30 blur-sm"
            priority
          />
           <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
        </div>
      )}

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
                <Button variant="ghost" size="icon" onClick={handleNextTrack} aria-label="Next Track" disabled={currentTrackIndex === MOCK_PLAYLIST.length -1 && progress >= 100 && !isPlaying}>
                  <SkipForward className="h-7 w-7 text-primary" />
                </Button>
              </div>
               <p className="font-body text-xs text-muted-foreground mt-1">
                Simulating audio playback ({currentTrackIndex + 1} / {MOCK_PLAYLIST.length})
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
