import { Award, BadgeCheck, Droplets, Trees } from 'lucide-react';

const PILLARS = [
  {
    id: 'bis-isi',
    title: 'BIS & ISI Certified',
    description:
      'Every sheet and pine board is BIS certified and complies with strict ISI standards for strength and resin bonding.',
    bgClass: 'bg-terracotta-card',
    Icon: BadgeCheck,
  },
  {
    id: 'heritage',
    title: '20 Years in Kashmir',
    description:
      'Two decades of Kashmiri timber expertise delivering calibrated plywood and plyboards across the region.',
    bgClass: 'bg-light-primary-container',
    Icon: Award,
  },
  {
    id: 'grades',
    title: 'MR, BWR & BWP Grades',
    description:
      'Available across every thickness with moisture-resistant and boiling-water-proof phenolic resin cores.',
    bgClass: 'bg-light-primary',
    Icon: Droplets,
  },
  {
    id: 'timber',
    title: 'Seasoned Pine & Hardwood',
    description:
      'Mountain-seasoned pine battens and high-density veneers treated against borers, termites, and warping.',
    bgClass: 'bg-light-secondary',
    Icon: Trees,
  },
];

export function ManufacturingPillars() {
  return (
    <section
      aria-label="Manufacturing Pillars"
      className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin -mt-8 md:-mt-12 w-full"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-gutter-md items-stretch">
        {PILLARS.map(({ id, title, description, bgClass, Icon }) => (
          <article
            key={id}
            className={`${bgClass} text-light-on-primary rounded-lg p-5 sm:p-gutter-lg shadow-lg flex flex-col gap-gutter-sm h-full`}
          >
            <Icon className="h-7 w-7 sm:h-8 sm:w-8 text-light-on-primary-container shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <h2 className="font-title text-title-lg text-light-on-primary">{title}</h2>
            <p className="font-body text-body-sm text-light-on-primary-container text-pretty">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
