import { MEMBERSHIP_PLANS } from '../data/gymData';
import type { MembershipPlan } from '../types/gym';

interface MembershipSectionProps {
  onSelectPlan: (plan: MembershipPlan) => void;
}

/**
 * Membership plans grid. Clicking "Enquire Now" pre-selects the matching plan
 * inside the online visit booking form and scrolls smoothly to `#booking`.
 */
export function MembershipSection({ onSelectPlan }: MembershipSectionProps) {
  return (
    <section
      id="membership"
      className="bg-surface-container-low py-16 md:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-2xl">
          <p className="font-label text-label-sm text-primary uppercase tracking-widest">
            Membership &amp; Visit Booking
          </p>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase text-balance">
            YOUR FITNESS JOURNEY STARTS WITH ONE DECISION.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant">
            Take the first step towards a stronger and healthier lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`rounded-md p-6 flex flex-col justify-between gap-6 h-full transition-colors ${
                plan.highlighted
                  ? 'bg-surface-container-high border-2 border-primary'
                  : 'bg-surface-container border border-outline-variant hover:border-outline'
              }`}
            >
              <div className="flex flex-col gap-2.5">
                <span
                  className={`font-label text-label-sm uppercase tracking-wider ${
                    plan.highlighted ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {plan.badge}
                </span>
                <h3 className="font-headline text-headline-md text-on-surface uppercase">
                  {plan.title}
                </h3>
                <p className="font-title text-title-lg text-primary">
                  {plan.priceLabel}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {plan.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(plan)}
                className={`w-full rounded-full py-2.5 px-4 font-label text-label-lg uppercase transition cursor-pointer whitespace-nowrap ${
                  plan.highlighted
                    ? 'bg-primary text-on-primary hover:brightness-95'
                    : 'border border-outline text-on-surface hover:border-primary hover:text-primary'
                }`}
              >
                Enquire Now
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
