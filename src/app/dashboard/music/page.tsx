import { PlaylistGenerator } from '@/components/playlist-generator';
import { Music } from 'lucide-react';

export default function MusicTherapyPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl font-semibold flex items-center">
          <Music className="mr-3 h-10 w-10 text-primary" />
          Music Therapy
        </h1>
        <p className="text-muted-foreground font-body max-w-2xl">
          Discover AI-curated playlists designed to enhance your mood, focus, or relaxation. 
          Adjust preferences to find the perfect soundscape for your moment.
        </p>
      </header>

      <PlaylistGenerator />
      
      {/* Placeholder for categorized audio and other features */}
      <section className="mt-12 space-y-6">
        <h2 className="font-headline text-2xl">Explore Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {['For Sleep', 'For Focus', 'Stress Relief', 'Morning Energy'].map(category => (
            <div key={category} className="p-6 border rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer bg-card">
              <h3 className="font-semibold font-body text-lg">{category}</h3>
              <p className="text-sm text-muted-foreground font-body">Calming sounds for {category.toLowerCase()}.</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
