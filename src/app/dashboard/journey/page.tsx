
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChartBig, CalendarCheck2, BookOpenText } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Mock data for demonstration
const moodData = [
  { date: 'Mon', mood: 4 }, // 1: Sad, 2: Worried, 3: Neutral, 4: Calm, 5: Happy
  { date: 'Tue', mood: 5 },
  { date: 'Wed', mood: 3 },
  { date: 'Thu', mood: 4 },
  { date: 'Fri', mood: 5 },
  { date: 'Sat', mood: 2 },
  { date: 'Sun', mood: 4 },
];

const journalEntries = [
  { date: 'Yesterday', title: 'Grateful Moment', snippet: 'Felt really good after my morning walk. The sun was shining...', moodEmoji: '😊' },
  { date: '3 Days Ago', title: 'A Bit Stressed', snippet: 'Work was overwhelming today, but I managed to do a breathing exercise.', moodEmoji: '😟' },
];

export default function MoodJourneyPage() {
  return (
    <div className="space-y-10 animate-fade-in">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl font-semibold flex items-center">
          <BarChartBig className="mr-3 h-10 w-10 text-primary" />
          My Mood Journey
        </h1>
        <p className="text-muted-foreground font-body max-w-2xl">
          Reflect on your mood patterns over time, connect with your journal entries, and discover personalized insights.
        </p>
      </header>

      <Tabs defaultValue="week" className="space-y-4">
        <div className="flex justify-between items-center">
            <TabsList>
                <TabsTrigger value="week" className="font-body">Week</TabsTrigger>
                <TabsTrigger value="month" className="font-body">Month</TabsTrigger>
                <TabsTrigger value="all" className="font-body">All Time</TabsTrigger>
            </TabsList>
            <Button variant="outline" className="font-body">
                <CalendarCheck2 className="mr-2 h-4 w-4"/>
                Export Report
            </Button>
        </div>

        <TabsContent value="week">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Weekly Mood Overview</CardTitle>
              <CardDescription className="font-body">Your mood fluctuations over the past 7 days.</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Placeholder for actual chart */}
              <div className="h-72 w-full bg-muted/50 rounded-lg flex items-center justify-center border p-4">
                <Image src="https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.1zoom.me%2Fen%2Fwallpaper%2F580817%2Fz6546.4%2F600x300&psig=AOvVaw09Nix-Hshig0Sy51HUN_ce&ust=1749812341972000&source=images&cd=vfe&opi=89978449&ved=0CBQQjRxqFwoTCIDSkord640DFQAAAAAdAAAAABAE" alt="Mood chart placeholder" width={600} height={300} data-ai-hint="line chart" className="object-contain rounded-md"/>
              </div>
               <p className="text-xs text-muted-foreground font-body mt-2 text-center">This is a placeholder for your mood chart. Actual data visualization will appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="month">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Monthly Mood Overview</CardTitle>
              <CardDescription className="font-body">Your mood fluctuations over the past 30 days.</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="h-72 w-full bg-muted/50 rounded-lg flex items-center justify-center border p-4">
                <Image src="https://placehold.co/600x300.png" alt="Mood chart placeholder" width={600} height={300} data-ai-hint="bar chart" className="object-contain rounded-md"/>
              </div>
              <p className="text-xs text-muted-foreground font-body mt-2 text-center">Monthly data visualization will appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>
         <TabsContent value="all">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl">All Time Mood Overview</CardTitle>
              <CardDescription className="font-body">Your overall mood journey.</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="h-72 w-full bg-muted/50 rounded-lg flex items-center justify-center border p-4">
                <Image src="https://placehold.co/600x300.png" alt="Mood chart placeholder" width={600} height={300} data-ai-hint="dashboard graph" className="object-contain rounded-md"/>
              </div>
              <p className="text-xs text-muted-foreground font-body mt-2 text-center">Overall mood data visualization will appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <section>
        <h2 className="font-headline text-2xl mb-4 flex items-center">
          <BookOpenText className="mr-2 h-6 w-6 text-accent" />
          Synced Journal Notes
        </h2>
        <div className="space-y-4">
          {journalEntries.map((entry, index) => (
            <Card key={index} className="shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="font-headline text-lg">{entry.title}</CardTitle>
                    <CardDescription className="font-body text-xs">{entry.date}</CardDescription>
                  </div>
                  <span className="text-2xl">{entry.moodEmoji}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="font-body text-sm text-muted-foreground italic">"{entry.snippet}"</p>
              </CardContent>
            </Card>
          ))}
          {journalEntries.length === 0 && (
            <p className="text-muted-foreground font-body">No journal entries found for this period. Start journaling to see your reflections here!</p>
          )}
        </div>
      </section>

      <section>
         <Card className="shadow-lg bg-primary/5">
            <CardHeader>
                <CardTitle className="font-headline text-xl">Personalized Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="font-body text-muted-foreground">
                    "You were calm 3 days in a row. Try this <Link href="/dashboard/music" className="text-accent underline hover:text-accent/80">uplifting morning playlist</Link> to keep the positive momentum!"
                </p>
            </CardContent>
         </Card>
      </section>
    </div>
  );
}
