
"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Music, Smile, BarChart2, Eye, Settings, LogOut, UserCircle2, Sun, Moon } from 'lucide-react';
import { AppLogo } from '@/components/app-logo';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
  useSidebar,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from '../ui/button';
import { useEffect, useState } from 'react';
import Image from 'next/image'; // Import next/image

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/dashboard/music', label: 'Music Therapy', icon: Music },
  { href: '/dashboard/mood', label: 'Mood Tools', icon: Smile },
  { href: '/dashboard/visuals', label: 'Visual Calm', icon: Eye },
  { href: '/dashboard/journey', label: 'My Mood Journey', icon: BarChart2 },
];

const settingsItem = { href: '/dashboard/settings', label: 'Settings', icon: Settings };

export function AppSidebar() {
  const pathname = usePathname();
  const { state: sidebarState } = useSidebar(); 
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [displayName, setDisplayName] = useState('User Name');
  const [displayEmail, setDisplayEmail] = useState('user@example.com'); // Assuming email doesn't change often from settings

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
    if (storedName) {
      setDisplayName(storedName);
    }
    // Add email if it were stored, for now it's static.

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'theme') {
        const newTheme = event.newValue;
        if (newTheme === 'dark') {
          document.documentElement.classList.add('dark');
          setIsDarkMode(true);
        } else {
          document.documentElement.classList.remove('dark');
          setIsDarkMode(false);
        }
      }
      if (event.key === 'userName' && event.newValue) {
        setDisplayName(event.newValue);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const toggleTheme = () => {
    const newIsDarkMode = !isDarkMode;
    if (newIsDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    setIsDarkMode(newIsDarkMode);
     // Dispatch a storage event so other components (like settings page) can react
    window.dispatchEvent(new StorageEvent('storage', { key: 'theme', newValue: newIsDarkMode ? 'dark' : 'light' }));
  };

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left">
      <SidebarHeader className="p-4">
        <AppLogo showText={true} />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter className="p-2 space-y-2">
        <SidebarMenu>
           <SidebarMenuItem>
             <SidebarMenuButton 
                onClick={toggleTheme}
                tooltip={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                className="w-full"
              >
                {isDarkMode ? <Sun /> : <Moon />}
                <span>{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
              </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href={settingsItem.href}>
              <SidebarMenuButton 
                isActive={pathname === settingsItem.href}
                tooltip={settingsItem.label}
                className="w-full"
              >
                <settingsItem.icon />
                <span>{settingsItem.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
        
        <div className="flex items-center gap-2 p-2 rounded-md hover:bg-sidebar-accent group-data-[collapsible=icon]:justify-center">
          <Avatar className="h-8 w-8">
            {/* Using next/image for AvatarImage component if src is external */}
            <AvatarImage asChild>
                <Image 
                    src="https://source.unsplash.com/random/40x40/?avatar,user" 
                    alt="User Avatar"
                    width={40} 
                    height={40}
                    data-ai-hint="avatar user" 
                />
            </AvatarImage>
            <AvatarFallback>
              <UserCircle2 />
            </AvatarFallback>
          </Avatar>
          <div className="flex-col group-data-[collapsible=icon]:hidden">
            <p className="text-sm font-medium text-sidebar-foreground">{displayName}</p>
            <p className="text-xs text-sidebar-foreground/70">{displayEmail}</p>
          </div>
        </div>
        <Link href="/" passHref>
          <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:justify-center">
              <LogOut className="mr-2 h-4 w-4 group-data-[collapsible=icon]:mr-0" />
              <span className="group-data-[collapsible=icon]:hidden">Logout</span>
          </Button>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
    
