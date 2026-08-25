import { Phone, MapPin } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function OrderCTA() {
  const ref = useScrollReveal();

  return (
    <section
      id="order"
      className="relative py-24 overflow-hidden"
      style={{ background: 'var(--color-brand-cream-dark)' }}
      ref={ref}
    >
      {/* Decorative background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="text-brand-charcoal/[0.03] font-serif font-bold whitespace-nowrap"
          style={{ fontSize: 'clamp(6rem, 20vw, 18rem)', fontFamily: 'var(--font-serif)', letterSpacing: '-0.04em' }}
        >
          Takeaway
        </span>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
        {/* Label */}
        <div className="reveal">
          <span className="section-label">Quick Pickup</span>
          <span className="gold-line" />
        </div>

        {/* Heading */}
        <h2
          className="reveal reveal-delay-1 text-brand-charcoal mt-2 leading-tight"
          style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.875rem, 4vw, 2.875rem)', fontWeight: 600 }}
        >
          Order Ahead for{' '}
          <em style={{ color: 'var(--color-brand-terracotta)', fontStyle: 'italic' }}>Zero Wait</em>
        </h2>

        {/* Sub */}
        <p
          className="reveal reveal-delay-2 text-brand-charcoal/65 max-w-lg mx-auto mt-5 leading-relaxed"
          style={{ fontFamily: 'var(--font-sans)', fontSize: '1.0625rem' }}
        >
          Call ahead and your vegetarian feast will be packaged and ready the moment you arrive at our Dharapuram Road location.
        </p>

        {/* Feature chips */}
        <div className="reveal reveal-delay-2 flex flex-wrap justify-center gap-3 mt-8">
          {['Freshly Packaged to Order', 'Food-Safe Containers', 'Zero Wait on Pre-Orders', 'UPI & Cash Accepted'].map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1.5 text-sm text-brand-charcoal/70 bg-white border border-brand-gold/18 rounded-full px-4 py-1.5"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-terracotta flex-shrink-0" aria-hidden="true" />
              {chip}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="reveal reveal-delay-3 flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <a href="tel:+918428884333" className="btn-primary text-base px-8 py-4">
            <Phone className="w-4 h-4" />
            Call to Order · +91 84288 84333
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Sree+Saravana+Bhavan+Tirupur+G.H"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline btn-outline-dark text-base px-8 py-4"
          >
            <MapPin className="w-4 h-4" />
            Pickup Directions
          </a>
        </div>
      </div>
    </section>
  );
}
