import {NAV_LINKS, SITE_INFO} from '../config/siteConfig';
import {BrandLogo} from './BrandLogo';
import {TikTokIcon} from './TikTokIcon';

/**
 * Footer bernuansa hijau obsidian dengan logo kecil, nama, slogan, TikTok, dan hak cipta.
 */
export function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-canvas-deep text-parchment">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <BrandLogo size="md" />
            <div>
              <p className="font-serif text-lg font-bold text-white">
                {SITE_INFO.nama}
              </p>
              <p className="mt-0.5 text-sm italic text-gold-light">
                {SITE_INFO.slogan}
              </p>
            </div>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-parchment-muted"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-gold-light"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SITE_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-gold-light transition-colors hover:text-white"
            >
              <TikTokIcon className="h-3.5 w-3.5" />
              <span>{SITE_INFO.tiktokHandle}</span>
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-line pt-6 text-xs text-parchment-subtle sm:flex sm:items-center sm:justify-between">
          <p>
            &copy; {SITE_INFO.hakCiptaTahun} {SITE_INFO.nama}. Hak cipta
            dilindungi.
          </p>
          <p className="mt-1 sm:mt-0">{SITE_INFO.kota}</p>
        </div>
      </div>
    </footer>
  );
}
