interface TikTokIconProps {
  className?: string;
}

/**
 * Ikon TikTok sederhana untuk tombol profil dan tautan video testimoni.
 */
export function TikTokIcon({className = 'h-4 w-4'}: TikTokIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V8.93a6.34 6.34 0 0 0-.96-.08A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.42a8.26 8.26 0 0 0 4.76 1.5V6.69a4.77 4.77 0 0 1-1-.0Z" />
    </svg>
  );
}
