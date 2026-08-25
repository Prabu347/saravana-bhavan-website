import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-24 lg:py-32 bg-brand-cream overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Image Column ── */}
          <div className="order-last lg:order-first reveal pb-10 pr-2 lg:pr-0 lg:pb-0">
            <div className="relative">
              {/* Main image */}
              <div
                className="img-zoom rounded-2xl overflow-hidden border border-brand-gold/15 shadow-2xl"
                style={{ aspectRatio: '4/5' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=85"
                  alt="Traditional South Indian breakfast plate with idli and sambar"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Floating accent card */}
              <div
                className="absolute -bottom-6 -right-6 lg:-right-8 bg-brand-charcoal text-brand-cream rounded-2xl px-5 py-5 shadow-2xl border border-white/8 max-w-[220px]"
              >
                <p
                  className="text-brand-gold-light mb-1"
                  style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 600, lineHeight: 1 }}
                >
                  Pure
                </p>
                <p
                  className="text-brand-cream/60 text-xs leading-snug"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  100% vegetarian kitchen — fresh ingredients prepared daily using traditional recipes.
                </p>
              </div>

              {/* Background offset box */}
              <div
                className="absolute -top-4 -left-4 w-full h-full rounded-2xl border border-brand-gold/20 -z-10 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* ── Text Column ── */}
          <div className="flex flex-col gap-6 text-left">
            <div className="reveal">
              <span className="section-label">Our Story</span>
              <span className="gold-line gold-line-left" />
            </div>

            <h2
              className="reveal reveal-delay-1 text-brand-charcoal leading-tight"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 600,
                letterSpacing: '-0.01em',
              }}
            >
              A Culinary Landmark on Dharapuram Road
            </h2>

            <p
              className="reveal reveal-delay-2 text-brand-charcoal/70 leading-relaxed"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '1.0625rem' }}
            >
              Sree Saravana Bhavan (Tirupur G.H) is a proud vegetarian dining landmark in Tiruppur, Tamil Nadu. Situated on Dharapuram Main Road at Pudur Privu, close to the Tirupur Government Hospital, we serve as a trusted everyday haven for locals, commuters, and travelers alike.
            </p>

            <p
              className="reveal reveal-delay-2 text-brand-charcoal/65 leading-relaxed"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem' }}
            >
              Our kitchen follows strict South Indian vegetarian traditions — from the aromatic sambar ground fresh each morning, to the crispy ghee roast dosa served hot off the tawa. Every plate reflects our unwavering commitment to purity and flavor.
            </p>

            {/* Detail pills */}
            <div className="reveal reveal-delay-3 flex flex-wrap gap-3 pt-2">
              {[
                '📍 Dharapuram Main Road, Pudur Privu',
                '🕕 6:00 AM – 10:00 PM, Every Day',
                '📞 +91 84288 84333',
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center text-sm bg-brand-cream-dark border border-brand-gold/20 text-brand-charcoal/75 rounded-full px-4 py-1.5"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {item}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="reveal reveal-delay-4 pt-2">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Sree+Saravana+Bhavan+Tirupur+G.H"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline btn-outline-dark inline-flex"
              >
                View on Google Maps
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
