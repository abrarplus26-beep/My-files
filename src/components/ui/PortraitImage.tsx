import { useState } from 'react';
import { User } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

interface PortraitImageProps {
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  sizes?: string;
}

export function PortraitImage({
  className = '',
  imgClassName = '',
  eager = false,
}: PortraitImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={SITE_CONFIG.portraitAlt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[var(--light-blue)] to-[var(--pale-blue)] text-[var(--navy)] ${className}`.trim()}
      >
        <User className="h-10 w-10 opacity-70" aria-hidden="true" />
        <span className="mt-2 text-xs font-medium tracking-wide">ABRAR</span>
      </div>
    );
  }

  return (
    <img
      src={SITE_CONFIG.portraitSrc}
      alt={SITE_CONFIG.portraitAlt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setHasError(true)}
      className={`object-cover object-top ${imgClassName}`.trim()}
    />
  );
}
