import { Phone, MapPin, Clock, ArrowUp } from 'lucide-react';

const links = [
  { label: 'About',    href: '#about'          },
  { label: 'Menu',     href: '#menu-highlights' },
  { label: 'Why Us',   href: '#why-us'          },
  { label: 'Reviews',  href: '#reviews'         },
  { label: 'Location', href: '#location'        },
];

export default function Footer() {
  return (
    <footer
      className="bg-brand-charcoal border-t border-white/6"
      style={{ color: 'rgba(255,255,255,0.5)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Brand column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div>
              <p
                className="text-brand-cream font-semibold mb-1"
                style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}
              >
                Sree Saravana Bhavan
              </p>
              <span className="section-label text-brand-gold" style={{ fontSize: '0.6rem' }}>
                Tirupur G.H · Pure Vegetarian · South Indian Cuisine
              </span>
            </div>
            <p
              className="text-sm leading-relaxed max-w-sm"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Serving authentic South Indian vegetarian cuisine on Dharapuram Main Road, Tiruppur, Tamil Nadu — fresh every day, all year round.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h3
              className="text-brand-cream/80 text-xs font-semibold uppercase tracking-wider mb-1"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm hover:text-brand-gold transition-colors"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h3
              className="text-brand-cream/80 text-xs font-semibold uppercase tracking-wider mb-1"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Contact & Hours
            </h3>
            <ul className="flex flex-col gap-3.5 text-sm" style={{ fontFamily: 'var(--font-sans)' }}>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-brand-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>Dharapuram Main Road, Pudur Privu, Tiruppur, Tamil Nadu 641604</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" aria-hidden="true" />
                <a href="tel:+918428884333" className="hover:text-brand-gold transition-colors font-medium text-brand-cream/75">
                  +91 84288 84333
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" aria-hidden="true" />
                <span>Every Day · 6:00 AM – 10:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 pt-6 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          <p>© {new Date().getFullYear()} Sree Saravana Bhavan (Tirupur G.H). All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 hover:text-brand-gold transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
