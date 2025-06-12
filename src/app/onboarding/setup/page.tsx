
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, CheckCircle, Settings2 } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const stressLevelEmojis: Record<string, string> = {
  'Healthy': '🟢',
  'Mildly Stressed': '🟡',
  'Moderately Stressed': '🟠',
  'Severely Stressed': '🔴',
  'Not Assessed': '❔', // Fallback emoji
};

export default function SetupPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [stressLevel, setStressLevel] = useState<string | null>(null);

  useEffect(() => {
    const level = searchParams.get('stressLevel');
    if (level) {
      setStressLevel(level);
      localStorage.setItem('userStressLevel', level); // Save to localStorage
    } else {
      // Fallback if not passed, though it should be
      const storedLevel = localStorage.getItem('userStressLevel');
      if (storedLevel) setStressLevel(storedLevel);
      else setStressLevel('Not Assessed');
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // Simulate setup time

    return () => clearTimeout(timer);
  }, [searchParams]);

  const handleGoToDashboard = () => {
    router.push('/dashboard');
  };

  const currentEmoji = stressLevel ? stressLevelEmojis[stressLevel] || '❔' : '❔';

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-gradient-to-br from-background via-primary/10 to-accent/10 animate-fade-in">
      <Card className="w-full max-w-md shadow-2xl bg-card/90 backdrop-blur-sm text-center">
        <CardHeader>
           {isLoading ? (
            <Settings2 className="mx-auto h-12 w-12 text-primary mb-3 animate-spin" />
          ) : (
            <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-3" />
          )}
          <CardTitle className="font-headline text-3xl">
            {isLoading ? 'Personalizing Your Experience' : 'Setup Complete!'}
          </CardTitle>
          <CardDescription className="font-body">
            {isLoading 
              ? "We're tailoring CalmWaves just for you based on your assessment and preferences. This won't take long..." 
              : "Your personalized CalmWaves experience is ready. Let's begin your journey to calm."}
          </CardDescription>
        </CardHeader>
        <CardContent className="py-6 space-y-4">
          {isLoading && (
            <div className="flex justify-center items-center space-x-2">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="font-body text-muted-foreground">Curating content...</p>
            </div>
          )}
          {!isLoading && stressLevel && (
            <div className="p-4 border rounded-lg bg-background/50 shadow-sm">
              <p className="font-body text-muted-foreground text-lg">
                Your assessed stress level:
              </p>
              <p className="font-headline text-2xl font-semibold text-primary mt-1">
                <span className="mr-2">{currentEmoji}</span>{stressLevel}
              </p>
              <p className="font-body text-sm text-muted-foreground mt-2">
                We've adjusted your CalmWaves experience accordingly.
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-center pt-6">
          <Button 
            onClick={handleGoToDashboard} 
            className="w-full max-w-xs bg-accent text-accent-foreground hover:bg-accent/90 font-body text-lg py-3"
            disabled={isLoading}
          >
            {isLoading ? 'Please Wait...' : 'Go to Dashboard'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
    
