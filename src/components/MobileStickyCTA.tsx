import { Phone, MapPin } from 'lucide-react';

export default function MobileStickyCTA() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-brand-charcoal border-t border-brand-gold/20 pb-safe shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
      <div className="flex items-center">
        <a
          href="tel:+918428884333"
          className="flex-1 flex flex-col items-center justify-center py-3 px-2 gap-1 text-brand-cream hover:bg-brand-charcoal-2 transition-colors active:bg-brand-charcoal-2"
          aria-label="Call Now"
          style={{ minHeight: '56px' }}
        >
          <Phone className="w-5 h-5 text-brand-terracotta" />
          <span className="text-[10px] uppercase tracking-wider font-semibold" style={{ fontFamily: 'var(--font-sans)' }}>Call Now</span>
        </a>
        <div className="w-px h-8 bg-brand-gold/15" aria-hidden="true" />
        <a
          href="https://www.google.com/maps/search/?api=1&query=Sree+Saravana+Bhavan+Tirupur+G.H"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-3 px-2 gap-1 text-brand-cream hover:bg-brand-charcoal-2 transition-colors active:bg-brand-charcoal-2"
          aria-label="Get Directions"
          style={{ minHeight: '56px' }}
        >
          <MapPin className="w-5 h-5 text-brand-gold" />
          <span className="text-[10px] uppercase tracking-wider font-semibold" style={{ fontFamily: 'var(--font-sans)' }}>Directions</span>
        </a>
      </div>
    </div>
  );
}
