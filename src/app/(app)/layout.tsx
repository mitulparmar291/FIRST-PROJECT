'use client';

import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import React from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; 
  }
  
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background relative overflow-hidden font-sans">
        {/* Decorative Background Elements for Style */}
        <div className="absolute top-[-5%] left-[-5%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-[30%] right-[10%] w-[20%] h-[20%] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        
        <AppSidebar />
        <SidebarInset className="bg-transparent border-l border-white/10">
            <div className="flex flex-col flex-1 relative z-10">
                <AppHeader />
                <div className="flex-1 p-4 md:p-6 lg:p-8 backdrop-blur-[2px]">
                    <div className="max-w-7xl mx-auto h-full">
                        {children}
                    </div>
                </div>
            </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
