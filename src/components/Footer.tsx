import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { GYM_INFO, NAV_ITEMS } from '../data/gymData';
import type { LegalDocType } from '../types/gym';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

/**
 * Dark editorial footer with brand emblem, quick navigation,
 * direct contact links, copyright, and Privacy/Terms modal triggers.
 */
export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-surface pt-14 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <a href="#home" className="flex items-center gap-3 w-fit">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-outline-variant bg-surface-container shrink-0">
                <SafeImage
                  src={GYM_INFO.logoUrl}
                  alt="Aakhada Gym Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display text-3xl tracking-wider text-on-surface">
                {GYM_INFO.name}
              </span>
            </a>

            <p className="font-label text-label-sm uppercase tracking-widest text-primary">
              Strength | Discipline | Fitness | Confidence | Community.
            </p>
            <p className="font-body text-body-sm text-on-surface-variant max-w-sm leading-relaxed">
              {GYM_INFO.address}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase tracking-widest text-on-surface">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase tracking-widest text-on-surface">
              Connect
            </h3>
            <a
              href={GYM_INFO.phoneHref}
              className="text-body-sm text-on-surface-variant hover:text-primary transition-colors tabular-nums w-fit"
            >
              Phone: {GYM_INFO.phoneDisplay}
            </a>
            <a
              href={GYM_INFO.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-body-sm text-on-surface-variant hover:text-primary transition-colors w-fit"
            >
              {GYM_INFO.websiteLabel}
            </a>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={GYM_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Aakhada Gym on WhatsApp"
                className="w-10 h-10 rounded-full border border-outline bg-surface-container flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={GYM_INFO.phoneHref}
                aria-label="Call Aakhada Gym"
                className="w-10 h-10 rounded-full border border-outline bg-surface-container flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={GYM_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Aakhada Gym on Google Maps"
                className="w-10 h-10 rounded-full border border-outline bg-surface-container flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-outline-variant pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-body-sm text-on-surface-variant">
          <p>{GYM_INFO.copyright}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
