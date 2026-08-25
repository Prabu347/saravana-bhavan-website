import { useState, useEffect, useCallback } from 'react';
import { X, MapPin } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

/* ─────────────────────────────────────────────────────────────
   APPROVED MENU ITEMS — sourced from verified business data.
   Each item maps exactly to one local image in /public/images/menu/
   Do NOT add, remove or reorder without business verification.
───────────────────────────────────────────────────────────── */
const DISHES = [
  { name: 'Idly',                  image: '/images/menu/idly.jpg'                  },
  { name: 'Pongal',                image: '/images/menu/pongal.jpg'                },
  { name: 'Chapathi',              image: '/images/menu/chapathi.jpg'               },
  { name: 'Mushroom Biryani',      image: '/images/menu/mushroom-biryani.jpg'       },
  { name: 'Chill Parotaa',         image: '/images/menu/chill-parotaa.jpg'          },
  { name: 'Baby Corn Fries',       image: '/images/menu/baby-corn-fries.jpg'        },
  { name: 'Veg Fried Rice',        image: '/images/menu/veg-fried-rice.jpg'         },
  { name: 'Strong Tea',            image: '/images/menu/strong-tea.jpg'             },
  { name: 'Banana Fry',            image: '/images/menu/banana-fry.jpg'             },
  { name: 'Curd Samiya',           image: '/images/menu/curd-samiya.jpg'            },
  { name: 'Vegetable Biryani Rice',image: '/images/menu/vegetable-biryani-rice.jpg' },
] as const;

type Dish = typeof DISHES[number];

/* ─── Image card — shows placeholder if local file is missing ─── */
function DishImage({
  dish,
  className = '',
}: {
  dish: Dish;
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-brand-charcoal-2 text-brand-cream/30 p-3 text-center ${className}`}
      >
        <span className="text-[10px] uppercase tracking-widest font-semibold leading-tight" style={{ fontFamily: 'var(--font-sans)' }}>
          Image pending
        </span>
      </div>
    );
  }

  return (
    <img
      src={dish.image}
      alt={`${dish.name} served at Sree Saravana Bhavan Tiruppur`}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
    />
  );
}

/* ─── Lightbox ─── */
function Lightbox({ dish, onClose }: { dish: Dish; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview: ${dish.name}`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-charcoal/90 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-brand-charcoal">
        {/* Image */}
        <div className="relative w-full bg-brand-charcoal-2" style={{ aspectRatio: '4/3' }}>
          <DishImage dish={dish} className="w-full h-full object-cover" />
          {/* Bottom gradient */}
          <div
            className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
            style={{ background: 'linear-gradient(to top, rgba(26,24,21,0.92) 0%, transparent 100%)' }}
            aria-hidden="true"
          />
          {/* Name over image */}
          <div className="absolute bottom-0 inset-x-0 px-6 pb-5">
            <p
              className="text-brand-cream"
              style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 600 }}
            >
              {dish.name}
            </p>
            <p
              className="text-white/50 text-xs mt-0.5"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Sree Saravana Bhavan · Tirupur G.H
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="px-6 py-4 border-t border-white/8">
          <p
            className="text-white/45 text-xs text-center leading-relaxed"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Availability may vary daily. Contact us to confirm current offerings.
          </p>
        </div>
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center transition-colors"
        aria-label="Close preview"
      >
        <X className="w-5 h-5 text-brand-cream" />
      </button>
    </div>
  );
}

/* ─── Main section ─── */
export default function MenuHighlights() {
  const ref = useScrollReveal();
  const [activeDish, setActiveDish] = useState<Dish | null>(null);
  const openLightbox  = useCallback((d: Dish) => setActiveDish(d), []);
  const closeLightbox = useCallback(() => setActiveDish(null), []);

  return (
    <>
      <section
        id="menu-highlights"
        className="py-24 lg:py-32 bg-brand-cream"
        ref={ref}
        aria-labelledby="menu-highlights-heading"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          {/* Header */}
          <div className="text-center mb-14 reveal">
            <span className="section-label">Menu Highlights</span>
            <span className="gold-line" />
            <h2
              id="menu-highlights-heading"
              className="text-brand-charcoal leading-tight mt-2"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.875rem, 4vw, 2.75rem)',
                fontWeight: 600,
              }}
            >
              South Indian Favourites &amp; More
            </h2>
            <p
              className="text-brand-charcoal/60 max-w-lg mx-auto mt-4 leading-relaxed"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem' }}
            >
              Explore some of the dishes and refreshments featured at Sree&nbsp;Saravana&nbsp;Bhavan
              (Tirupur&nbsp;G.H). Availability may vary daily — this is not a complete menu.
            </p>
          </div>

          {/* Grid — 2 cols mobile / 3 cols tablet / 4 cols desktop */}
          <div className="reveal reveal-delay-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {DISHES.map((dish) => (
              <button
                key={dish.name}
                onClick={() => openLightbox(dish)}
                className="group text-left rounded-2xl overflow-hidden border border-brand-gold/12 hover:border-brand-gold/35 bg-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-terracotta"
                aria-label={`View ${dish.name}`}
                style={{ transform: 'translateZ(0)' }}
              >
                {/* Image */}
                <div
                  className="overflow-hidden w-full bg-brand-charcoal-2"
                  style={{ aspectRatio: '4/3' }}
                >
                  <DishImage
                    dish={dish}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Name row */}
                <div className="px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-center justify-between gap-2">
                  <span
                    className="text-brand-charcoal font-medium leading-snug"
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(0.875rem, 2vw, 1.05rem)',
                    }}
                  >
                    {dish.name}
                  </span>
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-cream-dark border border-brand-gold/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden="true"
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M2 5h6M5 2l3 3-3 3"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-brand-terracotta"
                      />
                    </svg>
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="reveal mt-14 text-center flex flex-col items-center gap-4">
            <p
              className="text-brand-charcoal/65"
              style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontStyle: 'italic' }}
            >
              Visit Us for a Fresh Meal
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Sree+Saravana+Bhavan+Tirupur+G.H"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MapPin className="w-4 h-4" />
              Get Directions
            </a>
          </div>

        </div>
      </section>

      {activeDish && <Lightbox dish={activeDish} onClose={closeLightbox} />}
    </>
  );
}
