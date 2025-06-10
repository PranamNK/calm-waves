import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/app-logo';
import { Globe, ChevronDown } from 'lucide-react';
import Image from 'next/image';

export default function WelcomePage() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-6 bg-gradient-to-br from-background to-primary/10 animate-fade-in">
      <header className="absolute top-6 right-6">
        <Button variant="ghost" size="sm" className="text-foreground/70 hover:text-foreground">
          <Globe className="mr-2 h-4 w-4" />
          English
          <ChevronDown className="ml-1 h-4 w-4" />
        </Button>
      </header>

      <main className="flex flex-col items-center text-center space-y-8 max-w-2xl">
        <AppLogo className="mb-4 animate-gentle-bob" iconClassName="h-16 w-16" textClassName="text-5xl" />
        
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-foreground/90">
          SereneScape
        </h1>
        <p className="font-body text-xl md:text-2xl text-foreground/70 max-w-md">
          Heal Your Mind Through Music & Calm Engagement
        </p>

        <div className="relative w-full max-w-md h-64 rounded-lg overflow-hidden shadow-xl">
          <Image
            src="https://placehold.co/600x400.png"
            alt="Calming scenery"
            layout="fill"
            objectFit="cover"
            data-ai-hint="calm nature"
            className="transform hover:scale-105 transition-transform duration-500 ease-in-out"
          />
           <div className="absolute inset-0 bg-black/20"></div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-6">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-md hover:shadow-lg transition-shadow duration-300">
            <Link href="/dashboard">Get Started</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-primary/50 text-primary hover:bg-primary/10 hover:border-primary shadow-md hover:shadow-lg transition-shadow duration-300">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </main>

      <footer className="absolute bottom-6 text-center text-sm text-foreground/50">
        © {new Date().getFullYear()} SereneScape. All rights reserved.
      </footer>
    </div>
  );
}
