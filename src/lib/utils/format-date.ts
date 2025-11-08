import { format, parseISO, formatDistance, formatRelative } from 'date-fns';

/**
 * Generic format using date-fns
 */
export function formatDate(date: Date | string, formatString: string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, formatString);
}

/**
 * Format date to "MMM d, yyyy, hh:mm AM/PM" (using toLocaleString)
 */
export const formatDateTime = (date: string | Date) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

export const formatLocalDateToYMDHM = (date: string | Date) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hour24 = d.getHours();
  const hour12 = hour24 % 12 || 12;
  const min = String(d.getMinutes()).padStart(2, '0');
  const period = hour24 >= 12 ? 'PM' : 'AM';
  return `${year}/${month}/${day}, ${hour12}:${min} ${period}`;
};

/**
 * Format a date to "YYYY-MM-DD"
 */
export const formatLocalDateToYMD = (date: Date | string) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Format a date to "DD/MM/YYYY"
 */
export const formatDateDDMMYYYY = (date: Date | string) => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'dd/MM/yyyy');
};

/**
 * Format a date to long format "MMMM do, yyyy"
 */
export const formatDateLong = (date: Date | string) => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMMM dd, yyyy');
};

/**
 * Relative distance, e.g., "3 days ago"
 */
export const formatDateDistance = (date: Date | string, baseDate: Date = new Date()) => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return formatDistance(d, baseDate, { addSuffix: true });
};

/**
 * Relative date format, e.g., "last Monday at 12:00 PM"
 */
export const formatDateRelative = (date: Date | string, baseDate: Date = new Date()) => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return formatRelative(d, baseDate);
};
// export const formatTimeRemaining = (date: Date | string, baseDate: Date = new Date()): string => {
//   const d = typeof date === 'string' ? new Date(date) : date;
//   let ms = d.getTime() - baseDate.getTime();
//   if (ms <= 0) return '0 minutes left';

//   const totalMinutes = Math.floor(ms / 60000);
//   const days = Math.floor(totalMinutes / 1440);
//   const hours = Math.floor((totalMinutes % 1440) / 60);
//   const minutes = totalMinutes % 60;

//   const parts: string[] = [];
//   if (days) parts.push(`${days} day${days !== 1 ? 's' : ''}`);
//   if (hours) parts.push(`${hours} hour${hours !== 1 ? 's' : ''}`);
//   if (minutes || parts.length === 0) parts.push(`${minutes} minute${minutes !== 1 ? 's' : ''}`);

//   return `${parts.join(', ')} left`;
// };
