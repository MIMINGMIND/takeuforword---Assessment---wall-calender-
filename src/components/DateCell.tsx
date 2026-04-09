import React from 'react';

interface DateCellProps {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelectedStart: boolean;
  isSelectedEnd: boolean;
  isSelectedRange: boolean;
  onDateClick: (date: Date) => void;
}

export const DateCell: React.FC<DateCellProps> = ({
  date,
  isCurrentMonth,
  isToday,
  isSelectedStart,
  isSelectedEnd,
  isSelectedRange,
  onDateClick,
}) => {
  const day = date.getDate();

  // Base classes for all cells
  let cellClasses = "relative flex h-10 w-full items-center justify-center text-sm transition-all duration-200 cursor-pointer ";
  
  // Outer div styling for range selection background
  let outerClasses = "w-full h-full relative ";

  // Text color based on state
  let textClasses = "";
  if (!isCurrentMonth) {
    textClasses = "text-zinc-400 dark:text-zinc-600";
  } else if (isSelectedStart || isSelectedEnd) {
    textClasses = "text-white font-semibold";
  } else if (isToday) {
    textClasses = "text-sky-600 dark:text-sky-400 font-bold";
  } else {
    textClasses = "text-zinc-800 dark:text-zinc-200";
  }

  // Handle Range Background highlighting
  if (isSelectedRange) {
    outerClasses += "bg-sky-50 dark:bg-sky-900/30 ";
  }
  if (isSelectedStart && isSelectedEnd) {
    // If it's the exact same day for start and end, just normal circle no background extension
  } else if (isSelectedStart) {
    outerClasses += "bg-gradient-to-r from-transparent to-sky-50 dark:to-sky-900/30 ";
  } else if (isSelectedEnd) {
    outerClasses += "bg-gradient-to-l from-transparent to-sky-50 dark:to-sky-900/30 ";
  }

  // Handle Circular Selection styles
  let selectionCircleClasses = "absolute inset-0 flex items-center justify-center rounded-full ";
  if (isSelectedStart || isSelectedEnd) {
    selectionCircleClasses += "bg-sky-500 shadow-md transform scale-100 ";
  } else {
    selectionCircleClasses += "hover:bg-zinc-100 dark:hover:bg-zinc-800 transform scale-95 hover:scale-100 ";
  }

  return (
    <div className={outerClasses} onClick={() => onDateClick(date)}>
      <div className={cellClasses}>
        <div className={selectionCircleClasses}>
          <span className={`z-10 ${textClasses}`}>{day}</span>
        </div>
      </div>
    </div>
  );
};
