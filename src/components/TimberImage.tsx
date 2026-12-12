import { useState } from 'react';
import { Layers } from 'lucide-react';

interface TimberImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'dark' | 'light';
}

export function TimberImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  variant = 'light',
}: TimberImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {

    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center ${
          variant === 'dark'
            ? 'bg-gradient-to-br from-espresso-deep via-light-primary-container to-espresso-dark text-light-on-primary-container'
            : 'bg-gradient-to-br from-light-surface-container via-light-surface-container-low to-light-surface-dim text-light-on-surface-variant'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="h-8 w-8 opacity-75" aria-hidden="true" />
        <span className="font-label text-label-sm uppercase tracking-wider opacity-85">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
