import { Phone, MapPin, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* ── Background Image ── */}
      <div className="absolute inset-0 img-zoom" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=85"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* ── Subtle grain texture overlay ── */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px',
        }}
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <span className="section-label text-brand-gold-light">
              Dharapuram Road, Tiruppur · Est. Pure Veg
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-brand-cream leading-[1.05] tracking-tight mb-7 break-words"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 6vw, 5rem)',
              fontWeight: 600,
            }}
          >
            South India's{' '}
            <em
              style={{ color: 'var(--color-brand-gold-light)', fontStyle: 'italic' }}
            >
              Finest Flavours
            </em>{' '}
            Served Fresh Daily
          </h1>

          {/* Sub-headline */}
          <p
            className="text-brand-cream/75 max-w-xl mb-10"
            style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1rem, 2vw, 1.125rem)', lineHeight: 1.75 }}
          >
            Sree Saravana Bhavan (Tirupur G.H) on Dharapuram Main Road serves authentic 100% vegetarian South Indian cuisine — prepared fresh, every single day, from 6 AM to 10 PM.
          </p>

          {/* CTA Row */}
          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <a href="tel:+918428884333" className="btn-primary text-base px-7 py-4">
              <Phone className="w-4 h-4" />
              Call Now · +91 84288 84333
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Sree+Saravana+Bhavan+Tirupur+G.H"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-base px-7 py-4"
            >
              <MapPin className="w-4 h-4 text-brand-gold-light" />
              Get Directions
            </a>
          </div>

          {/* Trust strip */}
          <div
            className="flex flex-wrap items-center gap-x-8 gap-y-3"
            aria-label="Key information"
          >
            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1,2,3,4].map((i) => (
                  <Star key={i} className="w-3.5 h-3.5 star-filled fill-current" />
                ))}
                <Star className="w-3.5 h-3.5 text-white/25" />
              </div>
              <span className="text-brand-cream/80 text-sm font-medium">
                3.9 / 5 &nbsp;·&nbsp; <span className="text-brand-cream/55">≈ 1,477 Google Reviews</span>
              </span>
            </div>

            <div className="h-3.5 w-px bg-white/20 hidden sm:block" aria-hidden="true" />

            {/* Veg badge */}
            <div className="flex items-center gap-1.5">
              <span className="inline-flex w-3.5 h-3.5 border-2 border-green-400 items-center justify-center flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              </span>
              <span className="text-brand-cream/80 text-sm font-medium">100% Pure Veg</span>
            </div>

            <div className="h-3.5 w-px bg-white/20 hidden sm:block" aria-hidden="true" />

            {/* Price */}
            <span className="text-brand-cream/75 text-sm font-medium">
              ₹1 – ₹200 &nbsp;·&nbsp;{' '}
              <span className="text-brand-cream/50">Everyday Affordable</span>
            </span>
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40"
        aria-hidden="true"
      >
        <span className="text-brand-cream text-[0.6rem] tracking-[0.2em] uppercase font-sans">Scroll</span>
        <div className="w-px h-8 bg-brand-cream/60 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full bg-brand-gold"
            style={{
              height: '40%',
              animation: 'scrollLine 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scrollLine {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(250%); }
        }
      `}</style>
    </section>
  );
}
