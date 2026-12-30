import type { Booking, QuickEnquiry } from '../types/gym';

const BOOKINGS_KEY = 'aakhada_gym_bookings_v1';
const ENQUIRIES_KEY = 'aakhada_gym_enquiries_v1';

/** Safely read scheduled bookings from localStorage. */
export function loadBookings(): Booking[] {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Booking[]) : [];
  } catch {
    return [];
  }
}

/** Safely persist scheduled bookings to localStorage. */
export function saveBookings(bookings: Booking[]): void {
  try {
    window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota or privacy-mode restrictions gracefully.
  }
}

/** Safely append a quick contact enquiry to localStorage. */
export function saveEnquiry(enquiry: QuickEnquiry): void {
  try {
    const raw = window.localStorage.getItem(ENQUIRIES_KEY);
    const existing: QuickEnquiry[] = raw ? (JSON.parse(raw) as QuickEnquiry[]) : [];
    const next = Array.isArray(existing) ? [enquiry, ...existing] : [enquiry];
    window.localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage restrictions gracefully.
  }
}

/** Generate a readable booking reference code like AKH-482910. */
export function generateBookingRef(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `AKH-${num}`;
}

/** Format a local Date object to YYYY-MM-DD without UTC timezone drift. */
export function formatISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Format an ISO YYYY-MM-DD date string into a readable label (e.g. "Thu, 31 Dec 2026"). */
export function formatDisplayDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export interface CalendarDay {
  iso: string;
  dayNumber: number;
  dayName: string;
  monthLabel: string;
  isToday: boolean;
}

/** Generate the next `count` upcoming days starting from today for the visit picker. */
export function getUpcomingDates(count = 14): CalendarDay[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return Array.from({ length: count }, (_, idx) => {
    const d = new Date(today);
    d.setDate(today.getDate() + idx);
    return {
      iso: formatISODate(d),
      dayNumber: d.getDate(),
      dayName: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      monthLabel: d.toLocaleDateString('en-IN', {
        month: 'short',
        year: 'numeric',
      }),
      isToday: idx === 0,
    };
  });
}
