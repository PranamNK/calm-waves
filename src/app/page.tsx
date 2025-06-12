
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/app-logo';
import { Globe, ChevronDown, Zap, Brain, HeartHandshake, ChevronRight, Sun, Moon } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState, useEffect } from 'react';

export default function WelcomePage() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    const initialIsDark = storedTheme === 'dark' || (!storedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);

    setIsDarkMode(initialIsDark);
    if (initialIsDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Listener for theme changes from other components (e.g., sidebar)
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'theme') {
        const newTheme = event.newValue;
        if (newTheme === 'dark') {
          document.documentElement.classList.add('dark');
          setIsDarkMode(true);
        } else {
          document.documentElement.classList.remove('dark');
          setIsDarkMode(false);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);

  }, []);

  const toggleTheme = () => {
    const newIsDarkMode = !isDarkMode;
    setIsDarkMode(newIsDarkMode);
    if (newIsDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    // Dispatch a storage event so other components can sync up
    window.dispatchEvent(new StorageEvent('storage', { key: 'theme', newValue: newIsDarkMode ? 'dark' : 'light' }));
  };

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
    <div className="flex flex-col min-h-screen items-center justify-center p-6 bg-gradient-to-br from-[var(--gradient-start)] via-primary/10 to-[var(--gradient-end)] animate-fade-in">
      <header className="absolute top-6 right-6 flex items-center space-x-2 z-10">
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="text-foreground/70 hover:text-foreground"
        >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
        <Button variant="ghost" size="sm" className="text-foreground/70 hover:text-foreground">
          <Globe className="mr-2 h-4 w-4" />
          English
          <ChevronDown className="ml-1 h-4 w-4" />
        </Button>
      </header>

      <main className="flex flex-col items-center text-center space-y-8 max-w-3xl">
        <AppLogo className="mb-2" iconClassName="h-16 w-16" textClassName="text-5xl" />

        <div className="flex items-center justify-center space-x-3">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-foreground/90">
            Welcome to CalmWaves
          </h1>
          <Brain className="h-10 w-10 text-primary animate-float" />
        </div>
        <p className="font-body text-lg md:text-xl text-foreground/70 max-w-xl">
          Your personal guide to relaxation, focus, and emotional support. Discover a calmer, more centered you.
        </p>

        <div className="relative w-full max-w-md h-56 rounded-lg overflow-hidden shadow-xl my-4">
          <Image
            src="https://placehold.co/600x350.png"
            alt="Calming abstract imagery"
            layout="fill"
            objectFit="cover"
            data-ai-hint="serene mind"
            className="transform hover:scale-105 transition-transform duration-500 ease-in-out"
            priority
          />
           <div className="absolute inset-0 bg-black/10 dark:bg-black/20"></div>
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

        <footer className="w-full text-center mt-8 text-sm text-foreground/50 pr-6">
          © {new Date().getFullYear()} CalmWaves. All rights reserved.
        </footer>
      </main>
    </div>
  );
}
