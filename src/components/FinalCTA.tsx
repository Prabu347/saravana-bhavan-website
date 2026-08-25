import { Phone, MapPin } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function FinalCTA() {
  const ref = useScrollReveal();

  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ background: 'var(--color-brand-terracotta)' }}
      ref={ref}
    >
      {/* Large circle decoration */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ border: '1px solid #fff' }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-10 pointer-events-none"
        style={{ border: '1px solid #fff' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center" ref={ref}>
        <span
          className="inline-block text-white/60 text-xs font-semibold uppercase tracking-[0.2em] mb-5"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          Tirupur G.H · Dharapuram Road
        </span>

        <h2
          className="reveal text-white leading-tight"
          style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 600 }}
        >
          Dine with Us Today
        </h2>

        <p
          className="reveal reveal-delay-1 text-white/75 max-w-lg mx-auto mt-5 leading-relaxed"
          style={{ fontFamily: 'var(--font-sans)', fontSize: '1.0625rem' }}
        >
          Sree Saravana Bhavan (Tirupur G.H) welcomes you every day from 6:00 AM to 10:00 PM. Arrive fresh or call ahead — pure vegetarian South Indian food, always prepared with care.
        </p>

        <div className="reveal reveal-delay-2 flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <a
            href="tel:+918428884333"
            className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-brand-cream text-brand-terracotta font-bold text-base px-8 py-4 rounded-full shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            <Phone className="w-4 h-4" />
            Call Now · +91 84288 84333
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Sree+Saravana+Bhavan+Tirupur+G.H"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-transparent hover:bg-white/10 text-white font-semibold text-base px-8 py-4 rounded-full border border-white/30 hover:border-white/60 transition-all duration-200 hover:-translate-y-0.5"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            <MapPin className="w-4 h-4" />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
