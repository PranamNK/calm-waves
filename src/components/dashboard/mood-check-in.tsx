"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Smile, Loader2 } from "lucide-react";
import { submitMoodCheckInAction } from "@/actions/mood-actions";
import { useToast } from "@/hooks/use-toast";

export function MoodCheckInWidget() {
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handleMoodSelect = async (emoji: string) => {
        setLoading(true);
        try {
            await submitMoodCheckInAction(emoji);
            toast({
                title: "Mood Logged",
                description: `Logged ${emoji} to your history.`,
            });
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to log mood. Please try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-headline">Mood Check-in</CardTitle>
                <Smile className="h-6 w-6 text-accent" />
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground font-body mb-4">How are you feeling today?</p>
                <div className="flex space-x-2">
                    {['😊', '😌', '😐', '😟', '😥'].map((emoji) => (
                        <Button
                            key={emoji}
                            variant="outline"
                            size="icon"
                            className="text-2xl hover:bg-accent/20 transition-transform hover:scale-110"
                            onClick={() => handleMoodSelect(emoji)}
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : emoji}
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
