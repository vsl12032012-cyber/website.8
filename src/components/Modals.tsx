import { useEffect } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, GYM_INFO, LEGAL_CONTENT, NAV_ITEMS } from '../data/gymData';
import type { Booking, LegalDocType } from '../types/gym';
import { formatDisplayDate } from '../utils/storage';
import { SafeImage } from './SafeImage';

/* ============================================================================
 * Mobile Navigation Drawer
 * ============================================================================ */
interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavDrawer({ isOpen, onClose }: MobileNavDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-nav-title"
    >
      <div
        className="absolute inset-0 bg-surface/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-72 max-w-[85vw] h-full bg-surface-container border-l border-outline-variant p-6 flex flex-col justify-between">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between border-b border-outline-variant pb-4">
            <span
              id="mobile-nav-title"
              className="font-display text-2xl tracking-wider text-on-surface"
            >
              {GYM_INFO.name}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-9 h-9 rounded-full border border-outline flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="rounded-md px-3 py-2.5 text-base font-semibold text-on-surface hover:bg-surface-container-high hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <a
          href="#booking"
          onClick={onClose}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary py-3 px-4 font-label text-label-sm uppercase hover:brightness-95 transition"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>Book a Visit</span>
        </a>
      </aside>
    </div>
  );
}

/* ============================================================================
 * Booking Confirmation Modal
 * ============================================================================ */
interface BookingConfirmModalProps {
  booking: Booking | null;
  onClose: () => void;
  onCancelBooking: (id: string) => void;
}

export function BookingConfirmModal({
  booking,
  onClose,
  onCancelBooking,
}: BookingConfirmModalProps) {
  useEffect(() => {
    if (!booking) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [booking, onClose]);

  if (!booking) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div
        className="absolute inset-0 bg-surface/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md rounded-lg border border-outline bg-surface-container p-6 flex flex-col gap-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-success/15 border border-success/40 flex items-center justify-center shrink-0">
              <CheckCircle2
                className="w-6 h-6 text-success"
                aria-hidden="true"
              />
            </div>
            <div>
              <h3
                id="confirm-modal-title"
                className="font-headline text-headline-md text-on-surface uppercase tracking-wide"
              >
                Visit Confirmed!
              </h3>
              <p className="text-body-sm text-on-surface-variant">
                Booking Reference Ready
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close confirmation dialog"
            className="w-8 h-8 rounded-full border border-outline flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-md border border-outline-variant bg-surface-container-low p-4 flex flex-col gap-2.5 text-body-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface-variant">Reference ID</span>
            <span className="font-bold text-primary tabular-nums">
              {booking.id}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface-variant">Visitor</span>
            <span className="font-semibold text-on-surface text-right">
              {booking.fullName}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface-variant">Date &amp; Slot</span>
            <span className="font-semibold text-on-surface tabular-nums text-right">
              {formatDisplayDate(booking.date)} • {booking.timeSlot} IST
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface-variant">Purpose</span>
            <span className="font-semibold text-on-surface text-right">
              {booking.purpose}
            </span>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={() => onCancelBooking(booking.id)}
            className="w-full sm:w-auto rounded-full border border-error/50 px-5 py-2.5 font-label text-label-sm uppercase text-error hover:bg-error/10 transition cursor-pointer"
          >
            Cancel Visit
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-sm uppercase hover:brightness-95 transition cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * Gallery Full-Screen Lightbox
 * ============================================================================ */
interface GalleryLightboxProps {
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function GalleryLightbox({
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex(
          (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, onClose, onChangeIndex]);

  if (activeIndex === null) return null;
  const item = GALLERY_ITEMS[activeIndex];
  if (!item) return null;

  const handlePrev = () => {
    onChangeIndex(
      (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % GALLERY_ITEMS.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
    >
      <div
        className="absolute inset-0 bg-surface/95 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-5xl flex flex-col gap-4">
        <div className="flex items-center justify-between text-on-surface">
          <span className="font-label text-label-sm uppercase tracking-wider text-primary tabular-nums">
            {activeIndex + 1} / {GALLERY_ITEMS.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo preview"
            className="w-10 h-10 rounded-full border border-outline bg-surface-container flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative rounded-lg overflow-hidden border border-outline-variant bg-surface-container-low aspect-[16/10] flex items-center justify-center">
          <SafeImage
            src={item.imageUrl}
            alt={item.alt}
            loading="eager"
            className="w-full h-full object-contain"
          />

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/80 border border-outline flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/80 border border-outline flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-center font-body text-body-md text-on-surface">
          {item.caption}
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
 * Legal Info Modal (Privacy Policy / Terms & Conditions)
 * ============================================================================ */
interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;
  const doc = LEGAL_CONTENT[docType];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="absolute inset-0 bg-surface/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg rounded-lg border border-outline bg-surface-container p-6 flex flex-col gap-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-outline-variant pb-3">
          <h3
            id="legal-modal-title"
            className="font-headline text-headline-md text-on-surface uppercase tracking-wide"
          >
            {doc.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="w-8 h-8 rounded-full border border-outline flex items-center justify-center text-on-surface-variant hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-3 text-body-md text-on-surface-variant leading-relaxed">
          {doc.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-primary text-on-primary px-6 py-2 font-label text-label-sm uppercase hover:brightness-95 transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
