
"use client";

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VisualItem {
  id: string;
  type: 'image'; // Simplified type
  picsumSeed: string;
  alt: string;
  title: string;
  description: string;
  aiHint: string;
}

const visualContentItems: VisualItem[] = [
  { id: '1', type: 'image', picsumSeed: 'ink', alt: 'Flowing Ink', title: 'Ephemeral Flow', description: 'Watch vibrant inks dance and mingle.', aiHint: 'flowing ink' },
  { id: '2', type: 'image', picsumSeed: 'sand', alt: 'Kinetic Sand', title: 'Sands of Time', description: 'Satisfying patterns in kinetic sand.', aiHint: 'kinetic sand' },
  { id: '3', type: 'image', picsumSeed: 'forest', alt: 'Nature Scene', title: 'Forest Whisper', description: 'A gentle breeze through sunlit leaves.', aiHint: 'forest nature' },
  { id: '4', type: 'image', picsumSeed: 'mandala', alt: 'Mandala Animation', title: 'Cosmic Bloom', description: 'Hypnotic unfolding of a sacred geometry.', aiHint: 'mandala animation' },
  { id: '5', type: 'image', picsumSeed: 'tapping', alt: 'ASMR Visual', title: 'Gentle Rhythms', description: 'Soothing visuals inspired by ASMR themes.', aiHint: 'asmr tapping' },
];


export function VisualContentReel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentItem = visualContentItems[currentIndex];
  // Dimensions for picsum.photos service
  const imageServiceWidth = 600;
  const imageServiceHeight = 800;

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? visualContentItems.length - 1 : prevIndex - 1
    );
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === visualContentItems.length - 1 ? 0 : prevIndex + 1
    );
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        goToPrevious();
      } else if (event.key === 'ArrowRight') {
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToPrevious, goToNext]);


  return (
    <Card className="w-full max-w-md mx-auto shadow-xl overflow-hidden">
      <CardContent className="p-0 relative aspect-[3/4]">
        {currentItem.type === 'image' && (
          <Image
            key={currentItem.id}
            src={`https://picsum.photos/seed/${currentItem.picsumSeed}/${imageServiceWidth}/${imageServiceHeight}`}
            alt={currentItem.alt}
            layout="fill"
            objectFit="cover"
            className="transition-opacity duration-500 ease-in-out"
            priority={currentIndex === 0}
            data-ai-hint={currentItem.aiHint}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="font-headline text-2xl mb-1">{currentItem.title}</h3>
          <p className="font-body text-sm opacity-90 line-clamp-2">{currentItem.description}</p>
        </div>

      </CardContent>
      <div className="flex justify-between items-center p-3 bg-background border-t">
        <Button variant="outline" size="icon" onClick={goToPrevious} aria-label="Previous visual">
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div className="flex space-x-1.5">
            {visualContentItems.map((_, index) => (
                <button
                    key={_.id}
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to visual ${index + 1}`}
                    className={cn(
                        "h-2 w-2 rounded-full transition-all duration-300",
                        currentIndex === index ? "bg-primary w-4" : "bg-muted hover:bg-muted-foreground/50"
                    )}
                />
            ))}
        </div>
        <Button variant="outline" size="icon" onClick={goToNext} aria-label="Next visual">
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </Card>
  );
}
