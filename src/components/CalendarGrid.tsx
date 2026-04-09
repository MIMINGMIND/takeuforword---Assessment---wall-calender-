import React from 'react';
import { DateCell } from './DateCell';
import { useCalendar, CalendarDay } from '../hooks/useCalendar';

interface CalendarGridProps {
  currentMonthDate: Date;
  startDate: Date | null;
  endDate: Date | null;
  onDateClick: (date: Date) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  currentMonthDate,
  startDate,
  endDate,
  onDateClick,
  onPrevMonth,
  onNextMonth,
}) => {
  const { generateMonthGrid, isSameDay, isDateInRange, formatMonthYear } = useCalendar();
  
  const days = generateMonthGrid(currentMonthDate.getFullYear(), currentMonthDate.getMonth());
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="flex flex-col w-full max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 px-2">
        <button 
          onClick={onPrevMonth}
          className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <svg className="w-5 h-5 text-zinc-600 dark:text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">
          {formatMonthYear(currentMonthDate)}
        </h2>
        <button 
          onClick={onNextMonth}
          className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <svg className="w-5 h-5 text-zinc-600 dark:text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* WeekDays */}
      <div className="grid grid-cols-7 mb-2">
        {weekdays.map((day) => (
          <div key={day} className="text-center text-xs font-semibold text-zinc-500 tracking-wider">
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-y-2">
        {days.map((dayObj: CalendarDay, index: number) => {
          const isSelectedStart = isSameDay(dayObj.date, startDate);
          const isSelectedEnd = isSameDay(dayObj.date, endDate);
          const isSelectedRange = isDateInRange(dayObj.date, startDate, endDate);

          return (
            <DateCell
              key={index}
              date={dayObj.date}
              isCurrentMonth={dayObj.isCurrentMonth}
              isToday={dayObj.isToday}
              isSelectedStart={isSelectedStart}
              isSelectedEnd={isSelectedEnd}
              isSelectedRange={isSelectedRange}
              onDateClick={onDateClick}
            />
          );
        })}
      </div>
    </div>
  );
};
