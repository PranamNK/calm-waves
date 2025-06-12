
'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserCog, Palette, Languages, Bell, ShieldQuestion, LogOut, Trash2, MessageSquare, Camera, UserCircle2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import Image from 'next/image'; // Import next/image

export default function SettingsPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [userName, setUserName] = useState('User Name');
  const [email, setEmail] = useState('user@example.com'); // Placeholder
  const { toast } = useToast();

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDarkMode(false);
    }

    const storedName = localStorage.getItem('userName');
    if (storedName) setUserName(storedName);
    
    // In a real app, email would likely be fetched from an auth context
    // For now, it remains a placeholder.
  }, []);

  const toggleTheme = (checked: boolean) => {
    if (checked) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    }
     // Dispatch a storage event so other components (like sidebar) can react
    window.dispatchEvent(new StorageEvent('storage', { key: 'theme', newValue: checked ? 'dark' : 'light' }));
  };

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserName(event.target.value);
  };

  const handleSaveChanges = () => {
    localStorage.setItem('userName', userName);
    // Dispatch a storage event so other components (like sidebar) can react
    window.dispatchEvent(new StorageEvent('storage', { key: 'userName', newValue: userName }));
    toast({
      title: "Changes Saved (Locally)",
      description: "Your name has been updated. You should see this change reflected in the sidebar.",
    });
  };
  
  const handleChangePicture = () => {
    toast({
      title: "Feature Coming Soon!",
      description: "Profile picture uploading will be available in a future update.",
    });
  };

  return (
    <div className="space-y-10 max-w-3xl mx-auto animate-fade-in">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl font-semibold flex items-center">
          <UserCog className="mr-3 h-10 w-10 text-primary" />
          Account Settings
        </h1>
        <p className="text-muted-foreground font-body">
          Manage your preferences, account details, and app settings to personalize your CalmWaves experience.
        </p>
      </header>

      {/* Profile Settings */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl">Profile</CardTitle>
          <CardDescription className="font-body">Update your personal information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20">
              <AvatarImage asChild>
                <Image 
                    src="https://placehold.co/100x100.png" 
                    alt="User Avatar"
                    width={100} 
                    height={100}
                    data-ai-hint="avatar person" 
                />
              </AvatarImage>
              <AvatarFallback>
                <UserCircle2 className="h-10 w-10" />
              </AvatarFallback>
            </Avatar>
            <Button variant="outline" onClick={handleChangePicture}>
              <Camera className="mr-2 h-4 w-4" />
              Change Picture
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="font-body">Name</Label>
              <Input id="name" value={userName} onChange={handleNameChange} placeholder="Your Name" className="font-body" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="font-body">Email</Label>
              <Input id="email" type="email" value={email} placeholder="your.email@example.com" disabled className="font-body bg-muted/50" />
               <p className="text-xs text-muted-foreground font-body">Email address cannot be changed here. It is tied to your login.</p>
            </div>
          </div>
          <Button onClick={handleSaveChanges} className="bg-accent text-accent-foreground hover:bg-accent/90">Save Changes</Button>
        </CardContent>
      </Card>

      {/* Appearance & Language */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl">Appearance & Language</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between space-x-4 p-4 border rounded-lg">
            <div className="space-y-1">
              <Label htmlFor="theme" className="font-body flex items-center"><Palette className="mr-2 h-4 w-4 text-muted-foreground" />App Theme</Label>
              <p className="text-xs text-muted-foreground font-body">Choose between light or dark mode.</p>
            </div>
            <Switch 
              id="theme" 
              aria-label="Toggle theme"
              checked={isDarkMode}
              onCheckedChange={toggleTheme}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="language" className="font-body flex items-center"><Languages className="mr-2 h-4 w-4 text-muted-foreground" />Language</Label>
            <Select defaultValue="en">
              <SelectTrigger id="language" className="w-full md:w-[200px] font-body">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en" className="font-body">English</SelectItem>
                <SelectItem value="es" className="font-body">Español (Placeholder)</SelectItem>
                <SelectItem value="fr" className="font-body">Français (Placeholder)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Audio & Notifications */}
       <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl">Audio & Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="audioQuality" className="font-body flex items-center"><Bell className="mr-2 h-4 w-4 text-muted-foreground" />Audio Quality</Label>
                <Select defaultValue="high">
                <SelectTrigger id="audioQuality" className="w-full md:w-[200px] font-body">
                    <SelectValue placeholder="Select audio quality" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="standard" className="font-body">Standard</SelectItem>
                    <SelectItem value="high" className="font-body">High</SelectItem>
                    <SelectItem value="lossless" className="font-body">Lossless (Premium)</SelectItem>
                </SelectContent>
                </Select>
            </div>
             <div className="flex items-center justify-between space-x-4 p-4 border rounded-lg">
                <div className="space-y-1">
                <Label htmlFor="notifications" className="font-body">Enable Notifications</Label>
                <p className="text-xs text-muted-foreground font-body">Receive reminders for mood check-ins and new content.</p>
                </div>
                <Switch id="notifications" defaultChecked aria-label="Toggle notifications" />
            </div>
        </CardContent>
      </Card>

      {/* Support & Data */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl">Support & Data</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start font-body text-muted-foreground hover:text-accent-foreground">
                <MessageSquare className="mr-2 h-4 w-4"/> Feedback & Contact Support
            </Button>
             <Button variant="outline" className="w-full justify-start font-body text-muted-foreground hover:text-accent-foreground">
                <ShieldQuestion className="mr-2 h-4 w-4"/> Privacy Policy & Terms
            </Button>
            <Separator className="my-4" />
            <Button variant="destructive" className="w-full justify-start font-body">
                <Trash2 className="mr-2 h-4 w-4"/> Delete Account & Data
            </Button>
            <p className="text-xs text-destructive/80 font-body text-center">This action is irreversible and will permanently delete all your data.</p>
        </CardContent>
      </Card>

      <div className="text-center">
        <Button variant="ghost" className="font-body text-muted-foreground hover:text-primary">
          <LogOut className="mr-2 h-4 w-4" /> Log Out
        </Button>
      </div>
    </div>
  );
}
    
