import type { ReactNode } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/dashboard/app-sidebar';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { AppLogo } from '@/components/app-logo';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <main className="flex-1 flex flex-col bg-background">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-6 shadow-sm md:hidden">
          <SidebarTrigger />
          <AppLogo showText={false} iconClassName="h-6 w-6" />
        </header>
        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
         {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
