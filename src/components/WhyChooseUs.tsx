import { useScrollReveal } from '../hooks/useScrollReveal';

const features = [
  {
    icon: '✦',
    title: 'Authentic Preparation',
    body: 'Traditional South Indian recipes followed strictly — in-house ground spice blends, no artificial additives, no shortcuts.',
  },
  {
    icon: '◈',
    title: 'Hygienic Kitchen',
    body: 'Stainless steel infrastructure, daily sanitisation protocols, and fresh ingredient sourcing ensure every plate meets hygiene standards.',
  },
  {
    icon: '◎',
    title: 'Prime Road Access',
    body: 'Directly on Dharapuram Main Road, Pudur Privu — a natural stopover for hospital visitors, shoppers, and daily commuters.',
  },
  {
    icon: '⟳',
    title: 'Swift Table Service',
    body: 'Hot food served without unnecessary delay. Fast table turnover keeps your wait minimal even during peak breakfast and lunch rushes.',
  },
];

export default function WhyChooseUs() {
  const ref = useScrollReveal();

  return (
    <section id="why-us" className="py-24 lg:py-32 bg-brand-charcoal text-brand-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* ── Header ── */}
        <div className="max-w-xl mb-16 reveal">
          <span className="section-label text-brand-gold-light">Our Standards</span>
          <span className="gold-line gold-line-left" />
          <h2
            className="text-brand-cream mt-2 leading-tight"
            style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', fontWeight: 600 }}
          >
            Why Tiruppur Diners Choose Us
          </h2>
          <p
            className="text-brand-cream/55 mt-4 leading-relaxed"
            style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem' }}
          >
            Rated 3.9/5 by approximately 1,477 Google reviewers — here's what keeps them coming back.
          </p>
        </div>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/6">
          {features.map((f, i) => (
            <article
              key={f.title}
              className={`bg-brand-charcoal p-8 flex flex-col gap-5 hover:bg-brand-charcoal-2 transition-colors duration-300 reveal reveal-delay-${i + 1}`}
            >
              {/* Icon */}
              <span
                className="text-brand-gold block"
                style={{ fontSize: '1.5rem', lineHeight: 1, fontFamily: 'monospace' }}
                aria-hidden="true"
              >
                {f.icon}
              </span>

              {/* Text */}
              <div className="flex flex-col gap-2">
                <h3
                  className="text-brand-gold-light"
                  style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 600 }}
                >
                  {f.title}
                </h3>
                <p
                  className="text-brand-cream/55 leading-relaxed"
                  style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem' }}
                >
                  {f.body}
                </p>
              </div>

              {/* Bottom accent line */}
              <div className="mt-auto pt-6">
                <span
                  className="block h-px w-8 bg-brand-gold/30 group-hover:w-16 transition-all duration-500"
                  aria-hidden="true"
                />
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
