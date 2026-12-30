import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  /** Optional fallback label shown only if the remote image fails to load */
  fallbackLabel?: string;
}

/**
 * Resilient image component that sets `referrerPolicy="no-referrer"` for external
 * hosted assets and renders a clean gym-themed placeholder if loading fails.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-surface-container-low text-on-surface-variant p-4 text-center ${className}`}
      >
        <Dumbbell className="w-7 h-7 text-primary/70" aria-hidden="true" />
        <span className="text-body-sm font-medium max-w-[180px] leading-snug">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
