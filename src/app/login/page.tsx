
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { AppLogo } from '@/components/app-logo';
import { Mail, Lock, LogIn, SkipForward } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

// Placeholder icons for Google and Apple
const GoogleIcon = () => (
  <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    <path d="M1 1h22v22H1z" fill="none" />
  </svg>
);

const AppleIcon = () => (
  <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.393 13.618c-.002.205.064.618-.129.923-.174.271-.403.566-.701.773-.303.205-.622.395-.991.395-.484 0-.867-.189-1.202-.407-.354-.218-.748-.403-1.156-.403-.391 0-.76.185-1.139.403-.35.218-.764.407-1.245.407-.375 0-.71-.19-.992-.395-.3-.207-.529-.502-.703-.773-.19-.305-.128-.718-.128-.923-.006-2.006 1.013-3.422 2.489-4.384.734-.471 1.482-.75 2.301-.75.238 0 .784.132 1.142.325.386.205.836.402 1.22.402.385 0 .817-.197 1.202-.402.358-.193.808-.325 1.143-.325.82 0 1.566.279 2.3.75 1.477.962 2.496 2.378 2.488 4.384zm-7.53-6.215c.045-.438.408-.795.842-.918.065-.02.13-.029.195-.029.43 0 .785.216.977.592.132.25.18.529.14.817-.003-1.109.218-2.149-.686-2.664-.438-.243-.99-.305-1.438-.102-.442.205-.734.603-.73.905z" />
  </svg>
);


export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleSignIn = (event: FormEvent) => {
    event.preventDefault();
    // In a real app, you'd validate credentials here
    // Navigate to permissions page after "login"
    router.push('/onboarding/permissions');
  };

  const handleSocialLogin = (provider: string) => {
    toast({
      title: "Coming Soon!",
      description: `${provider} sign-in is not yet implemented.`,
    });
     // For now, let's also push to permissions for testing purposes if needed
    // router.push('/onboarding/permissions');
  };

  const handleComingSoon = (feature: string) => {
    toast({
      title: "Coming Soon!",
      description: `${feature} is not yet implemented.`,
    });
  }

  const handleContinueAsGuest = () => {
    router.push('/onboarding/permissions');
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-gradient-to-br from-background via-primary/5 to-accent/10 animate-fade-in">
      <Card className="w-full max-w-md shadow-2xl bg-card/90 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <AppLogo iconClassName="h-12 w-12" textClassName="text-3xl" />
          </div>
          <CardTitle className="font-headline text-3xl">Welcome Back</CardTitle>
          <CardDescription className="font-body">Sign in to continue your journey to serenity.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSignIn} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="font-body">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="email" type="email" placeholder="your.email@example.com" className="pl-10 font-body" required />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="font-body">Password</Label>
                <Button variant="link" type="button" onClick={() => handleComingSoon('Forgot password')} className="text-sm font-body text-accent hover:underline p-0 h-auto">
                  Forgot password?
                </Button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="password" type="password" placeholder="••••••••" className="pl-10 font-body" required />
              </div>
            </div>
            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body">
              <LogIn className="mr-2 h-4 w-4" /> Sign In
            </Button>
          </form>
          
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground font-body">Or</span>
            </div>
          </div>

          <Button variant="outline" onClick={handleContinueAsGuest} className="w-full font-body text-muted-foreground hover:bg-accent/10 hover:text-accent-foreground">
            <SkipForward className="mr-2 h-4 w-4" /> Continue as Guest
          </Button>
          
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground font-body">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="font-body border-border hover:bg-secondary/50" onClick={() => handleSocialLogin('Google')}>
              <GoogleIcon /> Google
            </Button>
            <Button variant="outline" className="font-body border-border hover:bg-secondary/50" onClick={() => handleSocialLogin('Apple')}>
              <AppleIcon /> Apple
            </Button>
          </div>
        </CardContent>
        <CardFooter className="justify-center">
          <p className="text-sm text-muted-foreground font-body">
            Don't have an account?{' '}
            <Button variant="link" type="button" onClick={() => handleComingSoon('Sign Up')} className="font-semibold text-accent hover:underline p-0 h-auto">
              Sign Up
            </Button>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

