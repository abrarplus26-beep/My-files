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
        className={`flex flex-col items-center justify-center bg-[#EFE8FF] dark:bg-[#251A40] text-[#121313] dark:text-[#F4F4F5] ${className}`.trim()}
      >
        <User className="h-10 w-10 opacity-80" aria-hidden="true" />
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
