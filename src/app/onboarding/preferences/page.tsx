
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Music2, Eye, Gamepad2, Save, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const musicGenres = ['Ambient', 'Classical', 'Lofi Beats', 'Nature Sounds', 'Electronic', 'Instrumental Pop', 'Meditative', 'ASMR Audio'];
const preferredInstruments = ['Piano', 'Strings', 'Guitar (Acoustic)', 'Synthesizer Pads', 'Flute', 'None Specific'];
const moodMusicPreferences = ['Happy/Uplifting', 'Sad/Reflective', 'Calm/Relaxing', 'Focused/Productive'];
const timeOfDayPreferences = ['Morning', 'Afternoon', 'Evening', 'Late Night', 'Anytime'];
const sessionDurations = ['5 minutes', '10 minutes', '15 minutes', 'Flexible'];

export default function PreferencesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [stressLevel, setStressLevel] = useState<string | null>(null);

  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedInstruments, setSelectedInstruments] = useState<string[]>([]);
  const [moodPreference, setMoodPreference] = useState<string>('');
  const [timePreference, setTimePreference] = useState<string>('');
  const [preferredSessionDuration, setPreferredSessionDuration] = useState<string>('');
  const [enjoysVisuals, setEnjoysVisuals] = useState<string>('yes'); 
  const [comfortableWithGames, setComfortableWithGames] = useState<string>('yes'); 
  const [distractedByMultitasking, setDistractedByMultitasking] = useState<string>('sometimes'); 

  useEffect(() => {
    const level = searchParams.get('stressLevel');
    if (level) {
      setStressLevel(level);
    }
  }, [searchParams]);

  const handleCheckboxChange = (setter: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    setter(prev => prev.includes(item) ? prev.filter(g => g !== item) : [...prev, item]);
  };

  const handleSubmit = () => {
    const preferences = {
      selectedGenres,
      selectedInstruments,
      moodPreference,
      timePreference,
      preferredSessionDuration,
      enjoysVisuals,
      comfortableWithGames,
      distractedByMultitasking,
    };
    console.log('Preferences:', preferences, 'Stress Level:', stressLevel);
    
    // Save preferences to localStorage
    localStorage.setItem('userAudioPreferences', JSON.stringify(selectedGenres));
    localStorage.setItem('userSessionDuration', preferredSessionDuration);
    localStorage.setItem('userEnjoysVisuals', enjoysVisuals);
    localStorage.setItem('userComfortableWithGames', comfortableWithGames);
    // Potentially save other preferences too

    let nextRoute = '/onboarding/setup';
    if (stressLevel) {
      nextRoute += `?stressLevel=${encodeURIComponent(stressLevel)}`;
    }
    router.push(nextRoute);
  };

  const isFormValid = () => {
    return selectedGenres.length > 0 && moodPreference && timePreference && preferredSessionDuration && enjoysVisuals && comfortableWithGames && distractedByMultitasking;
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-gradient-to-br from-background via-primary/10 to-accent/10 animate-fade-in">
      <Card className="w-full max-w-2xl shadow-2xl bg-card/90 backdrop-blur-sm">
        <CardHeader className="text-center">
          <Music2 className="mx-auto h-12 w-12 text-primary mb-3" />
          <CardTitle className="font-headline text-3xl">Your Preferences</CardTitle>
          <CardDescription className="font-body">
            Help us tailor CalmWaves to your taste. Your stress level from the assessment: <span className="font-semibold text-primary">{stressLevel || "Calculating..."}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 py-6 px-4 md:px-8 max-h-[70vh] overflow-y-auto">
          {/* Music Taste Survey */}
          <section className="space-y-4 p-4 rounded-lg border bg-background/50 shadow-sm">
            <h3 className="font-headline text-xl text-foreground flex items-center"><Music2 className="mr-2 h-5 w-5 text-accent"/>Music Taste</h3>
            
            <div className="space-y-2">
              <Label className="font-body text-md">Genres you like (select multiple):</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {musicGenres.map(genre => (
                  <div key={genre} className="flex items-center space-x-2">
                    <Checkbox id={`genre-${genre}`} onCheckedChange={() => handleCheckboxChange(setSelectedGenres, genre)} checked={selectedGenres.includes(genre)} />
                    <Label htmlFor={`genre-${genre}`} className="font-body font-normal text-sm cursor-pointer">{genre}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-body text-md">Instruments you prefer (select multiple):</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {preferredInstruments.map(instrument => (
                  <div key={instrument} className="flex items-center space-x-2">
                    <Checkbox id={`instrument-${instrument}`} onCheckedChange={() => handleCheckboxChange(setSelectedInstruments, instrument)} checked={selectedInstruments.includes(instrument)} />
                    <Label htmlFor={`instrument-${instrument}`} className="font-body font-normal text-sm cursor-pointer">{instrument}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-body text-md">Mood-based music preference:</Label>
              <RadioGroup onValueChange={setMoodPreference} value={moodPreference} className="flex flex-wrap gap-3">
                {moodMusicPreferences.map(mood => (
                  <div key={mood} className="flex items-center space-x-2">
                    <RadioGroupItem value={mood} id={`mood-${mood}`} />
                    <Label htmlFor={`mood-${mood}`} className="font-body font-normal text-sm cursor-pointer">{mood}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label className="font-body text-md">Time of day you prefer music for relaxation/focus:</Label>
               <RadioGroup onValueChange={setTimePreference} value={timePreference} className="flex flex-wrap gap-3">
                {timeOfDayPreferences.map(time => (
                  <div key={time} className="flex items-center space-x-2">
                    <RadioGroupItem value={time} id={`time-${time}`} />
                    <Label htmlFor={`time-${time}`} className="font-body font-normal text-sm cursor-pointer">{time}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </section>

          {/* Session Style Preferences */}
          <section className="space-y-4 p-4 rounded-lg border bg-background/50 shadow-sm">
            <h3 className="font-headline text-xl text-foreground flex items-center"><Clock className="mr-2 h-5 w-5 text-accent"/>Session Style</h3>
             <div className="space-y-2">
              <Label className="font-body text-md">How much time would you typically like to dedicate per session?</Label>
              <RadioGroup onValueChange={setPreferredSessionDuration} value={preferredSessionDuration} className="flex flex-wrap gap-3">
                {sessionDurations.map(duration => (
                  <div key={duration} className="flex items-center space-x-2">
                    <RadioGroupItem value={duration} id={`duration-${duration.replace(' ', '-')}`} />
                    <Label htmlFor={`duration-${duration.replace(' ', '-')}`} className="font-body font-normal text-sm cursor-pointer">{duration}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </section>

          {/* Visual & Game Preferences */}
          <section className="space-y-4 p-4 rounded-lg border bg-background/50 shadow-sm">
            <h3 className="font-headline text-xl text-foreground flex items-center"><Eye className="mr-2 h-5 w-5 text-accent"/>Visuals & <Gamepad2 className="ml-1 mr-2 h-5 w-5 text-accent"/>Games</h3>
            
            <div className="space-y-2">
              <Label className="font-body text-md">Do you enjoy satisfying visuals (e.g., ASMR, kinetic sand)?</Label>
              <RadioGroup onValueChange={setEnjoysVisuals} value={enjoysVisuals} className="flex flex-wrap gap-x-4 gap-y-2">
                {['Yes', 'No', 'Sometimes'].map(opt => (
                  <div key={`visuals-${opt}`} className="flex items-center space-x-2">
                    <RadioGroupItem value={opt.toLowerCase()} id={`visuals-${opt.toLowerCase()}`} />
                    <Label htmlFor={`visuals-${opt.toLowerCase()}`} className="font-body font-normal cursor-pointer">{opt}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label className="font-body text-md">Are you comfortable playing focus-enhancing games while listening to music?</Label>
              <RadioGroup onValueChange={setComfortableWithGames} value={comfortableWithGames} className="flex flex-wrap gap-x-4 gap-y-2">
                 {['Yes', 'No', 'Sometimes'].map(opt => (
                  <div key={`games-${opt}`} className="flex items-center space-x-2">
                    <RadioGroupItem value={opt.toLowerCase()} id={`games-${opt.toLowerCase()}`} />
                    <Label htmlFor={`games-${opt.toLowerCase()}`} className="font-body font-normal cursor-pointer">{opt}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label className="font-body text-md">Do you get distracted with multitasking (e.g., music + visuals + games)?</Label>
              <RadioGroup onValueChange={setDistractedByMultitasking} value={distractedByMultitasking} className="flex flex-wrap gap-x-4 gap-y-2">
                 {['Yes, easily', 'No, not really', 'Sometimes'].map(opt => (
                  <div key={`multitask-${opt}`} className="flex items-center space-x-2">
                    <RadioGroupItem value={opt.toLowerCase().replace(/ /g, '_').replace(',', '')} id={`multitask-${opt.toLowerCase().replace(/ /g, '_').replace(',', '')}`} />
                    <Label htmlFor={`multitask-${opt.toLowerCase().replace(/ /g, '_').replace(',', '')}`} className="font-body font-normal cursor-pointer">{opt}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </section>
        </CardContent>
        <CardFooter className="flex justify-center pt-6">
          <Button 
            onClick={handleSubmit} 
            className="w-full max-w-xs bg-primary text-primary-foreground hover:bg-primary/90 font-body text-lg py-3"
            disabled={!isFormValid()} 
          >
            <Save className="mr-2 h-5 w-5" />
            Save Preferences & Continue
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
    
