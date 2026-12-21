import {ArrowDown, MessageCircle} from 'lucide-react';
import {SITE_INFO} from '../config/siteConfig';
import {buildGeneralWhatsAppUrl} from '../utils/format';
import {BrandLogo} from './BrandLogo';
import {FacebookIcon, YouTubeIcon} from './SocialIcons';
import {TikTokIcon} from './TikTokIcon';

/**
 * Bagian Hero utama bernuansa hitam obsidian-charcoal dan emas antik
 * yang selaras dengan logo Terapi Tapak Kilat Malang.
 */
export function Hero() {
  const waUrl = buildGeneralWhatsAppUrl();

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-canvas-deep text-parchment"
    >
      {/* Latar gradasi halus selaras cincin emas & aura lembut pada logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 42%, rgba(207, 160, 62, 0.22) 0%, rgba(11, 12, 15, 0) 50%), radial-gradient(circle at 22% 20%, rgba(72, 66, 138, 0.16) 0%, rgba(11, 12, 15, 0) 48%), radial-gradient(circle at 18% 85%, rgba(180, 92, 34, 0.12) 0%, rgba(11, 12, 15, 0) 42%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="flex flex-col-reverse items-center gap-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Kolom Teks & Tombol Aksi */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="text-sm font-semibold tracking-wide text-gold-light">
              Terapi Fisik • Fisioterapi • Bekam • Pijat &amp; Bekam
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.1rem,5vw,3.6rem)] font-bold leading-[1.12] tracking-tight text-white">
              {SITE_INFO.nama}
            </h1>

            <p className="mt-4 font-serif text-lg italic text-gold-light sm:text-xl lg:text-2xl">
              &ldquo;{SITE_INFO.slogan}&rdquo;
            </p>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-parchment-muted lg:mx-0">
              Layanan terapi yang ramah, tenang, dan disesuaikan dengan kondisi
              serta kebutuhan setiap individu di {SITE_INFO.kota}.
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
              <a
                href="#layanan"
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gold px-7 py-3 text-sm font-extrabold text-canvas-deep shadow-sm transition-colors duration-150 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
              >
                <span>Pesan Sekarang</span>
                <ArrowDown className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-gold/55 bg-surface/60 px-7 py-3 text-sm font-bold text-white transition-colors duration-150 hover:border-gold-light hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-gold-light" />
                <span>Hubungi WhatsApp</span>
              </a>
            </div>

            {/* Tautan otomatis klik ke TikTok, YouTube, dan Facebook */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 lg:justify-start">
              <a
                href={SITE_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-parchment-muted transition-colors hover:text-gold-light"
              >
                <TikTokIcon className="h-4 w-4 shrink-0 text-gold-light" />
                <span>TikTok</span>
              </a>
              <a
                href={SITE_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-parchment-muted transition-colors hover:text-gold-light"
              >
                <YouTubeIcon className="h-4 w-4 shrink-0 text-gold-light" />
                <span>YouTube</span>
              </a>
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-parchment-muted transition-colors hover:text-gold-light"
              >
                <FacebookIcon className="h-4 w-4 shrink-0 text-gold-light" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Kolom Logo Medallion Besar */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full border border-gold-light/25 sm:-inset-6"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-8 hidden rounded-full border border-gold-light/12 sm:block"
              />
              <div className="relative rounded-full shadow-[0_24px_64px_-12px_rgba(0,0,0,0.75)]">
                <BrandLogo size="lg" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-canvas-deep via-gold to-canvas-deep opacity-75"
      />
    </section>
  );
}
