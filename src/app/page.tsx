
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/app-logo';
import { Globe, ChevronDown, Zap, Brain, HeartHandshake, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function WelcomePage() {
  const benefits = [
    {
      icon: <Zap className="h-6 w-6 text-accent" />,
      title: 'Relaxation',
      description: 'Unwind with soothing soundscapes and guided meditations.',
    },
    {
      icon: <Brain className="h-6 w-6 text-accent" />,
      title: 'Focus',
      description: 'Enhance concentration with curated music and activities.',
    },
    {
      icon: <HeartHandshake className="h-6 w-6 text-accent" />,
      title: 'Emotional Support',
      description: 'Track your mood, reflect with journaling, and find resources.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-6 bg-gradient-to-br from-background via-primary/10 to-accent/10 animate-fade-in">
      <header className="absolute top-6 right-6">
        <Button variant="ghost" size="sm" className="text-foreground/70 hover:text-foreground">
          <Globe className="mr-2 h-4 w-4" />
          English
          <ChevronDown className="ml-1 h-4 w-4" />
        </Button>
      </header>

      <main className="flex flex-col items-center text-center space-y-8 max-w-3xl">
        <AppLogo className="mb-2" iconClassName="h-16 w-16" textClassName="text-5xl" />
        
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-foreground/90">
          Welcome to CalmWaves
        </h1>
        <p className="font-body text-lg md:text-xl text-foreground/70 max-w-xl">
          Your personal guide to relaxation, focus, and emotional support. Discover a calmer, more centered you.
        </p>

        <div className="relative w-full max-w-md h-56 rounded-lg overflow-hidden shadow-xl my-4">
          <Image
            src="https://source.unsplash.com/random/600x350/?abstract,waves,calm"
            alt="Calming abstract waves"
            layout="fill"
            objectFit="cover"
            data-ai-hint="abstract waves calm"
            className="transform hover:scale-105 transition-transform duration-500 ease-in-out"
            priority
          />
           <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 w-full">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="items-center pb-3">
                {benefit.icon}
                <CardTitle className="font-headline text-xl mt-2">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-body text-sm text-muted-foreground text-center">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="pt-6">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-md hover:shadow-lg transition-shadow duration-300 px-8 py-6 text-lg">
            <Link href="/login">
              Continue <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
        
        <footer className="w-full text-right mt-8 text-sm text-foreground/50 pr-6">
          © {new Date().getFullYear()} CalmWaves. All rights reserved.
        </footer>
      </main>
    </div>
  );
}
