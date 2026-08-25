import { useState, useEffect } from 'react';
import { Phone, MapPin, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About',    href: '#about'          },
  { label: 'Menu',     href: '#menu-highlights' },
  { label: 'Why Us',   href: '#why-us'          },
  { label: 'Reviews',  href: '#reviews'         },
  { label: 'Location', href: '#location'        },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* ── Logo ── */}
          <a href="#home" className="flex flex-col leading-none" onClick={close}>
            <span
              className={`font-serif text-xl sm:text-2xl font-semibold tracking-tight transition-colors duration-300 ${
                scrolled ? 'text-brand-charcoal' : 'text-brand-cream'
              }`}
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Sree Saravana Bhavan
            </span>
            <span className="section-label mt-0.5" style={{ fontSize: '0.58rem' }}>
              Tirupur G.H · Pure Vegetarian
            </span>
          </a>

          {/* ── Desktop links ── */}
          <ul className="hidden md:flex items-center gap-x-8 list-none m-0 p-0">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    scrolled
                      ? 'text-brand-charcoal/70 hover:text-brand-terracotta'
                      : 'text-brand-cream/75 hover:text-brand-cream'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* ── Desktop CTAs ── */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Sree+Saravana+Bhavan+Tirupur+G.H"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest transition-colors duration-200 ${
                scrolled ? 'text-brand-charcoal/60 hover:text-brand-terracotta' : 'text-brand-cream/60 hover:text-brand-gold-light'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              Directions
            </a>
            <a href="tel:+918428884333" className="btn-primary text-sm px-5 py-2.5">
              <Phone className="w-3.5 h-3.5" />
              Call Now
            </a>
          </div>

          {/* ── Mobile: call icon + hamburger ── */}
          <div className="flex md:hidden items-center gap-3">
            <a
              href="tel:+918428884333"
              aria-label="Call the restaurant"
              className="btn-primary px-3 py-2.5"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className={`p-2 rounded-xl transition-colors ${
                scrolled
                  ? 'text-brand-charcoal hover:bg-brand-charcoal/8'
                  : 'text-brand-cream hover:bg-white/10'
              }`}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile full-screen drawer ── */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={close}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-brand-charcoal/40 backdrop-blur-sm" />
        </div>
      )}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-4/5 max-w-xs bg-brand-cream shadow-2xl flex flex-col md:hidden transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-brand-gold/15">
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold text-brand-charcoal" style={{ fontFamily: 'var(--font-serif)' }}>
              Sree Saravana Bhavan
            </span>
            <span className="section-label mt-0.5" style={{ fontSize: '0.58rem' }}>
              Tirupur G.H
            </span>
          </div>
          <button
            onClick={close}
            aria-label="Close menu"
            className="p-2 rounded-xl text-brand-charcoal hover:bg-brand-charcoal/6 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-6 py-8 flex flex-col gap-1 overflow-y-auto">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              className="py-3.5 px-2 text-base font-medium text-brand-charcoal/80 hover:text-brand-terracotta border-b border-brand-gold/10 transition-colors"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Bottom CTAs */}
        <div className="px-6 py-6 flex flex-col gap-3 border-t border-brand-gold/15">
          <a
            href="tel:+918428884333"
            onClick={close}
            className="btn-primary w-full justify-center"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Sree+Saravana+Bhavan+Tirupur+G.H"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="btn-outline btn-outline-dark w-full justify-center"
          >
            <MapPin className="w-4 h-4" />
            Get Directions
          </a>
        </div>
      </div>
    </>
  );
}
