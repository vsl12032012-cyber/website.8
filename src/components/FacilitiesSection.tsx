import { FACILITIES } from '../data/gymData';
import { SafeImage } from './SafeImage';

/**
 * Facilities & Experience grid showcasing Aakhada Gym's six core training zones.
 */
export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="bg-surface py-16 md:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <p className="font-label text-label-sm text-primary uppercase tracking-widest">
              Facilities &amp; Experience
            </p>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase text-balance">
              EVERYTHING YOU NEED TO GET STRONGER.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant">
              Explore the facilities that make your fitness experience better.
            </p>
          </div>
          <a
            href="#gallery"
            className="inline-flex items-center justify-center rounded-full border border-outline px-5 py-2.5 font-label text-label-sm uppercase text-on-surface hover:border-primary hover:text-primary transition-colors whitespace-nowrap self-start md:self-auto"
          >
            Explore Our Facilities
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((facility) => (
            <article
              key={facility.title}
              className="group bg-surface-container border border-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-colors hover:border-primary"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container-low">
                <SafeImage
                  src={facility.imageUrl}
                  alt={facility.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3 className="font-title text-title-lg text-on-surface">
                  {facility.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {facility.description}
                  {facility.editableNote ? (
                    <>
                      {' '}
                      <span className="text-primary">
                        {facility.editableNote}
                      </span>
                    </>
                  ) : null}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
