export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay(); // 0 is Sunday, 1 is Monday...
}

export function isSameDay(d1: Date | null, d2: Date | null): boolean {
  if (!d1 || !d2) return false;
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

export function isBefore(d1: Date, d2: Date): boolean {
  return new Date(d1.getFullYear(), d1.getMonth(), d1.getDate()).getTime() < 
         new Date(d2.getFullYear(), d2.getMonth(), d2.getDate()).getTime();
}

export function isAfter(d1: Date, d2: Date): boolean {
  return isBefore(d2, d1);
}

export function isBetween(d: Date, start: Date, end: Date): boolean {
  const dTime = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const sTime = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
  const eTime = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
  
  if (sTime <= eTime) {
    return dTime >= sTime && dTime <= eTime;
  } else {
    return dTime >= eTime && dTime <= sTime; // In case start is after end
  }
}

export function formatDateString(d: Date | null): string {
  if (!d) return '';
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const WEEKDAY_NAMES_SHORT = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
