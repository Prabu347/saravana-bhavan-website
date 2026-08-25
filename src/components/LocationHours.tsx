import { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

export default function LocationHours() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useScrollReveal();

  useEffect(() => {
    const check = () => {
      const h = new Date().getHours();
      setIsOpen(h >= 6 && h < 22);
    };
    check();
    const t = setInterval(check, 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="location" className="py-24 lg:py-32 bg-brand-charcoal text-brand-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* ── Header ── */}
        <div className="text-center mb-16 reveal">
          <span className="section-label text-brand-gold-light">Find Us</span>
          <span className="gold-line" />
          <h2
            className="text-brand-cream mt-2 leading-tight"
            style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', fontWeight: 600 }}
          >
            Location & Opening Hours
          </h2>
        </div>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

          {/* ── Info panel ── */}
          <div
            className="reveal flex flex-col gap-0 rounded-2xl overflow-hidden border border-white/8"
            style={{ background: 'var(--color-brand-charcoal-2)' }}
          >
            {/* Status banner */}
            <div
              className={`flex items-center gap-2.5 px-6 py-4 border-b border-white/6 ${isOpen ? 'bg-green-500/8' : 'bg-red-500/8'}`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${isOpen ? 'bg-green-400 open-dot' : 'bg-red-400'}`}
                aria-hidden="true"
              />
              <span
                className={`text-sm font-semibold ${isOpen ? 'text-green-400' : 'text-red-400'}`}
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {isOpen ? 'Open Now' : 'Currently Closed'} · Serves Pure Vegetarian
              </span>
            </div>

            {/* Address + phone */}
            <div className="flex flex-col gap-5 px-6 py-7 border-b border-white/6">
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5"
                  style={{ background: 'rgba(196,164,124,0.12)' }}
                  aria-hidden="true"
                >
                  <MapPin className="w-4 h-4 text-brand-gold" />
                </div>
                <div>
                  <p
                    className="text-brand-cream/40 text-xs uppercase tracking-wider mb-1"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    Address
                  </p>
                  <p
                    className="text-brand-cream leading-relaxed"
                    style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem' }}
                  >
                    Dharapuram Main Road, Pudur Privu,<br />
                    Tiruppur, Tamil Nadu 641604
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(196,164,124,0.12)' }}
                  aria-hidden="true"
                >
                  <Phone className="w-4 h-4 text-brand-gold" />
                </div>
                <div>
                  <p
                    className="text-brand-cream/40 text-xs uppercase tracking-wider mb-1"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:+918428884333"
                    className="text-brand-cream hover:text-brand-gold transition-colors font-semibold"
                    style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem' }}
                  >
                    +91 84288 84333
                  </a>
                </div>
              </div>
            </div>

            {/* Hours table */}
            <div className="px-6 py-6 flex-grow">
              <div className="flex items-center gap-2.5 mb-5">
                <Clock className="w-4 h-4 text-brand-gold" aria-hidden="true" />
                <span
                  className="text-brand-cream/40 text-xs uppercase tracking-wider"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Opening Hours
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                {DAYS.map((day) => (
                  <div
                    key={day}
                    className="flex justify-between items-center text-sm border-b border-white/5 pb-2"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    <span className="text-brand-cream/50">{day}</span>
                    <span className="text-brand-cream font-medium">6:00 AM – 10:00 PM</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="px-6 py-6 flex flex-col sm:flex-row gap-3 border-t border-white/6">
              <a href="tel:+918428884333" className="btn-primary flex-1 justify-center py-3.5">
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Sree+Saravana+Bhavan+Tirupur+G.H"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex-1 justify-center py-3.5"
              >
                <Navigation className="w-4 h-4 text-brand-gold-light" />
                Get Directions
              </a>
            </div>
          </div>

          {/* ── Map panel ── */}
          <div className="reveal reveal-delay-1 rounded-2xl overflow-hidden border border-white/8 relative" style={{ minHeight: '420px' }}>
            <iframe
              title="Sree Saravana Bhavan on Google Maps"
              src="https://maps.google.com/maps?width=100%25&height=100%25&hl=en&q=Sree%20Saravana%20Bhavan%2C%20Dharapuram%20Road%2C%20Tiruppur&t=&z=15&ie=UTF8&iwloc=B&output=embed"
              width="100%"
              height="100%"
              className="absolute inset-0 w-full h-full"
              frameBorder="0"
              scrolling="no"
              style={{ filter: 'contrast(1.05) brightness(0.95)' }}
              loading="lazy"
            />
            {/* Open in Maps overlay */}
            <div className="absolute bottom-4 right-4 z-10">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Sree+Saravana+Bhavan+Tirupur+G.H"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-brand-charcoal/90 backdrop-blur text-brand-cream border border-white/15 px-4 py-2.5 rounded-full text-xs font-semibold shadow-lg hover:bg-brand-charcoal transition-colors"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                <Navigation className="w-3.5 h-3.5 text-brand-gold" />
                Open in Google Maps
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
