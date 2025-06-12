
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Headphones, MonitorPlay, Puzzle, Hourglass, ArrowLeftCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ActiveSessionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [sessionTitle, setSessionTitle] = useState<string | null>(null);
  const [sessionDuration, setSessionDuration] = useState<string | null>(null);
  const [includeVisuals, setIncludeVisuals] = useState<boolean>(false);
  const [includeGames, setIncludeGames] = useState<boolean>(false);
  const [sessionImageHint, setSessionImageHint] = useState<string | null>(null);

  useEffect(() => {
    setSessionTitle(searchParams.get('title'));
    setSessionDuration(searchParams.get('duration'));
    setIncludeVisuals(searchParams.get('visuals') === 'true');
    setIncludeGames(searchParams.get('games') === 'true');
    setSessionImageHint(searchParams.get('imageHint'));
  }, [searchParams]);

  const handleEndSession = () => {
    router.push('/dashboard/music');
  };

  if (!sessionTitle) {
    // Basic loading state or redirect if params are missing
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6">
        <Hourglass className="h-16 w-16 text-primary animate-spin mb-4" />
        <p className="font-body text-muted-foreground">Loading session...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen animate-fade-in">
      {/* Background Image Container */}
      {sessionImageHint && (
        <div className="absolute inset-0 z-[-1] overflow-hidden">
          <Image
            src={`https://placehold.co/1200x800.png`} // Placeholder, use a dynamic source if available
            alt="Session background"
            layout="fill"
            objectFit="cover"
            data-ai-hint={sessionImageHint || "abstract calm"}
            className="opacity-30 blur-sm"
          />
           <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
        </div>
      )}

      {/* Main Content Area */}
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
            {/* Placeholder for Music Player */}
            <div className="p-6 bg-muted/50 rounded-lg border shadow-inner">
              <Headphones className="mx-auto h-10 w-10 text-accent mb-2" />
              <p className="font-body text-muted-foreground">Music player would be here.</p>
              <p className="font-body text-xs text-muted-foreground mt-1">(Simulating audio playback)</p>
            </div>

            {/* Conditional Placeholder for Visuals */}
            {includeVisuals && (
              <div className="p-6 bg-muted/50 rounded-lg border shadow-inner">
                <MonitorPlay className="mx-auto h-10 w-10 text-accent mb-2" />
                <p className="font-body text-muted-foreground">Engaging visuals would appear here.</p>
                <p className="font-body text-xs text-muted-foreground mt-1">(Based on your preference for visuals)</p>
              </div>
            )}

            {/* Conditional Placeholder for Games */}
            {includeGames && (
              <div className="p-6 bg-muted/50 rounded-lg border shadow-inner">
                <Puzzle className="mx-auto h-10 w-10 text-accent mb-2" />
                <p className="font-body text-muted-foreground">A focus-enhancing game would be here.</p>
                <p className="font-body text-xs text-muted-foreground mt-1">(Based on your preference for games)</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* Footer / Controls */}
      <footer className="sticky bottom-0 p-4 bg-background/80 backdrop-blur-sm border-t border-border text-center z-20">
        <Button
          onClick={handleEndSession}
          variant="outline"
          size="lg"
          className="font-body text-lg shadow-md"
        >
          <ArrowLeftCircle className="mr-2 h-5 w-5" />
          End Session & Return
        </Button>
      </footer>
    </div>
  );
}
