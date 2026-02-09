'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, BarChart, MessageSquare, GraduationCap, School, User, UserCheck, BookMarked, CalendarDays, ReceiptIndianRupee } from 'lucide-react';
import React from 'react';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Logo } from './logo';
import { Button } from './ui/button';

const teacherNavItems = [
  { href: '/dashboard', icon: Home, label: 'Teacher View' },
  { href: '/students', icon: Users, label: 'Students' },
  { href: '/teachers', icon: School, label: 'Teachers' },
  { href: '/reports', icon: BarChart, label: 'Reports' },
  { href: '/lecture-scheduler', icon: BookMarked, label: 'Scheduler' },
  { href: '/attendance', icon: UserCheck, label: 'Attendance' },
];

const studentNavItems = [
    { href: '/student-dashboard', icon: User, label: 'Student View' },
];

const sharedNavItems = [
    { href: '/messages', icon: MessageSquare, label: 'Messages' },
    { href: '/meetings', icon: CalendarDays, label: 'Meetings' },
    { href: '/fees', icon: ReceiptIndianRupee, label: 'Fees' },
]

export function AppSidebar() {
  const pathname = usePathname();
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; 
  }
  
  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <p className="text-xs text-muted-foreground px-4 mb-2 font-semibold uppercase">Student</p>
        <SidebarMenu>
          {studentNavItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarSeparator className="my-4" />
        <p className="text-xs text-muted-foreground px-4 mb-2 font-semibold uppercase">Teacher / Admin</p>
        <SidebarMenu>
          {teacherNavItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarSeparator className="my-4" />
         <SidebarMenu>
          {sharedNavItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <Button variant="outline">
            <GraduationCap className="mr-2 h-4 w-4" />
            Upgrade Plan
         </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
