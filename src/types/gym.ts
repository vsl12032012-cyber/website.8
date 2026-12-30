/**
 * Shared TypeScript types for Aakhada Gym application data and booking workflow.
 */

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Booking {
  /** Human-friendly reference ID, e.g. AKH-123456 */
  id: string;
  /** ISO date string (YYYY-MM-DD) */
  date: string;
  /** Display time slot in IST, e.g. "06:00 PM" */
  timeSlot: string;
  fullName: string;
  phone: string;
  email?: string;
  purpose: string;
  message?: string;
  status: BookingStatus;
  createdAt: string;
}

export interface HeroProfile {
  /** Editable owner, founder, or featured coach name displayed in the Hero section */
  name: string;
  /** Short role/title shown under the name */
  role: string;
  /** Short subtitle or gym motto */
  location: string;
  /** Image path or URL for the Hero profile portrait (replace with your own photo) */
  photoUrl: string;
  /** Accessible alt text for the profile portrait */
  photoAlt: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface AboutFeature {
  icon: 'dumbbell' | 'activity' | 'users';
  title: string;
  description: string;
}

export interface Facility {
  title: string;
  description: string;
  editableNote?: string;
  imageUrl: string;
  imageAlt: string;
}

export interface MembershipPlan {
  id: string;
  badge: string;
  title: string;
  priceLabel: string;
  description: string;
  enquiryValue: string;
  highlighted?: boolean;
}

export interface GalleryItem {
  imageUrl: string;
  alt: string;
  caption: string;
  spanClass?: string;
}

export interface Testimonial {
  quote: string;
  memberName: string;
  sourceLabel: string;
  rating: number;
}

export interface QuickEnquiry {
  id: string;
  name: string;
  phone: string;
  message: string;
  createdAt: string;
}

export type LegalDocType = 'privacy' | 'terms' | null;
