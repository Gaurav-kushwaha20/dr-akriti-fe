import {
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  isBefore,
  parseISO,
} from 'date-fns';

export const formatTimeRemainingColored = (date: Date | string, baseDate: Date = new Date()) => {
  const targetDate = typeof date === 'string' ? parseISO(date) : date;
  const isPast = isBefore(targetDate, baseDate);

  const days = Math.abs(differenceInDays(targetDate, baseDate));
  const hours = Math.abs(differenceInHours(targetDate, baseDate) % 24);
  const minutes = Math.abs(differenceInMinutes(targetDate, baseDate) % 60);

  const parts: string[] = [];
  if (days) parts.push(`${days} day${days !== 1 ? 's' : ''}`);
  if (hours) parts.push(`${hours} hour${hours !== 1 ? 's' : ''}`);
  if (minutes || parts.length === 0) parts.push(`${minutes} minute${minutes !== 1 ? 's' : ''}`);

  const formatted = `${parts.join(', ')} ${isPast ? 'ago' : 'left'}`;

  // Color logic
  let colorClass = 'text-green-500';
  if (isPast) colorClass = 'text-gray-400';
  else if (days < 2) colorClass = 'text-red-500';
  else if (days < 7) colorClass = 'text-purple-500';

  return <span className={colorClass}>{formatted}</span>;
};
