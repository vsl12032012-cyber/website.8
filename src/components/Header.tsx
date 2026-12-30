import { Calendar, Menu } from 'lucide-react';
import { GYM_INFO, NAV_ITEMS } from '../data/gymData';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  onOpenMenu: () => void;
}

/**
 * Sticky single-row navigation header with brand mark, desktop links,
 * primary "Book a Visit" button, and mobile drawer trigger.
 */
export function Header({ onOpenMenu }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-surface/92 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <a
          href="#home"
          className="flex items-center gap-3 shrink-0 group"
          aria-label="Aakhada Gym Home"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant bg-surface-container shrink-0">
            <SafeImage
              src={GYM_INFO.logoUrl}
              alt="Aakhada Gym Logo"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-wider text-on-surface group-hover:text-primary transition-colors">
              {GYM_INFO.name}
            </span>
            <span className="text-[10px] font-bold tracking-[0.16em] text-primary uppercase mt-0.5 whitespace-nowrap">
              {GYM_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Single-Row Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-body-sm font-semibold text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-4 py-2 font-label text-label-sm uppercase hover:brightness-95 transition whitespace-nowrap shrink-0"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book a Visit</span>
          </a>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline text-on-surface hover:border-primary hover:text-primary transition-colors shrink-0 cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
