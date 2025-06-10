import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CalendarDays, Edit3, Zap, TrendingUp, Award } from 'lucide-react';
import Image from 'next/image';

const moodEmojis = [
  { emoji: '😊', label: 'Happy' },
  { emoji: '😌', label: 'Calm' },
  { emoji: '😐', label: 'Neutral' },
  { emoji: '😟', label: 'Worried' },
  { emoji: '😥', label: 'Sad' },
];

export default function MoodToolsPage() {
  return (
    <div className="space-y-10 animate-fade-in">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl font-semibold flex items-center">
          <TrendingUp className="mr-3 h-10 w-10 text-primary" />
          Mood Tools & Insights
        </h1>
        <p className="text-muted-foreground font-body max-w-2xl">
          Track your mood, reflect with journaling, and celebrate your progress on your wellness journey.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-8">
        {/* Daily Mood Check-in */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center"><CalendarDays className="mr-2 h-5 w-5 text-accent" />Daily Mood Check-in</CardTitle>
            <CardDescription className="font-body">Log how you're feeling today.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="font-body text-sm text-muted-foreground">Select the emoji that best represents your current mood:</p>
            <div className="flex flex-wrap gap-3">
              {moodEmojis.map(mood => (
                <Button key={mood.label} variant="outline" className="flex-1 min-w-[80px] p-3 h-auto flex-col items-center space-y-1 hover:bg-accent/20">
                  <span className="text-3xl">{mood.emoji}</span>
                  <span className="text-xs font-body">{mood.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Log Mood</Button>
          </CardFooter>
        </Card>

        {/* Journal Prompt */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center"><Edit3 className="mr-2 h-5 w-5 text-accent" />Journal Prompt</CardTitle>
            <CardDescription className="font-body">"What is one small thing you are grateful for today?"</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Label htmlFor="journalEntry" className="font-body">Your thoughts:</Label>
            <Textarea id="journalEntry" placeholder="Write your reflections here..." className="min-h-[100px] font-body" />
            <div className="flex justify-between items-center">
                <Button variant="outline" size="sm" className="text-muted-foreground hover:text-accent-foreground">
                    {/* Placeholder for voice note */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
                    <span className="ml-2">Record Voice Note</span>
                </Button>
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Save Entry</Button>
            </div>
          </CardContent>
        </Card>
      </section>
      
      {/* Gamified Streaks */}
      <section>
        <Card className="shadow-lg bg-gradient-to-r from-primary/10 to-accent/10">
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center"><Award className="mr-2 h-5 w-5 text-primary" />Your Calm Streaks</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-card rounded-lg shadow">
              <Zap className="h-8 w-8 text-accent mx-auto mb-2" />
              <p className="text-3xl font-bold text-primary">5</p>
              <p className="text-sm text-muted-foreground font-body">Daily Check-ins</p>
            </div>
            <div className="p-4 bg-card rounded-lg shadow">
              <Edit3 className="h-8 w-8 text-accent mx-auto mb-2" />
              <p className="text-3xl font-bold text-primary">3</p>
              <p className="text-sm text-muted-foreground font-body">Journal Entries</p>
            </div>
            <div className="p-4 bg-card rounded-lg shadow">
              <TrendingUp className="h-8 w-8 text-accent mx-auto mb-2" />
              <p className="text-3xl font-bold text-primary">7</p>
              <p className="text-sm text-muted-foreground font-body">Overall Calm Days</p>
            </div>
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground font-body mx-auto">Keep building your positive habits!</p>
          </CardFooter>
        </Card>
      </section>

      {/* This page might also include the mood journey tracker, or it could be a separate page as per nav items.
          For now, let's assume it's separate, and this page focuses on logging/streaks. */}
    </div>
  );
}
