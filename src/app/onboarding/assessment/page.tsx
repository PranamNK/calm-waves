
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckSquare, Activity } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation'; 
import { cn } from '@/lib/utils';

const assessmentQuestions = [
  { id: 'q1', text: 'How would you rate your sleep quality recently?', options: ['Very Poor', 'Poor', 'Fair', 'Good', 'Very Good'], scores: { "Very Poor": 1, "Poor": 2, "Fair": 3, "Good": 4, "Very Good": 5 } },
  { id: 'q2', text: 'How often have you felt overwhelmed in the past week?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Very Often'], scores: { "Never": 5, "Rarely": 4, "Sometimes": 3, "Often": 2, "Very Often": 1 } },
  { id: 'q3', text: 'How would you describe your general energy levels?', options: ['Very Low', 'Low', 'Moderate', 'High', 'Very High'], scores: { "Very Low": 1, "Low": 2, "Moderate": 3, "High": 4, "Very High": 5 } },
  { id: 'q4', text: 'How often do you find it difficult to concentrate?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Very Often'], scores: { "Never": 5, "Rarely": 4, "Sometimes": 3, "Often": 2, "Very Often": 1 } },
  { id: 'q5', text: 'How connected do you feel to others socially?', options: ['Not at all', 'Slightly', 'Moderately', 'Very', 'Extremely'], scores: { "Not at all": 1, "Slightly": 2, "Moderately": 3, "Very": 4, "Extremely": 5 } },
  { id: 'q6', text: 'How would you rate your current appetite?', options: ['Very Poor', 'Poor', 'Normal', 'Good', 'Excessive'], scores: { "Very Poor": 1, "Poor": 2, "Normal": 4, "Good": 5, "Excessive": 1 } },
  { id: 'q7', text: 'How emotionally stable have you felt lately?', options: ['Very Unstable', 'Unstable', 'Neutral', 'Stable', 'Very Stable'], scores: { "Very Unstable": 1, "Unstable": 2, "Neutral": 3, "Stable": 4, "Very Stable": 5 } },
  { id: 'q8', text: 'How often do you engage in activities you enjoy?', options: ['Rarely/Never', 'Sometimes', 'Often', 'Daily'], scores: { "Rarely/Never": 1, "Sometimes": 2, "Often": 3, "Daily": 4 } },
  { id: 'q9', text: 'How easily are you irritated or angered?', options: ['Very Easily', 'Easily', 'Moderately', 'Rarely', 'Not at all'], scores: { "Very Easily": 1, "Easily": 2, "Moderately": 3, "Rarely": 4, "Not at all": 5 } },
  { id: 'q10', text: 'Overall, how satisfied are you with your current life situation?', options: ['Very Dissatisfied', 'Dissatisfied', 'Neutral', 'Satisfied', 'Very Satisfied'], scores: { "Very Dissatisfied": 1, "Dissatisfied": 2, "Neutral": 3, "Satisfied": 4, "Very Satisfied": 5 } },
];

export default function StressAssessmentPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const calculateStressLevel = () => {
    let totalScore = 0;
    for (const question of assessmentQuestions) {
      const answer = answers[question.id];
      if (answer && question.scores) {
        totalScore += (question.scores as Record<string, number>)[answer] || 0;
      }
    }

    // Score range: Min 10, Max 49 (based on current scoring)
    if (totalScore <= 19) return 'Severely Stressed';
    if (totalScore <= 29) return 'Moderately Stressed';
    if (totalScore <= 39) return 'Mildly Stressed';
    return 'Healthy';
  };

  const handleSubmit = () => {
    const stressLevel = calculateStressLevel();
    console.log('Assessment Answers:', answers, 'Calculated Score & Level:', stressLevel);
    localStorage.setItem('userStressLevel', stressLevel);
    router.push(`/onboarding/preferences?stressLevel=${encodeURIComponent(stressLevel)}`); 
  };

  const allQuestionsAnswered = Object.keys(answers).length === assessmentQuestions.length;

  return (
    <div className="flex min-h-screen items-center justify-center p-4 md:p-6 bg-gradient-to-br from-background via-primary/10 to-accent/10 animate-fade-in">
      <Card className="w-full max-w-2xl shadow-2xl bg-card/90 backdrop-blur-sm">
        <CardHeader className="text-center">
          <Activity className="mx-auto h-12 w-12 text-primary mb-3" />
          <CardTitle className="font-headline text-3xl">Stress Level Assessment</CardTitle>
          <CardDescription className="font-body">
            Answer these questions to help us understand your current well-being. Your responses shape your CalmWaves experience.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 py-6 px-4 md:px-6 max-h-[65vh] overflow-y-auto">
          {assessmentQuestions.map((question, index) => (
            <div key={question.id} className="p-5 rounded-xl border bg-card shadow-lg transition-shadow hover:shadow-xl">
              <p className="font-body font-semibold text-lg text-foreground mb-4">
                {index + 1}. {question.text}
              </p>
              <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                {question.options.map(option => (
                  <Button
                    key={option}
                    variant={answers[question.id] === option ? 'default' : 'outline'}
                    onClick={() => handleAnswerChange(question.id, option)}
                    className={cn(
                      "font-body h-auto flex-grow min-w-[120px] py-2.5 px-3 text-sm transition-all duration-150 ease-in-out",
                      answers[question.id] === option 
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-background" 
                        : "hover:bg-accent/10"
                    )}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
        <CardFooter className="flex flex-col items-center pt-6 space-y-3">
          {!allQuestionsAnswered && (
            <p className="text-xs text-muted-foreground font-body">Please answer all questions to proceed.</p>
          )}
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
