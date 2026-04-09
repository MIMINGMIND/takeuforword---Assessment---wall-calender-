export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
}

export function useCalendar() {
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const generateMonthGrid = (year: number, month: number): CalendarDay[] => {
    const days: CalendarDay[] = [];
    const firstDay = new Date(year, month, 1);
    
    // Convert Sunday (0) - Saturday (6) to Monday (0) - Sunday (6)
    let startingDay = (firstDay.getDay() + 6) % 7; 
    
    const prevMonthDays = getDaysInMonth(year, month - 1);
    const today = new Date();
    
    // Previous month padding
    for (let i = 0; i < startingDay; i++) {
        const d = new Date(year, month - 1, prevMonthDays - startingDay + i + 1);
        days.push({
            date: d,
            isCurrentMonth: false,
            isToday: isSameDay(d, today)
        });
    }

    // Current month days
    const currentMonthDays = getDaysInMonth(year, month);
    for (let i = 1; i <= currentMonthDays; i++) {
        const d = new Date(year, month, i);
        days.push({
            date: d,
            isCurrentMonth: true,
            isToday: isSameDay(d, today)
        });
    }

    // Next month padding to fill exactly 6 rows (42 cells) or dynamic rows. 
    // Usually a calendar grid is 42 cells to ensure consistent height, let's do up to 42.
    const totalCells = days.length;
    let remainingCells = 42 - totalCells;
    // Alternative: just fill the last row to 7. 
    // If we want a dynamic height, `(totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7))`
    // Let's do 42 for a fixed calendar size which looks premium and sturdy.
    
    for (let i = 1; i <= remainingCells; i++) {
        const d = new Date(year, month + 1, i);
        days.push({
            date: d,
            isCurrentMonth: false,
            isToday: isSameDay(d, today)
        });
    }

    return days;
  };

  const isSameDay = (date1: Date | null, date2: Date | null) => {
    if (!date1 || !date2) return false;
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  const isDateInRange = (date: Date, start: Date | null, end: Date | null) => {
    if (!start || !end) return false;
    return date > start && date < end;
  };

  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };
  
  const formatDateKey = (date: Date) => {
    // Used for localStorage keys: YYYY-MM-DD
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  return {
    generateMonthGrid,
    isSameDay,
    isDateInRange,
    formatMonthYear,
    formatDateKey
  };
}
