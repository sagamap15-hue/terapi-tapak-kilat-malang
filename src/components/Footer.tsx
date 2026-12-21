import {Eye} from 'lucide-react';
import {NAV_LINKS, SITE_INFO} from '../config/siteConfig';
import {BrandLogo} from './BrandLogo';
import {FacebookIcon, YouTubeIcon} from './SocialIcons';
import {TikTokIcon} from './TikTokIcon';

interface FooterProps {
  viewerCount: number | null;
}

/**
 * Footer bernuansa hitam obsidian dengan logo kecil, nama, slogan, media sosial,
 * jumlah pengunjung website, dan hak cipta.
 */
export function Footer({viewerCount}: FooterProps) {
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
          </nav>
        </div>

        {/* Tautan media sosial resmi */}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-sm">
          <a
            href={SITE_INFO.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-gold-light transition-colors hover:text-white"
          >
            <TikTokIcon className="h-4 w-4" />
            <span>TikTok</span>
          </a>
          <a
            href={SITE_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-gold-light transition-colors hover:text-white"
          >
            <YouTubeIcon className="h-4 w-4" />
            <span>YouTube</span>
          </a>
          <a
            href={SITE_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-gold-light transition-colors hover:text-white"
          >
            <FacebookIcon className="h-4 w-4" />
            <span>Facebook</span>
          </a>
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-line/70 pt-5 text-xs text-parchment-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {SITE_INFO.hakCiptaTahun} {SITE_INFO.nama}. Hak cipta
            dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold tabular-nums text-gold-light">
              <Eye className="h-3.5 w-3.5 shrink-0" />
              <span>
                {viewerCount !== null
                  ? new Intl.NumberFormat('id-ID').format(viewerCount)
                  : '—'}{' '}
                views
              </span>
            </span>
            <span>{SITE_INFO.kota}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
