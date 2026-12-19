import { useState } from 'react';
import { Coffee } from 'lucide-react';

/**
 * Reusable image component with lazy loading and a graceful beige fallback block
 * when an external image fails to load.
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  darkFallback = false,
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const showFallback = !src || hasError;

  return (
    <div
      className={`relative overflow-hidden ${
        darkFallback ? 'bg-espresso/80' : 'bg-beige/70'
      } ${containerClassName}`}
    >
      {showFallback ? (
        <div
          role="img"
          aria-label={alt || 'Coffee imagery unavailable'}
          className={`flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center ${
            darkFallback ? 'bg-[#382721] text-beige/80' : 'bg-beige text-espresso/65'
          }`}
        >
          <Coffee className="h-7 w-7 opacity-60" aria-hidden="true" />
          {alt && <span className="max-w-[20ch] font-sans text-xs">{alt}</span>}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${
            isLoaded || priority ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
}
