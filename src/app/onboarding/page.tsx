"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AppLogo } from "@/components/app-logo";
import { ArrowRight, Check, Loader2, Music, Clock, Bell, Heart, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { saveOnboardingDataAction } from "@/actions/user-actions";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";

// Specific Stress Level Assessment Questions from User
const QUESTIONS = [
    {
        id: "q1",
        text: "1. How would you rate your sleep quality recently?",
        options: [
            { label: "Very Poor", score: 4 }, { label: "Poor", score: 3 }, { label: "Fair", score: 2 }, { label: "Good", score: 1 }
        ],
        extraOption: { label: "Very Good", score: 0 }
    },
    {
        id: "q2",
        text: "2. How often have you felt overwhelmed in the past week?",
        options: [
            { label: "Never", score: 0 }, { label: "Rarely", score: 1 }, { label: "Sometimes", score: 2 }, { label: "Often", score: 3 }
        ],
        extraOption: { label: "Very Often", score: 4 }
    },
    {
        id: "q3",
        text: "3. How would you describe your general energy levels?",
        options: [
            { label: "Very Low", score: 4 }, { label: "Low", score: 3 }, { label: "Moderate", score: 2 }, { label: "High", score: 1 }
        ],
        extraOption: { label: "Very High", score: 0 }
    },
    {
        id: "q4",
        text: "4. How often do you find it difficult to concentrate?",
        options: [
            { label: "Never", score: 0 }, { label: "Rarely", score: 1 }, { label: "Sometimes", score: 2 }, { label: "Often", score: 3 }
        ],
        extraOption: { label: "Very Often", score: 4 }
    },
    {
        id: "q5",
        text: "5. How connected do you feel to others socially?",
        options: [
            { label: "Not at all", score: 4 }, { label: "Slightly", score: 3 }, { label: "Moderately", score: 2 }, { label: "Very", score: 1 }
        ],
        extraOption: { label: "Extremely", score: 0 }
    },
    {
        id: "q6",
        text: "6. How would you rate your current appetite?",
        options: [
            { label: "Very Poor", score: 2 }, { label: "Poor", score: 1 }, { label: "Normal", score: 0 }, { label: "Good", score: 1 }
        ],
        extraOption: { label: "Excessive", score: 2 } // Non-linear scoring for appetite maybe? keeping simple for now
    },
    {
        id: "q7",
        text: "7. How emotionally stable have you felt lately?",
        options: [
            { label: "Very Unstable", score: 4 }, { label: "Unstable", score: 3 }, { label: "Neutral", score: 2 }, { label: "Stable", score: 1 }
        ],
        extraOption: { label: "Very Stable", score: 0 }
    },
    {
        id: "q8",
        text: "8. How often do you engage in activities you enjoy?",
        options: [
            { label: "Rarely/Never", score: 4 }, { label: "Sometimes", score: 2 }, { label: "Often", score: 1 }, { label: "Daily", score: 0 }
        ],
        // No extra option for q8 based on screenshot 4 buttons
    },
    {
        id: "q9",
        text: "9. How easily are you irritated or angered?",
        options: [
            { label: "Very Easily", score: 4 }, { label: "Easily", score: 3 }, { label: "Moderately", score: 2 }, { label: "Rarely", score: 1 }
        ],
        extraOption: { label: "Not at all", score: 0 }
    },
    {
        id: "q10",
        text: "10. Overall, how satisfied are you with your current life situation?",
        options: [
            { label: "Very Dissatisfied", score: 4 }, { label: "Dissatisfied", score: 3 }, { label: "Neutral", score: 2 }, { label: "Satisfied", score: 1 }
        ],
        extraOption: { label: "Very Satisfied", score: 0 }
    }
];

const MUSIC_PREFS = [
    "Nature Sounds", "Lo-Fi Beats", "Ambient Drone", "Classical", "Binaural Beats", "White Noise", "Instrumental"
];

const DURATIONS = [
    "5 Minutes", "10 Minutes", "15 Minutes", "20 Minutes", "30+ Minutes"
];

export default function OnboardingPage() {
    const router = useRouter();
    const { toast } = useToast();

    // State
    // Steps: 0 = Permissions, 1 = Welcome, 2 = Assessment (All 10 Qs), 3 = Prefs, 4 = Duration
    const [step, setStep] = useState(0);
    const [loading, setLoading] = useState(false);
    const [nickname, setNickname] = useState("");

    // Permissions
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [healthDataEnabled, setHealthDataEnabled] = useState(false);

    // Answers: map of questionId -> score
    const [answers, setAnswers] = useState<Record<string, number>>({});

    const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
    const [selectedDuration, setSelectedDuration] = useState<string>("");

    const totalSteps = 5; // Updated step count

    const handleAnswer = (questionId: string, score: number) => {
        setAnswers(prev => ({ ...prev, [questionId]: score }));
    };

    const toggleGenre = (genre: string) => {
        setSelectedGenres(prev => prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]);
    };

    const calculateStress = () => {
        let score = 0;
        Object.values(answers).forEach(val => score += val);
        // Approx max 40. 
        if (score <= 10) return "Low Stress"; // Healthy
        if (score <= 25) return "Moderate Stress";
        return "High Stress";
    };

    const handleFinish = async () => {
        if (!selectedDuration) {
            toast({ variant: "destructive", title: "Wait!", description: "Please select a preferred duration." });
            return;
        }

        setLoading(true);
        const stressLevel = calculateStress();

        try {
            const result = await saveOnboardingDataAction({
                nickname,
                stressLevel,
                goals: selectedGenres,
                duration: selectedDuration,
            });

            if (result.success) {
                // Save permissions and local prefs
                localStorage.setItem('permission_notifications', String(notificationsEnabled));
                localStorage.setItem('permission_health', String(healthDataEnabled));

                localStorage.setItem('userStressLevel', stressLevel);
                localStorage.setItem('userSessionDuration', selectedDuration);
                localStorage.setItem('userAudioPreferences', JSON.stringify(selectedGenres));

                toast({ title: "Analysis Complete", description: "Your personalized plan is ready." });
                router.push('/dashboard');
                router.refresh();
            } else {
                throw new Error("Failed to save profile");
            }
        } catch (error: any) {
            toast({ variant: "destructive", title: "Error", description: error.message });
            setLoading(false);
        }
    };

    const isAssessmentComplete = () => {
        return QUESTIONS.every(q => answers[q.id] !== undefined);
    };

    // --- RENDER HELPERS ---

    const renderPermissions = () => (
        <Card className="w-full max-w-xl shadow-2xl border-none ring-1 ring-border/50 min-h-[500px] flex flex-col">
            <CardHeader className="pb-0" />
            <CardContent className="flex-1 flex flex-col justify-center p-8">
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 text-center">
                    <div className="space-y-2 flex flex-col items-center">
                        <Lock className="h-12 w-12 text-blue-400 mb-2" />
                        <h1 className="text-3xl font-headline font-bold text-foreground">App Permissions</h1>
                        <p className="text-muted-foreground font-body max-w-md mx-auto">
                            To enhance your experience, CalmWaves requests the following permissions. You can change these later in settings.
                        </p>
                    </div>

                    <div className="space-y-4 text-left">
                        {/* Notification Access */}
                        <div className="flex items-center justify-between p-4 border rounded-xl bg-card shadow-sm">
                            <div className="flex items-start space-x-4">
                                <Bell className="h-6 w-6 text-muted-foreground mt-1" />
                                <div className="space-y-1">
                                    <Label htmlFor="notifications" className="font-semibold text-lg cursor-pointer">Notification Access</Label>
                                    <p className="text-sm text-muted-foreground">Receive reminders for mood check-ins and new content.</p>
                                </div>
                            </div>
                            <Switch id="notifications" checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
                        </div>

                        {/* Health Data */}
                        <div className="flex items-center justify-between p-4 border rounded-xl bg-card shadow-sm">
                            <div className="flex items-start space-x-4">
                                <Heart className="h-6 w-6 text-muted-foreground mt-1" />
                                <div className="space-y-1">
                                    <Label htmlFor="health" className="font-semibold text-lg cursor-pointer">Health Data / Mood Tracking (Optional)</Label>
                                    <p className="text-sm text-muted-foreground">Allow CalmWaves to integrate with your health data for more personalized insights.</p>
                                </div>
                            </div>
                            <Switch id="health" checked={healthDataEnabled} onCheckedChange={setHealthDataEnabled} />
                        </div>
                    </div>

                    <Button onClick={() => setStep(1)} className="w-full h-12 text-lg bg-blue-500 text-white hover:bg-blue-600 shadow-lg mt-4 font-semibold">
                        Grant Permissions & Continue
                    </Button>
                </div>
            </CardContent>
            <CardFooter className="justify-center pb-6">
                <div className="flex gap-1">
                    {Array.from({ length: totalSteps }).map((_, i) => (
                        <div
                            key={i}
                            className={cn(
                                "h-1.5 rounded-full transition-all duration-300",
                                i <= step ? "w-8 bg-primary" : "w-2 bg-muted"
                            )}
                        />
                    ))}
                </div>
            </CardFooter>
        </Card>
    );

    const renderWelcome = () => (
        <Card className="w-full max-w-xl shadow-2xl border-none ring-1 ring-border/50 min-h-[500px] flex flex-col">
            <CardHeader className="pb-0" />
            <CardContent className="flex-1 flex flex-col justify-center p-8">
                <div className="space-y-6 text-center animate-in fade-in slide-in-from-right-8 duration-300">
                    <h1 className="text-3xl font-headline font-bold">Welcome to <span className="text-primary">Calm Waves</span></h1>
                    <p className="text-muted-foreground font-body">
                        To create your personalized sanctuary, we need to understand your current state of mind.
                        This brief, scientific assessment will tailor the experience just for you.
                    </p>
                    <div className="pt-4">
                        <Label className="text-left block mb-2 font-body">First, what should we call you?</Label>
                        <input
                            className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-lg ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Your Name"
                            value={nickname}
                            onChange={(e) => setNickname(e.target.value)}
                            autoFocus
                        />
                    </div>
                    <Button onClick={() => setStep(2)} disabled={!nickname.trim()} className="w-full h-12 text-lg bg-primary text-primary-foreground hover:bg-primary/90 mt-4">
                        Begin Assessment <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </CardContent>
            <CardFooter className="justify-center pb-6">
                <div className="flex gap-1">
                    {Array.from({ length: totalSteps }).map((_, i) => (
                        <div
                            key={i}
                            className={cn(
                                "h-1.5 rounded-full transition-all duration-300",
                                i <= step ? "w-8 bg-primary" : "w-2 bg-muted"
                            )}
                        />
                    ))}
                </div>
            </CardFooter>
        </Card>
    );

    const renderAssessment = () => (
        <div className="w-full max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500 pb-10">
            <div className="text-center space-y-2 mb-8">
                <h1 className="text-4xl font-headline font-bold text-foreground">Stress Level Assessment</h1>
                <p className="text-muted-foreground font-body max-w-2xl mx-auto">
                    Select the option that best describes you for each question. Your responses shape your CalmWaves experience.
                </p>
            </div>

            {QUESTIONS.map((q) => (
                <Card key={q.id} className="shadow-sm border border-border/50 overflow-hidden">
                    <CardContent className="p-6 md:p-8 space-y-6">
                        <h3 className="text-xl font-headline font-semibold text-foreground/90">{q.text}</h3>
                        <div className="space-y-3">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {q.options.map((opt) => (
                                    <Button
                                        key={opt.label}
                                        variant={answers[q.id] === opt.score ? "default" : "outline"}
                                        onClick={() => handleAnswer(q.id, opt.score)}
                                        className={cn(
                                            "h-12 text-base font-body transition-all",
                                            answers[q.id] === opt.score ? "shadow-md scale-[1.02]" : "hover:bg-accent/10"
                                        )}
                                    >
                                        {opt.label}
                                    </Button>
                                ))}
                            </div>
                            {q.extraOption && (
                                <Button
                                    variant={answers[q.id] === q.extraOption.score ? "default" : "outline"}
                                    onClick={() => handleAnswer(q.id, q.extraOption!.score)}
                                    className={cn(
                                        "w-full h-12 text-base font-body transition-all",
                                        answers[q.id] === q.extraOption.score ? "shadow-md scale-[1.02]" : "hover:bg-accent/10"
                                    )}
                                >
                                    {q.extraOption.label}
                                </Button>
                            )}
                        </div>
                    </CardContent>
                </Card>
            ))}

            <div className="flex justify-center pt-8">
                <Button
                    onClick={() => setStep(3)}
                    disabled={!isAssessmentComplete()}
                    className="w-full max-w-md h-14 text-xl bg-blue-500 hover:bg-blue-600 text-white shadow-lg rounded-full font-semibold transition-all hover:scale-105"
                >
                    {isAssessmentComplete() ? "Submit Assessment" : `Answer all questions to continue (${Object.keys(answers).length}/${QUESTIONS.length})`}
                </Button>
            </div>
            <div className="flex justify-center pb-6">
                <div className="flex gap-1">
                    {Array.from({ length: totalSteps }).map((_, i) => (
                        <div
                            key={i}
                            className={cn(
                                "h-1.5 rounded-full transition-all duration-300",
                                i <= step ? "w-8 bg-primary" : "w-2 bg-muted"
                            )}
                        />
                    ))}
                </div>
            </div>
        </div>
    );

    const renderPreferences = () => (
        <Card className="w-full max-w-xl shadow-2xl border-none ring-1 ring-border/50 min-h-[500px] flex flex-col">
            <CardHeader className="pb-0" />
            <CardContent className="flex-1 flex flex-col justify-center p-8">
                <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-300">
                    <div className="space-y-2 text-center">
                        <Music className="h-12 w-12 mx-auto text-accent mb-2" />
                        <h2 className="text-2xl font-headline font-semibold">Audio Preferences</h2>
                        <p className="text-muted-foreground">Select the types of sounds that help you relax.</p>
                    </div>
                    <div className="flex flex-wrap gap-3 justify-center">
                        {MUSIC_PREFS.map(genre => (
                            <div
                                key={genre}
                                onClick={() => toggleGenre(genre)}
                                className={cn(
                                    "cursor-pointer px-4 py-3 rounded-full border transition-all select-none text-sm font-medium",
                                    selectedGenres.includes(genre)
                                        ? "bg-primary text-primary-foreground border-primary shadow-md transform scale-105"
                                        : "bg-card hover:border-primary/50 text-card-foreground"
                                )}
                            >
                                {genre}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-end pt-4">
                        <Button onClick={() => setStep(prev => prev + 1)} disabled={selectedGenres.length === 0} className="w-full bg-primary hover:bg-primary/90">
                            Next <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="justify-center pb-6">
                <div className="flex gap-1">
                    {Array.from({ length: totalSteps }).map((_, i) => (
                        <div
                            key={i}
                            className={cn(
                                "h-1.5 rounded-full transition-all duration-300",
                                i <= step ? "w-8 bg-primary" : "w-2 bg-muted"
                            )}
                        />
                    ))}
                </div>
            </CardFooter>
        </Card>
    );

    const renderDuration = () => (
        <Card className="w-full max-w-xl shadow-2xl border-none ring-1 ring-border/50 min-h-[500px] flex flex-col">
            <CardHeader className="pb-0" />
            <CardContent className="flex-1 flex flex-col justify-center p-8">
                <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-300">
                    <div className="space-y-2 text-center">
                        <Clock className="h-12 w-12 mx-auto text-accent mb-2" />
                        <h2 className="text-2xl font-headline font-semibold">Time Commitment</h2>
                        <p className="text-muted-foreground">Ideally, how long would you like your daily sessions to be?</p>
                    </div>
                    <RadioGroup onValueChange={setSelectedDuration} value={selectedDuration} className="grid gap-4">
                        {DURATIONS.map(dur => (
                            <div key={dur}>
                                <RadioGroupItem value={dur} id={dur} className="peer sr-only" />
                                <Label
                                    htmlFor={dur}
                                    className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary text-base cursor-pointer transition-all"
                                >
                                    {dur}
                                </Label>
                            </div>
                        ))}
                    </RadioGroup>
                    <div className="flex justify-end pt-4">
                        <Button onClick={handleFinish} disabled={!selectedDuration || loading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12 text-lg">
                            {loading ? <Loader2 className="animate-spin mr-2" /> : "Generate My Plan"}
                        </Button>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="justify-center pb-6">
                <div className="flex gap-1">
                    {Array.from({ length: totalSteps }).map((_, i) => (
                        <div
                            key={i}
                            className={cn(
                                "h-1.5 rounded-full transition-all duration-300",
                                i <= step ? "w-8 bg-primary" : "w-2 bg-muted"
                            )}
                        />
                    ))}
                </div>
            </CardFooter>
        </Card>
    );

    // Main Render
    // If step is Assessment (2), we don't wrap in the small centered card, we use the specific wide layout
    if (step === 2) {
        return (
            <div className="min-h-screen p-6 bg-gradient-to-br from-background via-accent/5 to-primary/5 animate-fade-in font-body overflow-y-auto">
                {renderAssessment()}
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-background via-accent/5 to-primary/5 animate-fade-in font-body">
            {step === 0 && renderPermissions()}
            {step === 1 && renderWelcome()}
            {step === 3 && renderPreferences()}
            {step === 4 && renderDuration()}
        </div>
    );
}
```
