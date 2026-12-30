import { Expand, Star } from 'lucide-react';
import { GALLERY_ITEMS, TESTIMONIALS } from '../data/gymData';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

/**
 * Inside Aakhada Gym photo gallery (opens accessible full-screen lightbox)
 * followed by editable member review cards.
 */
export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="bg-surface py-16 md:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-16">
        {/* Gallery Header + Responsive Masonry Grid */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <p className="font-label text-label-sm text-primary uppercase tracking-widest">
                Inside Aakhada Gym
              </p>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase text-balance">
                INSIDE AAKHADA GYM.
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant">
                Experience the energy, environment, and dedication that define
                our fitness community.
              </p>
            </div>
            <p className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-variant shrink-0">
              <Expand className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>Open full-screen preview</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.caption}
                type="button"
                onClick={() => onOpenLightbox(idx)}
                aria-label={`View photo: ${item.caption}`}
                className={`group relative overflow-hidden rounded-md border border-outline-variant bg-surface-container text-left cursor-pointer focus-visible:outline-primary ${
                  item.spanClass ?? 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-surface/85 via-surface/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                  <span className="font-body text-body-sm font-semibold text-on-surface">
                    {item.caption}
                  </span>
                  <Expand
                    className="w-4 h-4 text-primary shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Member Experiences / Testimonials */}
        <div className="flex flex-col gap-8 pt-6 border-t border-outline-variant">
          <div className="flex flex-col gap-2 max-w-2xl">
            <p className="font-label text-label-sm text-primary uppercase tracking-widest">
              Member Experiences
            </p>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
              REAL PEOPLE. REAL EXPERIENCES.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              4.8/5 Google Rating • Below are editable review placeholders until
              verified member testimonials are added.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review, index) => (
              <article
                key={`review-${index}`}
                className="bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-4">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-primary fill-primary"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                    {review.quote}
                  </p>
                </div>

                <div className="pt-3 border-t border-outline-variant">
                  <p className="font-title text-base font-bold text-on-surface">
                    {review.memberName}
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    {review.sourceLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
