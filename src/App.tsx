import { useEffect, useState } from 'react';
import { ArrowUp, Calendar, Phone } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MembershipSection } from './components/MembershipSection';
import {
  BookingConfirmModal,
  GalleryLightbox,
  LegalModal,
  MobileNavDrawer,
} from './components/Modals';
import { GYM_INFO, VISIT_PURPOSES } from './data/gymData';
import type {
  Booking,
  BookingStatus,
  LegalDocType,
  MembershipPlan,
} from './types/gym';
import { loadBookings, saveBookings } from './utils/storage';

/**
 * Root single-page application for Aakhada Gym — Shivpuri, Patna.
 * Coordinates booking persistence (localStorage), plan pre-selection,
 * mobile navigation drawer, lightbox gallery, and confirmation/legal modals.
 */
export default function App() {
  const [bookings, setBookings] = useState<Booking[]>(() => loadBookings());
  const [selectedPurpose, setSelectedPurpose] = useState<string>(
    VISIT_PURPOSES[0]
  );
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [confirmBooking, setConfirmBooking] = useState<Booking | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  // Sync bookings to localStorage on every update
  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  // Show desktop back-to-top button after scrolling past the hero
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectPlan = (plan: MembershipPlan) => {
    setSelectedPurpose(plan.enquiryValue);
    document
      .getElementById('booking')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCreateBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setConfirmBooking(newBooking);
  };

  const handleUpdateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    if (status === 'cancelled' && confirmBooking?.id === id) {
      setConfirmBooking(null);
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Header onOpenMenu={() => setIsMenuOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <FacilitiesSection />
        <MembershipSection onSelectPlan={handleSelectPlan} />
        <BookingSection
          bookings={bookings}
          selectedPurpose={selectedPurpose}
          onPurposeChange={setSelectedPurpose}
          onCreateBooking={handleCreateBooking}
          onUpdateStatus={handleUpdateBookingStatus}
        />
        <GallerySection onOpenLightbox={setLightboxIndex} />
        <ContactSection />
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      {/* Mobile Fixed Bottom Quick-Action Bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-surface/95 backdrop-blur-md border-t border-outline-variant px-4 py-2.5">
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          <a
            href={GYM_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-outline bg-surface-container py-2.5 font-label text-label-sm uppercase text-on-surface hover:border-primary hover:text-primary transition"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href="#booking"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary py-2.5 font-label text-label-sm uppercase hover:brightness-95 transition"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book a Visit</span>
          </a>
        </div>
      </div>

      {/* Desktop Back-to-Top Floating Button */}
      {showBackToTop ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="hidden lg:inline-flex fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-surface-container border border-outline text-on-surface hover:border-primary hover:text-primary items-center justify-center shadow-xl transition cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      ) : null}

      {/* Interactive Modals & Drawers */}
      <MobileNavDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
      <BookingConfirmModal
        booking={confirmBooking}
        onClose={() => setConfirmBooking(null)}
        onCancelBooking={(id) => handleUpdateBookingStatus(id, 'cancelled')}
      />
      <GalleryLightbox
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
      <SpeedInsights />
    </div>
  );
}
