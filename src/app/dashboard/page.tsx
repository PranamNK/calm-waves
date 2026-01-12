
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Music, Smile, BarChart2, Eye, Zap, Edit3, Users, Brain } from 'lucide-react';
import Image from 'next/image';
import { MoodCheckInWidget } from '@/components/dashboard/mood-check-in';
import { fetchMoodHistoryAction } from '@/actions/mood-actions';
import { fetchUserPlaylistsAction } from '@/actions/playlist-actions';
import { getSession } from '@/actions/auth-actions';
import { getUserProfile, type UserProfile } from '@/services/user-service';
export default async function DashboardPage() {
  let moodHistory: any[] = [];
  try {
    moodHistory = await fetchMoodHistoryAction();
  } catch (error) {
    console.error("Dashboard: Failed to fetch mood history", error);
  }
  let playlists: any[] = [];
  try {
    playlists = await fetchUserPlaylistsAction();
  } catch (error) {
    console.error("Dashboard: Failed to fetch playlists", error);
  }
  const session = await getSession();
  let userProfile: UserProfile | null = null;
  if (session?.uid) {
    userProfile = await getUserProfile(session.uid);
  }
  const streak = moodHistory.length > 0 ? Math.min(moodHistory.length, 5) : 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl font-semibold">Welcome, let’s calm your day</h1>
        <p className="text-muted-foreground font-body">Here's your personalized space for tranquility and focus.</p>
      </header>
      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <MoodCheckInWidget />

        <Card className="shadow-lg hover:shadow-xl transition-shadow border-primary/20 bg-primary/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-headline">Your Prescribed Session</CardTitle>
            <Zap className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent>
            {userProfile?.preferredDuration && userProfile?.preferences ? (
              <>
                <p className="text-sm font-body mb-1">
                  Based on your <strong>{userProfile.stressLevel || 'current'}</strong> stress level:
                </p>
                <p className="text-lg font-semibold font-headline mb-3 text-primary">
                  {userProfile.preferredDuration} {userProfile.preferences[0]} Therapy
                </p>
                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/dashboard/music">Start Session</Link>
                </Button>
              </>
            ) : (
              <>
                <p className="text-sm text-muted-foreground font-body mb-3">Take a moment to recenter.</p>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">1-Minute Breathing Exercise</Button>
              </>
            )}
          </CardContent>
        </Card>
        <Card className="shadow-lg hover:shadow-xl transition-shadow md:col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-headline">Daily Calm Streak</CardTitle>
            <Users className="h-6 w-6 text-accent" />
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-primary">{streak} <span className="text-lg font-body text-muted-foreground">days</span></p>
            <p className="text-xs text-muted-foreground font-body mt-1">
              {streak > 0 ? "Keep it up, you're doing great!" : "Start your journey today!"}
            </p>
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
              {playlists.length > 0 ? (
                <div className="space-y-2">
                  {playlists.slice(0, 3).map((playlist: any) => (
                    <div key={playlist.id} className="flex items-center space-x-4 p-4 rounded-lg border hover:shadow-sm transition-shadow">
                      <div className="h-16 w-16 bg-primary/10 rounded-md flex items-center justify-center">
                        <Music className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold font-body truncate max-w-[200px]">{playlist.playlistDescription?.substring(0, 30) || "Playlist"}...</h3>
                        <p className="text-sm text-muted-foreground font-body">{playlist.createdAt ? new Date(playlist.createdAt).toLocaleDateString() : 'Just now'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-6 bg-muted/20 rounded-lg">
                  <p className="text-muted-foreground font-body">No playlists yet. Create one!</p>
                </div>
              )}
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
              {moodHistory.length > 0 ? (
                <div className="space-y-2">
                  <p className="font-body text-sm mb-2">Recent check-ins:</p>
                  <div className="flex flex-wrap gap-2">
                    {moodHistory.slice(0, 10).map((log: any) => (
                      <span key={log.id} title={log.timestamp ? new Date(log.timestamp).toLocaleString() : ''} className="text-2xl cursor-help hover:scale-125 transition-transform">{log.mood}</span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center p-4">
                  <p className="text-sm text-muted-foreground">Log your mood to start seeing your journey.</p>
                </div>
              )}
              <div className="h-40 bg-muted rounded-lg flex items-center justify-center relative mt-4">
                <Image src="https://picsum.photos/seed/mood/400/160" alt="Mood graph placeholder" layout="fill" objectFit="contain" className="rounded-md" data-ai-hint="mood graph" />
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
                <Image src="https://picsum.photos/seed/kinetic/150/150" alt="Visual 1" width={150} height={150} className="rounded-lg object-cover aspect-square" data-ai-hint="kinetic sand" />
                <Image src="https://picsum.photos/seed/mandala/150/150" alt="Visual 2" width={150} height={150} className="rounded-lg object-cover aspect-square" data-ai-hint="mandala animation" />
                <Image src="https://picsum.photos/seed/nature/150/150" alt="Visual 3" width={150} height={150} className="rounded-lg object-cover aspect-square" data-ai-hint="nature scene" />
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
