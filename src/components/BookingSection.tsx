import { useMemo, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Mail,
  Phone,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { TIME_SLOTS, VISIT_PURPOSES } from '../data/gymData';
import type { Booking, BookingStatus } from '../types/gym';
import {
  formatDisplayDate,
  generateBookingRef,
  getUpcomingDates,
} from '../utils/storage';

interface BookingSectionProps {
  bookings: Booking[];
  selectedPurpose: string;
  onPurposeChange: (purpose: string) => void;
  onCreateBooking: (booking: Booking) => void;
  onUpdateStatus: (id: string, status: BookingStatus) => void;
}

interface FormErrors {
  slot?: string;
  fullName?: string;
  phone?: string;
}

const STATUS_BADGE: Record<BookingStatus, { label: string; className: string }> = {
  pending: {
    label: 'Pending',
    className: 'bg-warning/15 text-warning border border-warning/40',
  },
  confirmed: {
    label: 'Confirmed',
    className: 'bg-success/15 text-success border border-success/40',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-error/15 text-error border border-error/40',
  },
};

/**
 * Online Free Gym Visit Booking workflow featuring:
 * - 14-day interactive date selector
 * - IST time slots with automatic double-booking prevention
 * - Validated visitor details form
 * - Collapsible Admin Booking View to confirm or cancel/release slots
 */
export function BookingSection({
  bookings,
  selectedPurpose,
  onPurposeChange,
  onCreateBooking,
  onUpdateStatus,
}: BookingSectionProps) {
  const calendarDays = useMemo(() => getUpcomingDates(14), []);
  const [selectedDate, setSelectedDate] = useState<string>(
    calendarDays[0]?.iso ?? ''
  );
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  const activeBookings = useMemo(
    () => bookings.filter((b) => b.status !== 'cancelled'),
    [bookings]
  );

  // Set of already-booked slots for the currently selected date (non-cancelled)
  const bookedSlotsForDate = useMemo(() => {
    const set = new Set<string>();
    for (const b of bookings) {
      if (b.date === selectedDate && b.status !== 'cancelled') {
        set.add(b.timeSlot);
      }
    }
    return set;
  }, [bookings, selectedDate]);

  const monthHeader = useMemo(() => {
    const current = calendarDays.find((d) => d.iso === selectedDate);
    return current?.monthLabel ?? calendarDays[0]?.monthLabel ?? '';
  }, [calendarDays, selectedDate]);

  const handleSelectDate = (iso: string) => {
    setSelectedDate(iso);
    setSelectedSlot('');
    setErrors((prev) => ({ ...prev, slot: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    const cleanPhone = phone.replace(/\D/g, '');

    if (!selectedSlot || bookedSlotsForDate.has(selectedSlot)) {
      nextErrors.slot = 'Please select an available time slot.';
    }
    if (!fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (cleanPhone.length !== 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const newBooking: Booking = {
      id: generateBookingRef(),
      date: selectedDate,
      timeSlot: selectedSlot,
      fullName: fullName.trim(),
      phone: cleanPhone,
      email: email.trim() || undefined,
      purpose: selectedPurpose,
      message: message.trim() || undefined,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    onCreateBooking(newBooking);

    // Clear form after booking
    setSelectedSlot('');
    setFullName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  return (
    <section
      id="booking"
      className="bg-surface-container-low pb-16 md:pb-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
        <div className="bg-surface-container border border-outline-variant rounded-lg p-5 sm:p-8 flex flex-col gap-8">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant pb-5">
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-headline-md md:text-4xl text-on-surface uppercase tracking-wide">
                Book a Free Gym Visit
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Select a date and available time slot. Double-booking is
                automatically prevented.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsAdminOpen((open) => !open)}
              aria-expanded={isAdminOpen}
              className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container-high px-4 py-2 font-label text-label-sm uppercase text-on-surface hover:border-primary hover:text-primary transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="tabular-nums">
                Admin Booking View ({activeBookings.length})
              </span>
              {isAdminOpen ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Two-Column Booking Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Date Calendar + Time Slots */}
            <div className="lg:col-span-6 flex flex-col gap-7">
              {/* 1. Date Picker */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-title text-base font-bold text-on-surface">
                    1. Select Visit Date
                  </span>
                  <span className="font-label text-label-sm uppercase text-primary tabular-nums">
                    {monthHeader}
                  </span>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                  {calendarDays.map((day) => {
                    const isSelected = day.iso === selectedDate;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        onClick={() => handleSelectDate(day.iso)}
                        aria-pressed={isSelected}
                        className={`rounded-md p-2.5 border flex flex-col items-center justify-center gap-0.5 transition cursor-pointer ${
                          isSelected
                            ? 'bg-primary text-on-primary border-primary font-bold'
                            : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-primary/70'
                        }`}
                      >
                        <span
                          className={`text-[10px] uppercase tracking-wider ${
                            isSelected
                              ? 'text-on-primary/80'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {day.isToday ? 'Today' : day.dayName}
                        </span>
                        <span className="text-lg font-bold leading-none tabular-nums">
                          {day.dayNumber}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Time Slots */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-title text-base font-bold text-on-surface">
                    2. Select Time Slot
                  </span>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    IST
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const isBooked = bookedSlotsForDate.has(slot);
                    const isSelected = selectedSlot === slot && !isBooked;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isBooked}
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedSlot(slot);
                          setErrors((prev) => ({ ...prev, slot: undefined }));
                        }}
                        className={`rounded-md px-3 py-3 text-body-sm font-semibold border transition tabular-nums whitespace-nowrap ${
                          isBooked
                            ? 'bg-surface-container-low border-outline-variant text-on-surface-variant/50 line-through cursor-not-allowed'
                            : isSelected
                              ? 'bg-primary text-on-primary border-primary cursor-pointer'
                              : 'bg-surface-container-low border-outline text-on-surface hover:border-primary hover:text-primary cursor-pointer'
                        }`}
                      >
                        {slot}
                        {isBooked ? ' (Booked)' : ''}
                      </button>
                    );
                  })}
                </div>

                {errors.slot ? (
                  <p className="text-body-sm text-error" role="alert">
                    {errors.slot}
                  </p>
                ) : null}
              </div>
            </div>

            {/* Right: Visitor Details Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-6 flex flex-col gap-4 bg-surface-container-low border border-outline-variant rounded-md p-5 sm:p-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-name"
                    className="font-label text-label-sm uppercase text-on-surface-variant"
                  >
                    Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder="Enter your full name"
                    className="w-full rounded-md bg-surface-container border border-outline px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
                  />
                  {errors.fullName ? (
                    <p className="text-body-sm text-error" role="alert">
                      {errors.fullName}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-phone"
                    className="font-label text-label-sm uppercase text-on-surface-variant"
                  >
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone
                      className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      maxLength={10}
                      value={phone}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setPhone(digits);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-md bg-surface-container border border-outline pl-10 pr-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 tabular-nums focus:border-primary focus:outline-none"
                    />
                  </div>
                  {errors.phone ? (
                    <p className="text-body-sm text-error" role="alert">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-email"
                    className="font-label text-label-sm uppercase text-on-surface-variant"
                  >
                    Email Address (Optional)
                  </label>
                  <div className="relative">
                    <Mail
                      className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-md bg-surface-container border border-outline pl-10 pr-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-purpose"
                    className="font-label text-label-sm uppercase text-on-surface-variant"
                  >
                    Purpose of Visit
                  </label>
                  <select
                    id="booking-purpose"
                    value={selectedPurpose}
                    onChange={(e) => onPurposeChange(e.target.value)}
                    className="w-full rounded-md bg-surface-container border border-outline px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                  >
                    {VISIT_PURPOSES.map((purpose) => (
                      <option key={purpose} value={purpose}>
                        {purpose}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-message"
                  className="font-label text-label-sm uppercase text-on-surface-variant"
                >
                  Additional Message
                </label>
                <textarea
                  id="booking-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share any goals, preferred trainer time, or questions..."
                  className="w-full rounded-md bg-surface-container border border-outline px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none resize-none"
                />
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <p className="text-body-sm text-on-surface-variant tabular-nums">
                  {selectedSlot
                    ? `Selected: ${formatDisplayDate(selectedDate)} at ${selectedSlot} IST`
                    : 'Instant slot reservation • No payment required'}
                </p>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary py-3 px-6 font-label text-label-lg uppercase hover:brightness-95 transition cursor-pointer whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Confirm My Visit</span>
                </button>
              </div>
            </form>
          </div>

          {/* Collapsible Admin Booking Management Panel */}
          {isAdminOpen ? (
            <div className="border-t border-outline-variant pt-6 flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-title text-title-lg text-on-surface">
                    Admin Booking Management
                  </h4>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Manage scheduled gym visits, confirm attendance, or cancel
                    to release time slots.
                  </p>
                </div>
                <span className="font-label text-label-sm uppercase text-primary tabular-nums">
                  {bookings.length} Total Record{bookings.length === 1 ? '' : 's'}
                </span>
              </div>

              {bookings.length === 0 ? (
                <div className="rounded-md border border-outline-variant bg-surface-container-low p-6 text-center text-body-md text-on-surface-variant">
                  No visits booked yet. Submit the form above to test instant
                  slot reservation and double-booking prevention.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {bookings.map((booking) => {
                    const badge = STATUS_BADGE[booking.status];
                    return (
                      <div
                        key={booking.id}
                        className="rounded-md border border-outline-variant bg-surface-container-low p-4 flex flex-col justify-between gap-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex flex-col gap-0.5 min-w-0">
                            <span className="font-label text-label-sm text-primary tabular-nums">
                              {booking.id}
                            </span>
                            <h5 className="font-title text-base font-bold text-on-surface truncate">
                              {booking.fullName}
                            </h5>
                            <p className="text-body-sm text-on-surface-variant tabular-nums">
                              {formatDisplayDate(booking.date)} •{' '}
                              {booking.timeSlot} IST
                            </p>
                            <p className="text-body-sm text-on-surface-variant tabular-nums">
                              {booking.phone} • {booking.purpose}
                            </p>
                            {booking.message ? (
                              <p className="text-body-sm text-on-surface-variant/80 italic pt-1">
                                &ldquo;{booking.message}&rdquo;
                              </p>
                            ) : null}
                          </div>

                          <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider shrink-0 ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                        </div>

                        {booking.status !== 'cancelled' ? (
                          <div className="flex items-center gap-2 pt-2 border-t border-outline-variant">
                            {booking.status !== 'confirmed' ? (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateStatus(booking.id, 'confirmed')
                                }
                                className="inline-flex items-center gap-1.5 rounded-full bg-success text-on-success px-3.5 py-1.5 font-label text-[11px] uppercase hover:brightness-95 transition cursor-pointer"
                              >
                                <CheckCircle2
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                                <span>Confirm</span>
                              </button>
                            ) : null}

                            <button
                              type="button"
                              onClick={() =>
                                onUpdateStatus(booking.id, 'cancelled')
                              }
                              className="inline-flex items-center gap-1.5 rounded-full border border-error/50 text-error px-3.5 py-1.5 font-label text-[11px] uppercase hover:bg-error/10 transition cursor-pointer"
                            >
                              <Trash2
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                              <span>Cancel Slot</span>
                            </button>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
