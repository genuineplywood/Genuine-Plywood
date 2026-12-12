/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CatalogSection, CategoryFilter } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { HeroBand } from './components/HeroBand';
import { KashmirHeritageSection } from './components/KashmirHeritageSection';
import { ManufacturingPillars } from './components/ManufacturingPillars';
import { ProductRangeSection } from './components/ProductRangeSection';
import { QuotePrefill, QuoteSection } from './components/QuoteSection';
import {
  PINE_THICKNESSES,
  PLYWOOD_THICKNESSES,
  ProductGrade,
  ProductLine,
  ProductRangeCard,
} from './data/catalog';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeGrade, setActiveGrade] = useState<ProductGrade | null>(null);
  const [activeThickness, setActiveThickness] = useState<string | null>(null);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCategoryChange = (nextCategory: CategoryFilter) => {
    setActiveCategory(nextCategory);
    if (activeThickness) {
      const validSet: readonly string[] =
        nextCategory === 'plywood'
          ? PLYWOOD_THICKNESSES
          : nextCategory === 'pine'
            ? PINE_THICKNESSES
            : [];
      if (nextCategory !== 'all' && !validSet.includes(activeThickness)) {
        setActiveThickness(null);
      }
    }
  };

  const handleGradeToggle = (grade: ProductGrade) => {
    setActiveGrade((prev) => (prev === grade ? null : grade));
  };

  const handleSelectRangeAction = (actionType: ProductRangeCard['actionType']) => {
    if (actionType === 'filter-plywood') {
      handleCategoryChange('plywood');
      setActiveGrade(null);
      setActiveThickness(null);
      scrollToSection('specifications');
    } else if (actionType === 'filter-pine') {
      handleCategoryChange('pine');
      setActiveGrade(null);
      setActiveThickness(null);
      scrollToSection('specifications');
    } else if (actionType === 'view-all-catalog') {
      handleCategoryChange('all');
      setActiveGrade(null);
      setActiveThickness(null);
      scrollToSection('specifications');
    } else {
      setQuotePrefill({
        productLine: 'Premium Plywood',
        thickness: '18mm',
        grade: 'BWP',
        notes: 'Requesting product sample kit for beds, furniture, and architectural joinery.',
        requestId: Date.now(),
      });
      scrollToSection('quote');
    }
  };

  const handlePrefillQuote = (
    productLine: ProductLine,
    thickness: string,
    grade: ProductGrade
  ) => {
    setQuotePrefill({
      productLine,
      thickness,
      grade,
      requestId: Date.now(),
    });
    scrollToSection('quote');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface overflow-x-hidden">
      <HeroBand onNavigate={scrollToSection} />
      <ManufacturingPillars />

      <main className="flex-1">
        <ProductRangeSection onSelectRangeAction={handleSelectRangeAction} />
        <CatalogSection
          activeCategory={activeCategory}
          activeGrade={activeGrade}
          activeThickness={activeThickness}
          onCategoryChange={handleCategoryChange}
          onGradeToggle={handleGradeToggle}
          onThicknessChange={setActiveThickness}
          onPrefillQuote={handlePrefillQuote}
        />
        <KashmirHeritageSection />
        <QuoteSection prefill={quotePrefill} />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
