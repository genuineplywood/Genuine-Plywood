import { FormEvent, useEffect, useState } from 'react';
import { BadgeCheck, CheckCircle2, Mail, Phone } from 'lucide-react';
import {
  PINE_THICKNESSES,
  PLYWOOD_THICKNESSES,
  ProductGrade,
  ProductLine,
} from '../data/catalog';

export interface QuotePrefill {
  productLine: ProductLine;
  thickness: string;
  grade: ProductGrade;
  notes?: string;
  requestId: number;
}

interface QuoteSectionProps {
  prefill: QuotePrefill | null;
}

interface SubmittedQuote {
  reference: string;
  name: string;
  contact: string;
  productLine: ProductLine;
  thickness: string;
  grade: ProductGrade;
  notes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'gpi_last_quote_inquiry';

export function QuoteSection({ prefill }: QuoteSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [productLine, setProductLine] = useState<ProductLine>('Premium Plywood');
  const [thickness, setThickness] = useState('18mm');
  const [grade, setGrade] = useState<ProductGrade>('BWP');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuote | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SubmittedQuote) : null;
    } catch {
      return null;
    }
  });
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setProductLine(prefill.productLine);
    setThickness(prefill.thickness);
    setGrade(prefill.grade);
    if (prefill.notes !== undefined) {
      setNotes(prefill.notes);
    }
    setShowSuccessBanner(false);
    setErrorMsg(null);
  }, [prefill]);

  const thicknessOptions =
    productLine === 'Premium Pine Boards' ? PINE_THICKNESSES : PLYWOOD_THICKNESSES;

  const handleProductLineChange = (nextLine: ProductLine) => {
    setProductLine(nextLine);
    const validOptions =
      nextLine === 'Premium Pine Boards' ? PINE_THICKNESSES : PLYWOOD_THICKNESSES;
    if (!(validOptions as readonly string[]).includes(thickness)) {
      setThickness(nextLine === 'Premium Pine Boards' ? '19mm' : '18mm');
    }
  };

  const validateContact = (value: string): boolean => {
    const trimmed = value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitsOnly = trimmed.replace(/\D/g, '');
    return emailPattern.test(trimmed) || digitsOnly.length >= 10;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name or company name.');
      return;
    }

    if (!validateContact(trimmedContact)) {
      setErrorMsg('Please enter a valid 10-digit phone number or email address.');
      return;
    }

    setErrorMsg(null);
    const inquiry: SubmittedQuote = {
      reference: `GPI-${Date.now().toString().slice(-6)}`,
      name: trimmedName,
      contact: trimmedContact,
      productLine,
      thickness,
      grade,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiry));
    } catch {
      // Ignore storage quota errors
    }

    setSubmittedQuote(inquiry);
    setShowSuccessBanner(true);
    setName('');
    setContact('');
    setNotes('');
  };

  return (
    <section id="quote" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-12 md:py-section-lg">
      <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant shadow-md p-5 sm:p-8 lg:p-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
        {/* Quote Header & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-light-primary">
              Direct Mill Inquiry
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Request a Custom Quote
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Share your required product line, thickness, and grade for direct mill pricing and Kashmir or regional dispatch timelines.
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md" noValidate>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="q-name" className="font-label text-label-md text-light-on-surface">
                  Full Name / Company
                </label>
                <input
                  id="q-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Company Name"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded border border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary text-body-md"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="q-phone" className="font-label text-label-md text-light-on-surface">
                  Phone or Email
                </label>
                <input
                  id="q-phone"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="e.g., 8899440556"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded border border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary text-body-md"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="q-product" className="font-label text-label-md text-light-on-surface">
                  Product Line
                </label>
                <select
                  id="q-product"
                  value={productLine}
                  onChange={(e) => handleProductLineChange(e.target.value as ProductLine)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded border border-light-outline-variant bg-light-surface text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary text-body-md"
                >
                  <option value="Premium Plywood">Plywood (6mm–19mm)</option>
                  <option value="Premium Pine Boards">Pine Boards (19mm–25mm)</option>
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="q-thickness" className="font-label text-label-md text-light-on-surface">
                  Thickness &amp; Grade
                </label>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  <select
                    id="q-thickness"
                    aria-label="Thickness"
                    value={thickness}
                    onChange={(e) => setThickness(e.target.value)}
                    className="w-full px-3 py-2.5 min-h-[44px] rounded border border-light-outline-variant bg-light-surface text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary text-body-md"
                  >
                    {thicknessOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <select
                    id="q-grade"
                    aria-label="Grade"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value as ProductGrade)}
                    className="w-full px-3 py-2.5 min-h-[44px] rounded border border-light-outline-variant bg-light-surface text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary text-body-md"
                  >
                    <option value="MR">MR Grade</option>
                    <option value="BWR">BWR Grade</option>
                    <option value="BWP">BWP Grade</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
                <label htmlFor="q-notes" className="font-label text-label-md text-light-on-surface">
                  Estimated Sheet Quantity &amp; Delivery Location
                </label>
                <textarea
                  id="q-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share approximate sheet count, sizes, or delivery city..."
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary text-body-md"
                />
              </div>

              {errorMsg && (
                <div className="sm:col-span-2 text-body-sm text-light-error font-label" role="alert">
                  {errorMsg}
                </div>
              )}

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-6 py-3 min-h-[44px] rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="font-label text-label-lg">Submit Quote Request</span>
                </button>

                {showSuccessBanner && submittedQuote && (
                  <div
                    role="status"
                    className="inline-flex items-center gap-2 font-body text-body-sm text-light-tertiary"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Inquiry {submittedQuote.reference} recorded for {submittedQuote.thickness}{' '}
                      {submittedQuote.grade} {submittedQuote.productLine}. Our mill team will reach out shortly.
                    </span>
                  </div>
                )}
              </div>
            </form>

            {submittedQuote && !showSuccessBanner && (
              <div className="pt-gutter-sm border-t border-light-outline-variant text-body-sm text-light-on-surface-variant flex flex-wrap items-center justify-between gap-2">
                <span>
                  Last inquiry: <strong className="text-light-on-surface">{submittedQuote.reference}</strong> ·{' '}
                  {submittedQuote.thickness} {submittedQuote.grade} {submittedQuote.productLine} ({submittedQuote.submittedAt})
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Contact Bar directly below Quote Form */}
        <div className="pt-gutter-lg border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
          <a
            href="tel:8899440556"
            className="flex items-center gap-gutter-sm text-light-on-surface hover:text-light-primary transition-colors duration-150"
          >
            <Phone className="h-5 w-5 text-light-primary shrink-0" aria-hidden="true" />
            <span className="font-title text-title-md tabular-nums">8899440556</span>
          </a>
          <a
            href="mailto:genuineplywood@gmail.com"
            className="flex items-center gap-gutter-sm text-light-on-surface hover:text-light-primary transition-colors duration-150 break-all"
          >
            <Mail className="h-5 w-5 text-light-primary shrink-0" aria-hidden="true" />
            <span className="font-title text-body-lg sm:text-title-md">genuineplywood@gmail.com</span>
          </a>
          <div className="flex items-center gap-gutter-sm">
            <BadgeCheck className="h-5 w-5 text-light-primary shrink-0" aria-hidden="true" />
            <span className="font-body text-body-md text-light-on-surface-variant">
              Dealer &amp; Project Bulk Pricing Available
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
