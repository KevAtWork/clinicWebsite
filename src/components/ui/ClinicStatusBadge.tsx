import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface ClinicStatus {
  isOpen: boolean;
  label: string;
}

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

function getISTClinicStatus(now: Date = new Date()): ClinicStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Sun';
  const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const dayIndex = WEEKDAY_NAMES.indexOf(weekdayStr as (typeof WEEKDAY_NAMES)[number]);
  const hour = hourRaw === 24 ? 0 : hourRaw;
  const totalMinutes = hour * 60 + minute;

  const OPEN_TIME = 10 * 60; // 10:00 AM
  const WEEKDAY_CLOSE = 18 * 60 + 30; // 6:30 PM
  const SATURDAY_CLOSE = 14 * 60 + 30; // 2:30 PM

  // Mon–Fri: 10:00 AM – 6:30 PM
  if (dayIndex >= 1 && dayIndex <= 5) {
    if (totalMinutes >= OPEN_TIME && totalMinutes < WEEKDAY_CLOSE) {
      return { isOpen: true, label: 'Open Now · Closes 6:30 PM' };
    }
    if (totalMinutes < OPEN_TIME) {
      return { isOpen: false, label: 'Closed · Opens Today 10:00 AM' };
    }
    const nextDay = dayIndex === 5 ? 'Sat' : WEEKDAY_NAMES[dayIndex + 1];
    return { isOpen: false, label: `Closed · Opens ${nextDay} 10:00 AM` };
  }

  // Saturday: 10:00 AM – 2:30 PM
  if (dayIndex === 6) {
    if (totalMinutes >= OPEN_TIME && totalMinutes < SATURDAY_CLOSE) {
      return { isOpen: true, label: 'Open Now · Closes 2:30 PM' };
    }
    if (totalMinutes < OPEN_TIME) {
      return { isOpen: false, label: 'Closed · Opens Today 10:00 AM' };
    }
    return { isOpen: false, label: 'Closed · Opens Mon 10:00 AM' };
  }

  // Sunday: Closed
  return { isOpen: false, label: 'Closed · Opens Mon 10:00 AM' };
}

interface ClinicStatusBadgeProps {
  className?: string;
}

export const ClinicStatusBadge: React.FC<ClinicStatusBadgeProps> = ({ className }) => {
  const [status, setStatus] = useState<ClinicStatus>(() => getISTClinicStatus());

  useEffect(() => {
    const update = () => setStatus(getISTClinicStatus());
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap',
        status.isOpen
          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
          : 'bg-[#f1f2ec] border-[#d8dbd0] text-[#5c635a]',
        className
      )}
      aria-live="polite"
    >
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full shrink-0',
          status.isOpen ? 'bg-emerald-600 animate-pulse' : 'bg-[#8a9087]'
        )}
        aria-hidden="true"
      />
      <span>{status.label}</span>
    </span>
  );
};

export default ClinicStatusBadge;
