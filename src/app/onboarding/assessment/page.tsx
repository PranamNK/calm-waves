
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckSquare, Activity } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation'; 

const assessmentQuestions = [
  { id: 'q1', text: 'How would you rate your sleep quality recently?', options: ['Very Poor', 'Poor', 'Fair', 'Good', 'Very Good'] },
  { id: 'q2', text: 'How often have you felt overwhelmed in the past week?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Very Often'] },
  { id: 'q3', text: 'How would you describe your general energy levels?', options: ['Very Low', 'Low', 'Moderate', 'High', 'Very High'] },
  { id: 'q4', text: 'How often do you find it difficult to concentrate?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Very Often'] },
  { id: 'q5', text: 'How connected do you feel to others socially?', options: ['Not at all', 'Slightly', 'Moderately', 'Very', 'Extremely'] },
  { id: 'q6', text: 'How would you rate your current appetite?', options: ['Very Poor', 'Poor', 'Normal', 'Good', 'Excessive'] },
  { id: 'q7', text: 'How emotionally stable have you felt lately?', options: ['Very Unstable', 'Unstable', 'Neutral', 'Stable', 'Very Stable'] },
  { id: 'q8', text: 'How often do you engage in activities you enjoy?', options: ['Rarely/Never', 'Sometimes', 'Often', 'Daily'] },
  { id: 'q9', text: 'How easily are you irritated or angered?', options: ['Very Easily', 'Easily', 'Moderately', 'Rarely', 'Not at all'] },
  { id: 'q10', text: 'Overall, how satisfied are you with your current life situation?', options: ['Very Dissatisfied', 'Dissatisfied', 'Neutral', 'Satisfied', 'Very Satisfied'] },
];

export default function StressAssessmentPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = () => {
    // In a real app, you would:
    // 1. Validate that all questions are answered
    // 2. Send answers to a backend
    // 3. Calculate stress level
    console.log('Assessment Answers:', answers);
    router.push('/onboarding/preferences'); 
  };

  const allQuestionsAnswered = Object.keys(answers).length === assessmentQuestions.length;

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-gradient-to-br from-background via-primary/10 to-accent/10 animate-fade-in">
      <Card className="w-full max-w-2xl shadow-2xl bg-card/90 backdrop-blur-sm">
        <CardHeader className="text-center">
          <Activity className="mx-auto h-12 w-12 text-primary mb-3" />
          <CardTitle className="font-headline text-3xl">Stress Level Assessment</CardTitle>
          <CardDescription className="font-body">
            Please answer the following questions to help us understand your current well-being.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 py-6 px-4 md:px-8 max-h-[60vh] overflow-y-auto">
          {assessmentQuestions.map((question, index) => (
            <div key={question.id} className="space-y-3 p-4 rounded-lg border bg-background/50 shadow-sm">
              <p className="font-body font-semibold text-md text-foreground">
                {index + 1}. {question.text}
              </p>
              <RadioGroup
                onValueChange={(value) => handleAnswerChange(question.id, value)}
                value={answers[question.id]}
                className="space-y-2"
              >
                {question.options.map(option => (
                  <div key={option} className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-colors">
                    <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                    <Label htmlFor={`${question.id}-${option}`} className="font-body font-normal cursor-pointer flex-1">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          ))}
        </CardContent>
        <CardFooter className="flex justify-center pt-6">
          <Button 
            onClick={handleSubmit} 
            className="w-full max-w-xs bg-primary text-primary-foreground hover:bg-primary/90 font-body text-lg py-3"
            disabled={!allQuestionsAnswered}
          >
            <CheckSquare className="mr-2 h-5 w-5" />
            Submit Assessment
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
