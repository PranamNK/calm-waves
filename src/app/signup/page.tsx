
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { AppLogo } from '@/components/app-logo';
import { Mail, Lock, User, Loader2, ArrowRight } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '@/lib/firebase/client';
import { createSession } from '@/actions/auth-actions';

export default function SignUpPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);

    const handleSignUp = async (event: FormEvent) => {
        event.preventDefault();
        setLoading(true);

        const formData = new FormData(event.currentTarget as HTMLFormElement);
        const name = formData.get('name') as string;
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        try {
            // 1. Create User
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);

            // 2. Update Profile with Name
            if (name) {
                await updateProfile(userCredential.user, {
                    displayName: name
                });
            }

            // 3. Get Token (refresh to ensure claims are up to date if needed, though mostly standard claims)
            const idToken = await userCredential.user.getIdToken(true);

            // 4. Create Session & DB Profile
            const sessionResult = await createSession(idToken);

            if (sessionResult.success) {
                toast({
                    title: "Account Created!",
                    description: "Welcome to Calm Waves.",
                });

                if (sessionResult.isOnboarding) {
                    router.push('/onboarding');
                } else {
                    router.push('/dashboard');
                }

                router.refresh();
            } else {
                throw new Error("Session creation failed");
            }

        } catch (error: any) {
            console.error(error);
            let message = "Could not create account.";
            if (error.code === 'auth/email-already-in-use') {
                message = "This email is already registered.";
            } else if (error.code === 'auth/weak-password') {
                message = "Password should be at least 6 characters.";
            }

            toast({
                variant: "destructive",
                title: "Sign Up Failed",
                description: message,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center p-6 bg-gradient-to-br from-background via-primary/5 to-accent/10 animate-fade-in">
            <Card className="w-full max-w-md shadow-2xl bg-card/90 backdrop-blur-sm">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4">
                        <AppLogo iconClassName="h-12 w-12" textClassName="text-3xl" />
                    </div>
                    <CardTitle className="font-headline text-3xl">Create Account</CardTitle>
                    <CardDescription className="font-body">Begin your journey to a calmer mind.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <form onSubmit={handleSignUp} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="font-body">Full Name</Label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="name" name="name" type="text" placeholder="Your Name" className="pl-10 font-body" required />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className="font-body">Email</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="email" name="email" type="email" placeholder="your.email@example.com" className="pl-10 font-body" required />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password" className="font-body">Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="password" name="password" type="password" placeholder="••••••••" className="pl-10 font-body" required minLength={6} />
                            </div>
                        </div>

                        <Button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body">
                            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ArrowRight className="mr-2 h-4 w-4" />}
                            {loading ? "Creating Account..." : "Sign Up"}
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="justify-center">
                    <p className="text-sm text-muted-foreground font-body">
                        Already have an account?{' '}
                        <Link href="/login" passHref>
                            <Button variant="link" className="font-semibold text-accent hover:underline p-0 h-auto">
                                Sign In
                            </Button>
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
