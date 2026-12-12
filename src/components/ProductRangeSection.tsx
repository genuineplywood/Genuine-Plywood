import { ENGINEERING_SPECS, PRODUCT_RANGES, ProductRangeCard } from '../data/catalog';
import { TimberImage } from './TimberImage';

interface ProductRangeSectionProps {
  onSelectRangeAction: (actionType: ProductRangeCard['actionType']) => void;
}

function RangeFeatureCard({
  card,
  onSelectRangeAction,
}: {
  card: ProductRangeCard;
  onSelectRangeAction: (actionType: ProductRangeCard['actionType']) => void;
}) {
  return (
    <article className="bg-light-surface-container-lowest rounded-lg shadow-md border border-light-outline-variant overflow-hidden flex flex-col h-full transition-transform duration-150 hover:-translate-y-0.5">
      <div className="aspect-[4/3] w-full bg-light-surface-container overflow-hidden">
        <TimberImage
          src={card.imageUrl}
          alt={card.imageAlt}
          className="w-full h-full object-cover"
          fallbackLabel={card.title}
          variant="light"
        />
      </div>
      <div className="p-5 sm:p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm text-light-primary tabular-nums">
            {card.kicker}
          </span>
          <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
            {card.title}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {card.description}
          </p>
        </div>
        <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            {card.footerLabel}
          </span>
          <button
            type="button"
            onClick={() => onSelectRangeAction(card.actionType)}
            className="inline-flex items-center justify-center px-4 py-2 min-h-[44px] sm:min-h-[40px] rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="font-label text-label-md">{card.actionLabel}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductRangeSection({ onSelectRangeAction }: ProductRangeSectionProps) {
  return (
    <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-12 md:py-section-lg">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg md:mb-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase tracking-widest text-light-primary">
            Our Product Range
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Engineered Sheets &amp; Solid Pine Boards
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
          Every sheet is pressed under controlled heat and pressure to deliver high screw-holding capacity and dimensional stability.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {PRODUCT_RANGES.map((card) => (
          <RangeFeatureCard
            key={card.id}
            card={card}
            onSelectRangeAction={onSelectRangeAction}
          />
        ))}
      </div>

      <div className="mt-gutter-xl pt-gutter-xl border-t border-light-outline-variant">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase tracking-widest text-light-primary">
              Core Engineering Standards
            </span>
            <h3 className="font-display text-headline-lg md:text-display-md text-light-on-surface text-balance">
              Standard Specifications Across Every Sheet
            </h3>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            Applied uniformly across our entire plywood and solid pine board lineup—ensuring pest immunity, millimetric flatness, and a solid void-free core.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {ENGINEERING_SPECS.map((spec) => (
            <RangeFeatureCard
              key={spec.id}
              card={spec}
              onSelectRangeAction={onSelectRangeAction}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
