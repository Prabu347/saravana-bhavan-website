import { Star } from 'lucide-react';

const stats = [
  {
    value: '3.9 / 5',
    label: '≈ 1,477 Google Reviews',
    accent: true,
  },
  {
    value: '₹1 – ₹200',
    label: 'Budget-Friendly Range',
  },
  {
    value: '100% Veg',
    label: 'Pure Vegetarian Kitchen',
  },
  {
    value: '6 AM – 10 PM',
    label: 'Open Every Day',
  },
];

export default function TrustBar() {
  return (
    <section
      className="bg-brand-charcoal border-b border-white/5"
      aria-label="Key restaurant information"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/8 divide-y lg:divide-y-0">
          {stats.map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center text-center px-6 py-7 gap-1"
            >
              {s.accent && (
                <div className="flex items-center gap-1 mb-0.5">
                  {[1,2,3,4].map((j) => (
                    <Star key={j} className="w-3 h-3 star-filled fill-current" />
                  ))}
                  <Star className="w-3 h-3 text-white/20" />
                </div>
              )}
              <span
                className="text-brand-cream font-medium"
                style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', letterSpacing: '0.01em' }}
              >
                {s.value}
              </span>
              <span className="text-white/45 text-xs tracking-wide" style={{ fontFamily: 'var(--font-sans)' }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
