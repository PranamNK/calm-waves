
import { VisualContentReel } from '@/components/visual-content-reel';
import { Eye, Sparkles } from 'lucide-react';

export default function VisualCalmPage() {
  return (
    <div className="space-y-8 flex flex-col items-center animate-fade-in">
      <header className="text-center space-y-2 max-w-2xl">
        <h1 className="font-headline text-4xl font-semibold flex items-center justify-center">
          <Eye className="mr-3 h-10 w-10 text-primary" />
          Visual Calm
        </h1>
        <p className="text-muted-foreground font-body">
          Immerse yourself in a curated collection of soothing visuals and ASMR content designed to relax your mind and delight your senses. 
          Swipe or use arrow keys to navigate.
        </p>
      </header>

      <VisualContentReel />

      <section className="mt-8 text-center max-w-xl">
        <h2 className="font-headline text-2xl mb-3 flex items-center justify-center">
          <Sparkles className="mr-2 h-6 w-6 text-accent"/>
          Experience the Serenity
        </h2>
        <p className="font-body text-muted-foreground">
          Each visual is carefully selected to promote a sense of peace and tranquility. 
          Some clips may include synchronized audio for a deeper immersive experience.
        </p>
      </section>
    </div>
  );
}
