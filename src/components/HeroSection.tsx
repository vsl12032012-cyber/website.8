import { ChevronDown, MapPin, Star } from 'lucide-react';
import { GYM_INFO, HERO_PROFILE } from '../data/gymData';
import { SafeImage } from './SafeImage';

/**
 * Full-bleed Hero section featuring Aakhada Gym's primary headline,
 * dual conversion CTAs, rating trust badge, scroll cue, and the editable
 * owner/coach profile card `(yourname)` & `(photo)` requested by the user.
 *
 * To customize your name and photo, edit `HERO_PROFILE` in `src/data/gymData.ts`.
 */
export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-4.5rem)] flex flex-col justify-between overflow-hidden border-b border-outline-variant bg-surface"
    >
      {/* Full-bleed Background Gym Photo with Dark Readability Scrims */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={GYM_INFO.heroImageUrl}
          alt="Aakhada Gym strength training floor"
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/40"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 md:px-6 pt-12 pb-10 md:pt-20 md:pb-14 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Copy & CTAs */}
          <div className="lg:col-span-8 flex flex-col items-start gap-6">
            {/* Trust Indicator */}
            <div className="inline-flex items-center gap-2 text-body-sm font-semibold text-on-surface bg-surface/70 backdrop-blur-sm border border-outline/80 rounded-full px-3.5 py-1.5">
              <Star
                className="w-4 h-4 text-primary fill-primary shrink-0"
                aria-hidden="true"
              />
              <span className="tabular-nums">{GYM_INFO.ratingLabel}</span>
            </div>

            <h1 className="font-display text-display-lg-mobile sm:text-6xl lg:text-display-lg text-on-surface uppercase tracking-wide max-w-3xl text-balance">
              BUILD STRENGTH.
              <br />
              BUILD DISCIPLINE.
              <br />
              <span className="text-primary">BECOME UNSTOPPABLE.</span>
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
              Your fitness journey starts here. Experience professional training,
              modern gym facilities, and an environment designed to push your
              limits.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2 w-full sm:w-auto">
              <a
                href="#membership"
                className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-label-lg uppercase hover:brightness-95 transition whitespace-nowrap w-full sm:w-auto"
              >
                JOIN AAKHADA GYM
              </a>
              <a
                href="#booking"
                className="inline-flex items-center justify-center rounded-full border border-on-surface/70 bg-surface/50 backdrop-blur-sm text-on-surface px-7 py-3.5 font-label text-label-lg uppercase hover:border-primary hover:text-primary transition whitespace-nowrap w-full sm:w-auto"
              >
                BOOK A FREE VISIT
              </a>
            </div>
          </div>

          {/* Right Column: Editable (yourname) & (photo) Spotlight Card */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <aside
              aria-label="Featured Owner and Coach Profile"
              className="w-full max-w-[300px] bg-surface-container/90 backdrop-blur-md border border-outline rounded-lg overflow-hidden shadow-2xl"
            >
              {/* Photo Slot — swap photoUrl in src/data/gymData.ts */}
              <div className="relative aspect-[4/4] w-full bg-surface-container-low overflow-hidden">
                <SafeImage
                  src={HERO_PROFILE.photoUrl}
                  alt={HERO_PROFILE.photoAlt}
                  loading="eager"
                  fallbackLabel="Replace with your photo"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-container to-transparent"
                />
                <span className="absolute bottom-3 left-4 text-[11px] font-bold uppercase tracking-widest text-primary">
                  Your Photo
                </span>
              </div>

              {/* Name & Role Slot — swap name/role in src/data/gymData.ts */}
              <div className="p-4 flex flex-col gap-1.5 border-t border-outline-variant">
                <p className="font-display text-3xl tracking-wide text-on-surface uppercase leading-none">
                  {HERO_PROFILE.name}
                </p>
                <p className="text-body-sm font-semibold text-primary">
                  {HERO_PROFILE.role}
                </p>
                <p className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-variant pt-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{HERO_PROFILE.location}</span>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 pb-6 flex justify-center">
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors group"
          aria-label="Scroll to About Aakhada Gym"
        >
          <span className="text-label-sm uppercase tracking-widest">Scroll</span>
          <ChevronDown
            className="w-5 h-5 group-hover:translate-y-0.5 transition-transform"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
