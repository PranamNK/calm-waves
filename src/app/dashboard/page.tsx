
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Music, Smile, BarChart2, Eye, Zap, Edit3, Users, Brain } from 'lucide-react';
import Image from 'next/image';

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl font-semibold">Welcome, let’s calm your day</h1>
        <p className="text-muted-foreground font-body">Here's your personalized space for tranquility and focus.</p>
      </header>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-headline">Mood Check-in</CardTitle>
            <Smile className="h-6 w-6 text-accent" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground font-body mb-4">How are you feeling today?</p>
            <div className="flex space-x-2">
              {['😊', '😌', '😐', '😟', '😥'].map((emoji) => (
                <Button key={emoji} variant="outline" size="icon" className="text-2xl hover:bg-accent/20">
                  {emoji}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-headline">Quick Mindfulness</CardTitle>
            <Zap className="h-6 w-6 text-accent" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground font-body mb-3">Take a moment to recenter.</p>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">1-Minute Breathing Exercise</Button>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-shadow md:col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-headline">Daily Calm Streak</CardTitle>
            <Users className="h-6 w-6 text-accent" />
          </CardHeader>
          <CardContent>
             <p className="text-4xl font-bold text-primary">0 <span className="text-lg font-body text-muted-foreground">days</span></p>
             <p className="text-xs text-muted-foreground font-body mt-1">Start building your streak today!</p>
          </CardContent>
        </Card>
      </section>

      <Tabs defaultValue="music" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
          <TabsTrigger value="music" className="font-body py-2"><Music className="mr-2 h-4 w-4" />Music Therapy</TabsTrigger>
          <TabsTrigger value="mood" className="font-body py-2"><Smile className="mr-2 h-4 w-4" />Mood Tools</TabsTrigger>
          <TabsTrigger value="journey" className="font-body py-2"><BarChart2 className="mr-2 h-4 w-4" />My Mood Journey</TabsTrigger>
          <TabsTrigger value="visuals" className="font-body py-2"><Eye className="mr-2 h-4 w-4" />Visual Calm</TabsTrigger>
        </TabsList>

        <TabsContent value="music">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="font-headline">Discover Your Soundscape</CardTitle>
              <CardDescription className="font-body">AI-curated playlists and calming audio experiences tailored for you.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4 p-4 rounded-lg border hover:shadow-sm transition-shadow">
                <Image src="https://source.unsplash.com/featured/80x80/?abstract,music" alt="Playlist art" width={80} height={80} className="rounded-md" data-ai-hint="abstract music" />
                <div>
                  <h3 className="font-semibold font-body">Focus Flow</h3>
                  <p className="text-sm text-muted-foreground font-body">Ambient soundscapes for deep concentration.</p>
                </div>
              </div>
              <Button asChild className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/dashboard/music">Explore Music Therapy</Link>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mood">
           <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="font-headline">Engage & Reflect</CardTitle>
              <CardDescription className="font-body">Tools to understand and nurture your emotional well-being.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4 p-4 rounded-lg border hover:shadow-sm transition-shadow">
                 <Edit3 className="h-10 w-10 text-primary" />
                <div>
                  <h3 className="font-semibold font-body">Daily Journaling</h3>
                  <p className="text-sm text-muted-foreground font-body">Reflect on your day with guided prompts.</p>
                </div>
              </div>
              <Button asChild className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/dashboard/mood">Access Mood Tools</Link>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="journey">
           <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="font-headline">Track Your Progress</CardTitle>
              <CardDescription className="font-body">Visualize your mood patterns and celebrate your journey to wellness.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-40 bg-muted rounded-lg flex items-center justify-center relative">
                 <Image src="https://source.unsplash.com/featured/300x150/?mood,graph" alt="Mood graph placeholder" layout="fill" objectFit="contain" className="rounded-md" data-ai-hint="mood graph"/>
              </div>
              <Button asChild className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/dashboard/journey">View My Mood Journey</Link>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="visuals">
           <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="font-headline">Immerse in Calm</CardTitle>
              <CardDescription className="font-body">Explore a curated collection of soothing visuals and ASMR content.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <Image src="https://source.unsplash.com/featured/150x150/?kinetic,sand" alt="Visual 1" width={150} height={150} className="rounded-lg object-cover aspect-square" data-ai-hint="kinetic sand" />
                <Image src="https://source.unsplash.com/featured/150x150/?mandala,animation" alt="Visual 2" width={150} height={150} className="rounded-lg object-cover aspect-square" data-ai-hint="mandala animation" />
                <Image src="https://source.unsplash.com/featured/150x150/?nature,scene" alt="Visual 3" width={150} height={150} className="rounded-lg object-cover aspect-square" data-ai-hint="nature scene" />
              </div>
               <Button asChild className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/dashboard/visuals">Explore Visual Calm</Link>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
