import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Globe,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Star,
} from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { saveEnquiry } from '../utils/storage';

/**
 * Contact & Location section with business details, direct Call/WhatsApp/Directions
 * actions, Google Maps card, and a validated quick enquiry form.
 */
export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const digits = phone.replace(/\D/g, '');

    if (!name.trim() || digits.length !== 10 || !message.trim()) {
      setError('Please enter your name, a valid 10-digit mobile number, and a message.');
      setSubmitted(false);
      return;
    }

    saveEnquiry({
      id: `ENQ-${Date.now()}`,
      name: name.trim(),
      phone: digits,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    });

    setError('');
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="bg-surface-container-low py-16 md:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-2xl">
          <p className="font-label text-label-sm text-primary uppercase tracking-widest">
            Contact &amp; Location
          </p>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase text-balance">
            READY TO START YOUR FITNESS JOURNEY?
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant">
            Visit Aakhada Gym and take your first step towards a stronger
            lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Business Info + Quick Action Buttons + Maps Card */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-4">
                <h3 className="font-headline text-headline-md text-on-surface uppercase tracking-wide">
                  {GYM_INFO.displayName}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-body-sm font-semibold text-primary tabular-nums">
                  <Star className="w-4 h-4 fill-primary" aria-hidden="true" />
                  <span>{GYM_INFO.ratingShort}</span>
                </span>
              </div>

              <div className="flex flex-col gap-4 text-body-md">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-on-surface-variant">
                    {GYM_INFO.address}
                  </span>
                </div>

                <a
                  href={GYM_INFO.phoneHref}
                  className="flex items-center gap-3 text-on-surface hover:text-primary transition-colors w-fit tabular-nums"
                >
                  <Phone
                    className="w-5 h-5 text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-semibold">{GYM_INFO.phone}</span>
                </a>

                <a
                  href={GYM_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-on-surface-variant hover:text-primary transition-colors w-fit break-all"
                >
                  <Globe
                    className="w-5 h-5 text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>{GYM_INFO.websiteUrl}</span>
                </a>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-on-surface font-semibold text-body-sm">
                      Opening Hours (Editable)
                    </span>
                    <span className="text-on-surface-variant text-body-sm tabular-nums">
                      {GYM_INFO.hours}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <a
                  href={GYM_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary py-2.5 px-4 font-label text-label-sm uppercase hover:brightness-95 transition whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={GYM_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-outline bg-surface-container-high text-on-surface py-2.5 px-4 font-label text-label-sm uppercase hover:border-primary hover:text-primary transition whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <a
                  href={GYM_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-outline bg-surface-container-high text-on-surface py-2.5 px-4 font-label text-label-sm uppercase hover:border-primary hover:text-primary transition whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Google Maps Location Card */}
            <a
              href={GYM_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-surface-container border border-outline-variant hover:border-primary rounded-md p-5 flex items-center justify-between gap-4 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                  <MapIcon className="w-6 h-6 text-primary" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-title text-base font-bold text-on-surface group-hover:text-primary transition-colors">
                    {GYM_INFO.cityLine}
                  </span>
                  <span className="text-body-sm text-on-surface-variant">
                    {GYM_INFO.shortAddress} • Patna, Bihar 801103
                  </span>
                  <span className="text-body-sm text-primary font-semibold">
                    Open in Google Maps →
                  </span>
                </div>
              </div>
            </a>
          </div>

          {/* Right Column: Quick Enquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-headline-md text-on-surface uppercase tracking-wide">
                Send a Quick Enquiry
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Have a question about timings, personal training, or membership
                plans? Message our front desk.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="font-label text-label-sm uppercase text-on-surface-variant"
              >
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-md bg-surface-container-low border border-outline px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-phone"
                className="font-label text-label-sm uppercase text-on-surface-variant"
              >
                Mobile Number *
              </label>
              <input
                id="contact-phone"
                type="tel"
                inputMode="numeric"
                required
                maxLength={10}
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                }
                placeholder="10-digit mobile number"
                className="w-full rounded-md bg-surface-container-low border border-outline px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 tabular-nums focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="font-label text-label-sm uppercase text-on-surface-variant"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about membership pricing, timings, or PT..."
                className="w-full rounded-md bg-surface-container-low border border-outline px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none resize-none"
              />
            </div>

            {error ? (
              <p className="text-body-sm text-error" role="alert">
                {error}
              </p>
            ) : null}

            {submitted ? (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-md border border-success/40 bg-success/10 p-3.5 text-body-sm text-success"
              >
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Thank you! Your enquiry has been recorded. Call{' '}
                  {GYM_INFO.phone} for immediate assistance.
                </span>
              </div>
            ) : null}

            <button
              type="submit"
              className="w-full rounded-full bg-primary text-on-primary py-3 px-6 font-label text-label-lg uppercase hover:brightness-95 transition cursor-pointer whitespace-nowrap"
            >
              Visit Us Today
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
