import { STITCH_IMAGES } from '../data/catalog';
import { TimberImage } from './TimberImage';

const HERITAGE_STATS = [
  { value: '20+ Years', label: 'Manufacturing in Kashmir' },
  { value: 'BIS & ISI', label: 'Certified Quality Standards' },
  { value: '30 Variants', label: 'Plywood & Pine Boards' },
];

export function KashmirHeritageSection() {
  return (
    <section
      id="craftsmanship"
      className="bg-espresso-deep text-light-on-primary py-12 md:py-section-lg relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md md:gap-gutter-lg">
          <span className="font-label text-label-md uppercase tracking-widest text-accent-warm">
            Kashmir Craftsmanship · Est. 2006
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
            20 Years of Manufacturing Excellence in Kashmir
          </h2>
          <p className="font-body text-body-md sm:text-body-lg text-light-on-primary-container text-pretty">
            Rooted in the Kashmir Valley for two decades, Genuine Plywood Industries pairs regional timber heritage with BIS-certified manufacturing. Every sheet is conditioned for mountain and coastal climates alike and complies with strict ISI standards.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-gutter-md pt-gutter-sm">
            {HERITAGE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-light-on-primary/15 rounded-lg p-4 sm:p-gutter-md flex flex-col gap-gutter-xs bg-espresso-dark/60"
              >
                <span className="font-headline text-headline-md text-accent-warm tabular-nums">
                  {stat.value}
                </span>
                <span className="font-body text-body-sm text-light-on-primary-container">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="rounded-lg overflow-hidden shadow-xl border border-light-on-primary/15">
            <TimberImage
              src={STITCH_IMAGES.livingJoinery}
              alt="Custom walnut plywood wall paneling, dining table, and built-in architectural cabinetry"
              className="w-full h-60 sm:h-80 object-cover"
              fallbackLabel="Kashmir Architectural Joinery"
              variant="dark"
            />
          </div>
          {/* Circular 20 Years Heritage Seal */}
          <div className="hidden sm:flex flex-col items-center justify-center w-28 h-28 rounded-full bg-terracotta-card border-2 border-accent-warm shadow-xl text-center p-gutter-sm absolute -bottom-6 -left-6">
            <span className="font-display text-display-md-mobile text-light-on-primary leading-none tabular-nums">
              20
            </span>
            <span className="font-label text-label-sm uppercase text-light-on-primary-container mt-gutter-xs">
              Years Kashmir
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
