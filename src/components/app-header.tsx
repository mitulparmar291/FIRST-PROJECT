'use client';

import { Bell, User, Calendar as CalendarIcon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Calendar } from '@/components/ui/calendar';
import React from 'react';
import { Separator } from '@/components/ui/separator';

// Mock data for holidays and events
const holidayEvents = [
  { date: new Date(2024, 9, 18), title: 'Science Fair', type: 'event' },
  { date: new Date(2024, 9, 25), title: 'National Day', type: 'holiday' },
  { date: new Date(2024, 10, 5), title: 'Parent-Teacher Meeting', type: 'event' },
  { date: new Date(2024, 11, 25), title: 'Christmas Day', type: 'holiday' },
];

const holidays = holidayEvents.filter(e => e.type === 'holiday').map(e => e.date);
const events = holidayEvents.filter(e => e.type === 'event').map(e => e.date);


export function AppHeader() {
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date());
  // Set the initial display month to the current month
  const [displayMonth, setDisplayMonth] = React.useState<Date>(new Date());

  const currentMonthEvents = holidayEvents.filter(event => 
    event.date.getMonth() === displayMonth.getMonth() && 
    event.date.getFullYear() === displayMonth.getFullYear()
  ).sort((a, b) => a.date.getDate() - b.date.getDate());
  
  const footer = (
    <div className="p-4 pt-2">
        <Separator className='mb-2' />
        <h4 className="text-sm font-medium mb-2">Events in {displayMonth.toLocaleString('default', { month: 'long' })}</h4>
        <div className="space-y-2 max-h-32 overflow-y-auto">
          {currentMonthEvents.length > 0 ? currentMonthEvents.map((event, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div className={`w-2 h-2 rounded-full ${event.type === 'holiday' ? 'bg-destructive' : 'bg-primary'}`}></div>
              <span className="font-semibold">{event.date.toLocaleDateString('en-US', { day: 'numeric' })}:</span>
              <span className="flex-1 text-muted-foreground">{event.title}</span>
            </div>
          )) : (
            <p className="text-sm text-muted-foreground">No holidays or events this month.</p>
          )}
        </div>
    </div>
  );

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="hidden font-semibold text-lg md:block">Student Dashboard</h1>
      </div>

      <div className="flex w-full items-center justify-end gap-2">
        <Popover onOpenChange={(open) => { if (open) setDisplayMonth(selectedDate || new Date())}}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <CalendarIcon className="h-5 w-5" />
              <span className="sr-only">Open calendar</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              month={displayMonth}
              onMonthChange={setDisplayMonth}
              modifiers={{ 
                holiday: holidays,
                event: events,
              }}
              modifiersClassNames={{
                holiday: 'border-2 border-destructive rounded-full',
                event: 'border-2 border-primary rounded-full',
              }}
              footer={footer}
            />
          </PopoverContent>
        </Popover>

        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Toggle notifications</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <User className="h-5 w-5" />
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
