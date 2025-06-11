
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Bell, ShieldCheck, LockKeyhole } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function PermissionsPage() {
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [healthDataEnabled, setHealthDataEnabled] = useState(false);

  const handleContinue = () => {
    // In a real app, save these preferences
    console.log('Permissions:', { notificationsEnabled, healthDataEnabled });
    router.push('/onboarding/assessment');
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-gradient-to-br from-background via-primary/10 to-accent/10 animate-fade-in">
      <Card className="w-full max-w-lg shadow-2xl bg-card/90 backdrop-blur-sm">
        <CardHeader className="text-center">
          <LockKeyhole className="mx-auto h-12 w-12 text-primary mb-3" />
          <CardTitle className="font-headline text-3xl">App Permissions</CardTitle>
          <CardDescription className="font-body">
            To enhance your experience, CalmWaves requests the following permissions. You can change these later in settings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 py-6 px-4 md:px-8">
          <div className="flex items-center justify-between p-4 rounded-lg border bg-background/50 shadow-sm">
            <div className="space-y-1">
              <Label htmlFor="notifications" className="font-body text-md flex items-center">
                <Bell className="mr-2 h-5 w-5 text-muted-foreground" />
                Notification Access
              </Label>
              <p className="text-xs text-muted-foreground font-body">
                Receive reminders for mood check-ins and new content.
              </p>
            </div>
            <Switch
              id="notifications"
              checked={notificationsEnabled}
              onCheckedChange={setNotificationsEnabled}
              aria-label="Toggle notifications"
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border bg-background/50 shadow-sm">
            <div className="space-y-1">
              <Label htmlFor="healthData" className="font-body text-md flex items-center">
                <ShieldCheck className="mr-2 h-5 w-5 text-muted-foreground" />
                Health Data / Mood Tracking (Optional)
              </Label>
              <p className="text-xs text-muted-foreground font-body">
                Allow CalmWaves to integrate with your health data for more personalized insights.
              </p>
            </div>
            <Switch
              id="healthData"
              checked={healthDataEnabled}
              onCheckedChange={setHealthDataEnabled}
              aria-label="Toggle health data integration"
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-center pt-6">
          <Button 
            onClick={handleContinue} 
            className="w-full max-w-xs bg-primary text-primary-foreground hover:bg-primary/90 font-body text-lg py-3"
          >
            Grant Permissions & Continue
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
