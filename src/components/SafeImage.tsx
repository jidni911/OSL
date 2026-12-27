import { useState, type CSSProperties } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  style?: CSSProperties;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  style,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-stone-900 via-stone-800 to-orange-950 text-stone-200 p-6 ${className}`}
      >
        <Building2 className="w-8 h-8 text-orange-500 mb-3" strokeWidth={1.5} />
        {fallbackLabel ? (
          <span className="text-xs font-medium tracking-wide text-stone-300 text-center">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={style}
      className={className}
    />
  );
}
