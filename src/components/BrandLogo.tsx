import {useState} from 'react';
import {LOGO_URL, SITE_INFO} from '../config/siteConfig';

interface BrandLogoProps {
  size: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: {
    outer: 'h-9 w-9 logo-ring p-[2.5px]',
    fallbackText: 'text-xs',
  },
  md: {
    outer: 'h-11 w-11 logo-ring p-[3px]',
    fallbackText: 'text-sm',
  },
  lg: {
    outer: 'h-48 w-48 sm:h-56 sm:w-56 lg:h-72 lg:w-72 logo-ring-lg',
    fallbackText: 'text-4xl',
  },
};

/**
 * Menampilkan logo bulat Terapi Tapak Kilat Malang dari satu variabel LOGO_URL.
 * Dilengkapi bingkai emas lembut dan fallback elegan jika gambar gagal dimuat.
 */
export function BrandLogo({size, className = ''}: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);
  const config = SIZE_MAP[size];

  return (
    <div
      className={`relative shrink-0 rounded-full ${config.outer} ${className}`}
    >
      <div className="h-full w-full overflow-hidden rounded-full bg-teal-obsidian">
        {!hasError ? (
          <img
            src={LOGO_URL}
            alt={`Logo ${SITE_INFO.nama}`}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full scale-[1.03] object-cover"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-primary to-teal-obsidian font-serif font-semibold text-gold-light ${config.fallbackText}`}
            aria-label={`Inisial ${SITE_INFO.nama}`}
          >
            TK
          </div>
        )}
      </div>
    </div>
  );
}
