import { STITCH_IMAGES } from '../data/catalog';
import { TimberImage } from './TimberImage';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-espresso-dark text-light-on-primary-container border-t border-light-on-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-8 md:py-gutter-xl flex flex-col gap-gutter-lg">
        {/* Line 1: Brand & Quick Quote / Navigation Option above Contact */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-gutter-md">
          <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-gutter-md">
            <TimberImage
              src={STITCH_IMAGES.logo}
              alt="Genuine Plywood Industries"
              className="h-9 w-auto object-contain logo-white-hd"
              variant="logo"
            />
            <span className="font-body text-body-sm text-light-on-primary-container">
              Genuine Plywood Industries · Kashmir · BIS Certified &amp; ISI Standards Compliant
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-gutter-lg">
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('products');
              }}
              className="font-label text-label-md text-light-on-primary-container hover:text-light-on-primary transition-colors duration-150 whitespace-nowrap"
            >
              Products
            </a>
            <a
              href="#specifications"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('specifications');
              }}
              className="font-label text-label-md text-light-on-primary-container hover:text-light-on-primary transition-colors duration-150 whitespace-nowrap"
            >
              Catalog
            </a>
            <a
              href="#quote"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('quote');
              }}
              className="font-label text-label-md text-light-on-primary hover:text-accent-warm transition-colors duration-150 whitespace-nowrap"
            >
              Request Quote
            </a>
          </div>
        </div>

        {/* Line 2: Direct Contact Line */}
        <div className="pt-gutter-md border-t border-light-on-primary/10 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-gutter-md text-center sm:text-left">
          <span className="font-label text-label-sm uppercase tracking-wider text-light-on-primary-container/75">
            Contact Us
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-gutter-lg">
            <a
              href="tel:8899440556"
              className="font-label text-label-md text-light-on-primary-container hover:text-light-on-primary tabular-nums transition-colors duration-150"
            >
              8899440556
            </a>
            <a
              href="mailto:genuineplywood@gmail.com"
              className="font-label text-label-md text-light-on-primary-container hover:text-light-on-primary transition-colors duration-150"
            >
              genuineplywood@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
