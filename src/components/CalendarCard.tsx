'use client';

import React, { useState } from 'react';
import { HeroImage } from './HeroImage';
import { CalendarGrid } from './CalendarGrid';
import { NotesPanel } from './NotesPanel';
import { SpiralBinding } from './SpiralBinding';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const CalendarCard: React.FC = () => {
  const [currentMonthDate, setCurrentMonthDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  
  const [notesData, setNotesData] = useLocalStorage<Record<string, string>>('wall_calendar_notes', {});

  const handlePrevMonth = () => {
    setCurrentMonthDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonthDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleDateClick = (clickedDate: Date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(clickedDate);
      setEndDate(null);
    } else {
      if (clickedDate < startDate) {
        setStartDate(clickedDate);
      } else {
        setEndDate(clickedDate);
      }
    }
  };

  const handleSaveNote = (key: string, note: string) => {
    setNotesData(prev => ({ ...prev, [key]: note }));
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-[2rem] bg-white dark:bg-zinc-950 shadow-[0_20px_50px_rgba(0,0,0,0.2)] mt-8">
      {/* Physical Spiral Binding */}
      <SpiralBinding />
      
      {/* Page Content wrapped in animation key */}
      <div 
        key={currentMonthDate.toISOString()}
        className="flex flex-col w-full h-auto min-h-[600px] md:min-h-[800px] overflow-hidden rounded-[2rem] border border-zinc-200 dark:border-zinc-800 animate-flip-down bg-white dark:bg-zinc-950"
      >
        {/* Top Half: Hero Image */}
        <div className="w-full flex-none z-10">
          <HeroImage currentMonthDate={currentMonthDate} />
        </div>

        {/* Bottom Half: Content Split (Notes Left, Grid Right) */}
        <div className="flex flex-col md:flex-row flex-1 bg-white dark:bg-zinc-950">
          
          {/* Notes Panel (Left) */}
          <div className="w-full md:w-1/3 flex-col border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 p-4">
            <NotesPanel 
              startDate={startDate}
              endDate={endDate}
              notesData={notesData}
              onSaveNote={handleSaveNote}
            />
          </div>

          {/* Calendar Grid (Right) */}
          <div className="w-full md:w-2/3 p-6 md:p-10 flex flex-col justify-center bg-zinc-50 dark:bg-zinc-900/10">
            <CalendarGrid 
              currentMonthDate={currentMonthDate}
              startDate={startDate}
              endDate={endDate}
              onDateClick={handleDateClick}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />
          </div>
          
        </div>
      </div>
    </div>
  );
};
