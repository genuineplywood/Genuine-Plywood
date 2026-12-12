import { useState } from 'react';
import { Menu, Plus, Table2, X } from 'lucide-react';
import { STITCH_IMAGES } from '../data/catalog';
import { TimberImage } from './TimberImage';

interface HeroBandProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroBand({ onNavigate }: HeroBandProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <div className="relative bg-espresso-deep text-light-on-primary overflow-hidden">
      <TimberImage
        src={STITCH_IMAGES.heroWorkshop}
        alt="Precision stacked hardwood plywood sheets and timber workshop"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
        variant="dark"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-deep via-espresso-deep/85 to-espresso-deep/40" />

      {/* Top Navigation */}
      <header className="relative z-20 max-w-7xl mx-auto px-page-margin py-gutter-lg flex items-center justify-between gap-8 border-b border-light-on-primary/10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="flex items-center gap-gutter-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-warm rounded"
        >
          <TimberImage
            src={STITCH_IMAGES.logo}
            alt="Genuine Plywood Industries Logo"
            className="h-11 w-auto object-contain logo-white-hd"
            variant="logo"
          />
          <span className="font-headline text-title-lg text-light-on-primary leading-tight whitespace-nowrap shrink-0">
            Genuine Plywood Industries
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          <a
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('products');
            }}
            className="font-label text-label-lg text-light-on-primary hover:text-accent-warm hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-warm rounded"
          >
            Products
          </a>
          <a
            href="#specifications"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('specifications');
            }}
            className="font-label text-label-lg text-light-on-primary/90 hover:text-accent-warm hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-warm rounded"
          >
            Individual Catalog
          </a>
          <a
            href="#craftsmanship"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('craftsmanship');
            }}
            className="font-label text-label-lg text-light-on-primary/90 hover:text-accent-warm hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-warm rounded"
          >
            Kashmir Heritage
          </a>
          <a
            href="#quote"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('quote');
            }}
            className="font-label text-label-lg text-light-on-primary/90 hover:text-accent-warm hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-warm rounded"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('quote')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[40px] rounded bg-terracotta-card text-light-on-primary hover:bg-accent transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-warm"
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-label-lg whitespace-nowrap shrink-0">Request Quote</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded border border-light-on-primary/20 text-light-on-primary hover:bg-light-on-primary/10 transition-colors duration-150 cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="relative z-20 md:hidden max-w-7xl mx-auto px-page-margin py-gutter-md bg-espresso-dark/95 border-b border-light-on-primary/15 flex flex-col gap-2"
        >
          <a
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('products');
            }}
            className="font-label text-label-lg text-light-on-primary hover:text-accent-warm py-2.5 min-h-[44px] flex items-center"
          >
            Products
          </a>
          <a
            href="#specifications"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('specifications');
            }}
            className="font-label text-label-lg text-light-on-primary hover:text-accent-warm py-2.5 min-h-[44px] flex items-center"
          >
            Individual Catalog
          </a>
          <a
            href="#craftsmanship"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('craftsmanship');
            }}
            className="font-label text-label-lg text-light-on-primary hover:text-accent-warm py-2.5 min-h-[44px] flex items-center"
          >
            Kashmir Heritage
          </a>
          <a
            href="#quote"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('quote');
            }}
            className="font-label text-label-lg text-light-on-primary hover:text-accent-warm py-2.5 min-h-[44px] flex items-center"
          >
            Contact
          </a>
        </nav>
      )}

      {/* Hero Content */}
      <section id="top" className="relative z-10 max-w-7xl mx-auto px-page-margin pt-section-md pb-section-lg">
        <div className="max-w-2xl flex flex-col gap-gutter-lg">
          <span className="font-label text-label-md uppercase tracking-widest text-accent-warm">
            BIS Certified · ISI Standards · 20 Years in Kashmir
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
            Kashmir’s Finest
            <span className="block text-accent-warm">Plywood &amp; Pine</span>
            Craftsmanship
          </h1>
          <p className="font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty">
            For over 20 years in the Kashmir Valley, Genuine Plywood Industries has manufactured BIS-certified, ISI-compliant plywood (6mm to 19mm) and solid pine boards (19mm to 25mm) in MR, BWR, and BWP grades.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              onClick={() => handleLinkClick('specifications')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded bg-terracotta-card text-light-on-primary hover:bg-accent transition-colors duration-150 shadow-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-warm"
            >
              <Table2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg">Explore Product Catalog</span>
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('craftsmanship')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded border border-light-on-primary/30 text-light-on-primary hover:bg-light-on-primary/10 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-warm"
            >
              <span className="font-label text-label-lg">Our Kashmir Legacy</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
