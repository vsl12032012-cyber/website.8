import { Activity, ArrowRight, Dumbbell, Users } from 'lucide-react';
import { ABOUT_FEATURES, ABOUT_SHOWCASE_IMAGES } from '../data/gymData';
import type { AboutFeature } from '../types/gym';
import { SafeImage } from './SafeImage';

function FeatureIcon({ icon }: { icon: AboutFeature['icon'] }) {
  switch (icon) {
    case 'dumbbell':
      return <Dumbbell className="w-6 h-6 text-primary" aria-hidden="true" />;
    case 'activity':
      return <Activity className="w-6 h-6 text-primary" aria-hidden="true" />;
    case 'users':
      return <Users className="w-6 h-6 text-primary" aria-hidden="true" />;
  }
}

/**
 * About section presenting Aakhada Gym's philosophy, 2x2 showcase grid,
 * and three core training pillars.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-surface-container-low py-16 md:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
        {/* Top Two-Column Intro & Photo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col items-start gap-5">
            <p className="font-label text-label-sm text-primary uppercase tracking-widest">
              About Aakhada Gym
            </p>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase text-balance">
              MORE THAN A GYM. IT&apos;S AAKHADA.
            </h2>
            <p className="font-title text-title-lg text-on-surface">
              A place where dedication meets determination.
            </p>
            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
              At Aakhada Gym, we believe fitness is more than physical strength.
              It is about building confidence, developing discipline, and
              creating a healthier lifestyle. Our goal is to provide a
              motivating fitness environment where every individual can work
              towards their personal fitness goals.
            </p>
            <a
              href="#facilities"
              className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container px-6 py-3 font-label text-label-lg uppercase text-on-surface hover:border-primary hover:text-primary transition-colors mt-1 whitespace-nowrap"
            >
              <span>Discover Aakhada</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* 2x2 Showcase Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
            {ABOUT_SHOWCASE_IMAGES.map((img, idx) => (
              <div
                key={img.src}
                className={`overflow-hidden rounded-md border border-outline-variant bg-surface-container ${
                  idx % 2 === 1 ? 'sm:translate-y-4' : ''
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SafeImage
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Core Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {ABOUT_FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col gap-3 hover:border-primary/60 transition-colors"
            >
              <div className="w-11 h-11 rounded-md bg-surface-container-high flex items-center justify-center">
                <FeatureIcon icon={feature.icon} />
              </div>
              <h3 className="font-headline text-headline-md text-on-surface uppercase tracking-wide">
                {feature.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
