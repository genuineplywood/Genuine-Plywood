import { useState } from 'react';
import { LayoutGrid, Table2 } from 'lucide-react';
import {
  CATALOG_ITEMS,
  CatalogItem,
  GRADE_COMPARISON,
  PINE_THICKNESSES,
  PLYWOOD_THICKNESSES,
  ProductCategory,
  ProductGrade,
  ProductLine,
} from '../data/catalog';
import { TimberImage } from './TimberImage';

export type CategoryFilter = 'all' | ProductCategory;
type ViewMode = 'grid' | 'table';

interface CatalogSectionProps {
  activeCategory: CategoryFilter;
  activeGrade: ProductGrade | null;
  activeThickness: string | null;
  onCategoryChange: (category: CategoryFilter) => void;
  onGradeToggle: (grade: ProductGrade) => void;
  onThicknessChange: (thickness: string | null) => void;
  onPrefillQuote: (productLine: ProductLine, thickness: string, grade: ProductGrade) => void;
}

const ALL_THICKNESSES = ['6mm', '8mm', '10mm', '12mm', '16mm', '18mm', '19mm', '22mm', '25mm'] as const;

export function CatalogSection({
  activeCategory,
  activeGrade,
  activeThickness,
  onCategoryChange,
  onGradeToggle,
  onThicknessChange,
  onPrefillQuote,
}: CatalogSectionProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const availableThicknesses: readonly string[] =
    activeCategory === 'plywood'
      ? PLYWOOD_THICKNESSES
      : activeCategory === 'pine'
        ? PINE_THICKNESSES
        : ALL_THICKNESSES;

  const filteredItems: CatalogItem[] = CATALOG_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesGrade = activeGrade === null || item.grade === activeGrade;
    const matchesThickness = activeThickness === null || item.thickness === activeThickness;
    return matchesCategory && matchesGrade && matchesThickness;
  });

  const filterButtons: { key: CategoryFilter; label: string }[] = [
    { key: 'all', label: 'All Products (30)' },
    { key: 'plywood', label: 'Plywood (21)' },
    { key: 'pine', label: 'Pine Boards (9)' },
  ];

  const handleResetFilters = () => {
    onCategoryChange('all');
    if (activeGrade) onGradeToggle(activeGrade);
    onThicknessChange(null);
  };

  return (
    <section
      id="specifications"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-12 md:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
        {/* Top Heading & Category / View Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase tracking-widest text-light-primary">
              BIS Certified · ISI Standards Compliant
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Complete Plywood &amp; Pine Board Catalog
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            {/* Category Filter Buttons */}
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Filter individual products"
            >
              {filterButtons.map(({ key, label }) => {
                const isActive = activeCategory === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onCategoryChange(key)}
                    aria-pressed={isActive}
                    className={`px-3.5 sm:px-4 py-2 min-h-[44px] sm:min-h-[40px] rounded font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* View Switcher */}
            <div
              className="inline-flex items-center p-1 rounded bg-light-surface-container border border-light-outline-variant"
              role="group"
              aria-label="Catalog view mode"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Visual Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-pressed={viewMode === 'table'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <Table2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Spec Table</span>
              </button>
            </div>
          </div>
        </div>

        {/* Grade Comparison Cards (Interactive grade filter toggle) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          {GRADE_COMPARISON.map((item) => {
            const isSelected = activeGrade === item.grade;
            return (
              <button
                key={item.grade}
                type="button"
                onClick={() => onGradeToggle(item.grade)}
                aria-pressed={isSelected}
                className={`text-left rounded-lg p-4 sm:p-gutter-lg border transition-colors duration-150 flex flex-col gap-gutter-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isSelected
                    ? 'bg-light-surface-container-lowest border-light-primary ring-1 ring-light-primary shadow-sm'
                    : 'bg-light-surface-container-lowest border-light-outline-variant hover:bg-light-surface-container/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="font-title text-title-lg text-light-on-surface">
                    {item.title}
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary whitespace-nowrap shrink-0">
                    {isSelected ? 'Selected · Clear' : item.badge}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Thickness Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter by thickness"
          >
            <span className="font-label text-label-md text-light-on-surface-variant mr-2">
              Thickness:
            </span>
            <button
              type="button"
              onClick={() => onThicknessChange(null)}
              aria-pressed={activeThickness === null}
              className={`px-3 py-1.5 min-h-[40px] sm:min-h-[36px] rounded font-mono text-mono-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeThickness === null
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              All
            </button>
            {availableThicknesses.map((thickness) => {
              const isSelected = activeThickness === thickness;
              return (
                <button
                  key={thickness}
                  type="button"
                  onClick={() => onThicknessChange(isSelected ? null : thickness)}
                  aria-pressed={isSelected}
                  className={`px-3 py-1.5 min-h-[40px] sm:min-h-[36px] rounded font-mono text-mono-sm tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {thickness}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-body-sm text-light-on-surface-variant">
            <span className="tabular-nums">
              Showing {filteredItems.length} of {CATALOG_ITEMS.length} products
            </span>
            {(activeCategory !== 'all' || activeGrade !== null || activeThickness !== null) && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-label text-label-md text-light-primary hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Empty State Guard */}
        {filteredItems.length === 0 ? (
          <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <p className="font-title text-title-md text-light-on-surface">
              No variants match this exact thickness and product combination.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-4 py-2 min-h-[40px] rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-accent transition-colors duration-150 cursor-pointer"
            >
              View All 30 Products
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* Visual Product Card Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group bg-light-surface-container-lowest rounded-lg border border-light-outline-variant shadow-sm overflow-hidden flex flex-col h-full transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full bg-light-surface-container overflow-hidden">
                  <TimberImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={item.applicationFocus}
                    variant="light"
                  />
                </div>

                <div className="p-5 sm:p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-mono-sm text-light-primary tabular-nums">
                      <span>{item.thickness}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category === 'plywood' ? 'Plywood' : 'Pine Board'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.certification}</span>
                    </div>

                    <h3 className="font-headline text-headline-md text-light-on-surface mt-0.5">
                      {item.name}
                    </h3>

                    <p className="font-label text-label-md text-light-on-surface-variant">
                      {item.applicationFocus}
                    </p>

                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty mt-1">
                      {item.recommendedUse}
                    </p>
                  </div>

                  <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Grade: <strong className="text-light-on-surface">{item.grade}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onPrefillQuote(item.productLine, item.thickness, item.grade)
                      }
                      className="inline-flex items-center justify-center px-4 py-2 min-h-[44px] sm:min-h-[40px] rounded bg-light-primary text-light-on-primary hover:bg-accent transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span className="font-label text-label-md">Request Quote</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Compact Spec Table View with Application Thumbnails */
          <div className="w-full overflow-x-auto rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container border-b border-light-outline-variant">
                <tr>
                  <th scope="col" className="px-gutter-lg py-gutter-md">
                    <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                      Product &amp; Application
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-lg py-gutter-md">
                    <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                      Certification
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-lg py-gutter-md">
                    <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                      Recommended Furniture &amp; Use
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-lg py-gutter-md text-right">
                    <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                      Action
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-light-surface-container-low transition-colors duration-150"
                  >
                    <td className="px-gutter-lg py-gutter-md whitespace-nowrap">
                      <div className="flex items-center gap-gutter-md">
                        <div className="w-16 h-12 rounded overflow-hidden bg-light-surface-container shrink-0 border border-light-outline-variant">
                          <TimberImage
                            src={item.imageUrl}
                            alt={item.imageAlt}
                            className="w-full h-full object-cover"
                            fallbackLabel={item.thickness}
                            variant="light"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-title text-title-md text-light-on-surface tabular-nums">
                            {item.name}
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface-variant">
                            {item.applicationFocus}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-gutter-lg py-gutter-md whitespace-nowrap">
                      <span className="font-label text-label-md text-light-on-surface-variant">
                        {item.certification}
                      </span>
                    </td>
                    <td className="px-gutter-lg py-gutter-md">
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {item.recommendedUse}
                      </span>
                    </td>
                    <td className="px-gutter-lg py-gutter-md text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          onPrefillQuote(item.productLine, item.thickness, item.grade)
                        }
                        className="font-label text-label-md text-light-primary hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
                      >
                        Request Quote
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
