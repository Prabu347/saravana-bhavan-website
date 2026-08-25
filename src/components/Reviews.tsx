import { Star, Utensils, Users, Heart, Coffee, Navigation } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const themes = [
  {
    Icon: Utensils,
    title: 'Food & Taste',
    body: 'Diners frequently mention the authentic and consistent taste of South Indian favourites, particularly praising the traditional breakfast items served fresh daily.',
    tag: 'Taste Sentiment',
  },
  {
    Icon: Users,
    title: 'Family Dining',
    body: 'Often described as a comfortable and welcoming environment suitable for family dining, making it a regular spot for local households and weekend family breakfasts.',
    tag: 'Atmosphere',
  },
  {
    Icon: Heart,
    title: 'Service & Experience',
    body: 'Positive feedback highlights the brisk table service and overall pleasant dining experience, ensuring guests are served hot food promptly even during busy hours.',
    tag: 'Hospitality',
  },
  {
    Icon: Coffee,
    title: 'Popular Favourites',
    body: 'Reviews repeatedly highlight specific house favourites, with special mentions for the steaming hot idly, sambar, crispy podi dosa, rich ghee roast, and comforting pongal.',
    tag: 'Top Mentions',
  },
];

export default function Reviews() {
  const ref = useScrollReveal();

  return (
    <section id="reviews" className="py-24 lg:py-32 bg-brand-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* ── Header ── */}
        <div className="text-center mb-16 reveal">
          <span className="section-label">CUSTOMER REVIEWS</span>
          <span className="gold-line" />
          <h2
            className="text-brand-charcoal leading-tight mt-2"
            style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', fontWeight: 600 }}
          >
            What Diners Say
          </h2>
          <p
            className="text-brand-charcoal/55 max-w-md mx-auto mt-4"
            style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem' }}
          >
            A look at the experiences and food highlights frequently mentioned by diners.
          </p>
        </div>

        {/* ── Rating hero block ── */}
        <div
          className="reveal mb-14 rounded-2xl overflow-hidden shadow-xl border border-brand-gold/12 flex flex-col items-center justify-center p-12 text-center"
          style={{ background: 'var(--color-brand-charcoal)' }}
        >
          <div
            className="text-brand-gold-light mb-3"
            style={{ fontFamily: 'var(--font-serif)', fontSize: '4.5rem', fontWeight: 600, lineHeight: 1 }}
          >
            3.9 <span className="text-3xl text-brand-gold-light/60">/ 5</span>
          </div>
          <div className="flex items-center gap-1.5 mb-4">
            {[1,2,3,4].map((i) => (
              <Star key={i} className="w-6 h-6 star-filled fill-current" />
            ))}
            <Star className="w-6 h-6 text-white/20" />
          </div>
          <span
            className="text-white/80 text-sm tracking-widest uppercase font-semibold"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            1,477+ Verified Reviews
          </span>
        </div>

        {/* ── Section Divider ── */}
        <div className="reveal flex items-center justify-center mb-10">
          <div className="h-px bg-brand-gold/20 flex-grow max-w-[100px]" />
          <span className="px-4 text-xs font-semibold uppercase tracking-widest text-brand-terracotta">
            Review Highlights
          </span>
          <div className="h-px bg-brand-gold/20 flex-grow max-w-[100px]" />
        </div>

        {/* ── Sentiment theme cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {themes.map((t, i) => (
            <article
              key={t.title}
              className={`card-surface p-7 flex flex-col gap-4 reveal reveal-delay-${Math.min(i + 1, 4)}`}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(196,164,124,0.12)', border: '1px solid rgba(196,164,124,0.2)' }}
                  aria-hidden="true"
                >
                  <t.Icon className="w-5 h-5 text-brand-terracotta" />
                </div>
                <div className="flex-1 flex flex-col gap-1 mt-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3
                      className="text-brand-charcoal leading-snug"
                      style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 600 }}
                    >
                      {t.title}
                    </h3>
                    <span
                      className="text-[10px] font-semibold uppercase tracking-wider text-brand-gold bg-brand-gold/10 border border-brand-gold/20 px-2.5 py-0.5 rounded-full flex-shrink-0"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      {t.tag}
                    </span>
                  </div>
                </div>
              </div>

              <p
                className="text-brand-charcoal/70 leading-relaxed text-[0.9375rem]"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {t.body}
              </p>
            </article>
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <div className="reveal text-center flex flex-col items-center gap-5 pt-8 border-t border-brand-gold/15">
          <p
            className="text-brand-charcoal/80"
            style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 600 }}
          >
            Plan Your Visit
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Sree+Saravana+Bhavan+Tirupur+G.H"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
