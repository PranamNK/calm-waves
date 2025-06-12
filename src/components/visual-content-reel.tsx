
"use client";

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, PlayCircle, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VisualItem {
  id: string;
  type: 'image' | 'video_placeholder'; // Actual video would require a video player
  src: string; // This will be the Unsplash URL
  alt: string;
  audioSrc?: string; // Optional audio for the visual
  title: string;
  description: string;
  aiHint: string; // Max two words
}

const visualContentItems: VisualItem[] = [
  { id: '1', type: 'image', src: 'https://source.unsplash.com/random/600x800/?flowing,ink', alt: 'Flowing Ink', title: 'Ephemeral Flow', description: 'Watch vibrant inks dance and mingle.', aiHint: 'flowing ink' },
  { id: '2', type: 'image', src: 'https://source.unsplash.com/random/600x800/?kinetic,sand', alt: 'Kinetic Sand', title: 'Sands of Time', description: 'Satisfying patterns in kinetic sand.', aiHint: 'kinetic sand' },
  { id: '3', type: 'image', src: 'https://source.unsplash.com/random/600x800/?forest,nature', alt: 'Nature Scene', title: 'Forest Whisper', description: 'A gentle breeze through sunlit leaves.', audioSrc: '/audio/nature.mp3', aiHint: 'forest nature' },
  { id: '4', type: 'image', src: 'https://source.unsplash.com/random/600x800/?mandala,animation', alt: 'Mandala Animation', title: 'Cosmic Bloom', description: 'Hypnotic unfolding of a sacred geometry.', aiHint: 'mandala animation' },
  { id: '5', type: 'image', src: 'https://source.unsplash.com/random/600x800/?ASMR,tapping', alt: 'ASMR Tapping', title: 'Gentle Rhythms', description: 'Soothing taps on various surfaces.', audioSrc: '/audio/asmr_tapping.mp3', aiHint: 'ASMR tapping' },
];

export function VisualContentReel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  const currentItem = visualContentItems[currentIndex];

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
    if (audioElement) {
      audioElement.pause();
      audioElement.currentTime = 0;
    }

    if (currentItem.audioSrc) {
      const newAudio = new Audio(currentItem.audioSrc); // In a real app, these would be proper URLs
      newAudio.loop = true;
      setAudioElement(newAudio);
      if (isPlayingAudio) {
        newAudio.play().catch(e => console.error("Error playing audio:", e));
      }
    } else {
      setAudioElement(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, currentItem.audioSrc]); // isPlayingAudio removed to prevent loop on toggle

  const toggleAudio = () => {
    if (audioElement) {
      if (isPlayingAudio) {
        audioElement.pause();
      } else {
        audioElement.play().catch(e => console.error("Error playing audio:", e));
      }
      setIsPlayingAudio(!isPlayingAudio);
    }
  };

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
      if (audioElement) {
        audioElement.pause();
      }
    };
  }, [goToPrevious, goToNext, audioElement]);


  return (
    <Card className="w-full max-w-md mx-auto shadow-xl overflow-hidden">
      <CardContent className="p-0 relative aspect-[3/4]"> {/* Common aspect ratio for reels */}
        {currentItem.type === 'image' && (
          <Image
            key={currentItem.id} 
            src={currentItem.src} // Directly use the pre-formatted Unsplash URL
            alt={currentItem.alt}
            layout="fill"
            objectFit="cover"
            className="transition-opacity duration-500 ease-in-out"
            priority={currentIndex === 0} 
            data-ai-hint={currentItem.aiHint} // Use the cleaned aiHint
          />
        )}
        {currentItem.type === 'video_placeholder' && (
          <div className="w-full h-full bg-muted flex flex-col items-center justify-center">
            <PlayCircle className="w-16 h-16 text-muted-foreground mb-2" />
            <p className="text-muted-foreground font-body">Video content placeholder</p>
            <Image 
              key={currentItem.id + '-ph'}
              src={currentItem.src} // Directly use the pre-formatted Unsplash URL
              alt={currentItem.alt} 
              layout="fill" 
              objectFit="cover" 
              className="opacity-30" 
              data-ai-hint={currentItem.aiHint} // Use the cleaned aiHint
            />
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="font-headline text-2xl mb-1">{currentItem.title}</h3>
          <p className="font-body text-sm opacity-90 line-clamp-2">{currentItem.description}</p>
        </div>

        {currentItem.audioSrc && (
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleAudio}
            className="absolute top-4 right-4 text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm"
            aria-label={isPlayingAudio ? "Mute audio" : "Play audio"}
          >
            {isPlayingAudio ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </Button>
        )}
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
