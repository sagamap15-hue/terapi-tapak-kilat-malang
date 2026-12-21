import {useState} from 'react';
import {ExternalLink, MapPin, MessageCircle} from 'lucide-react';
import {FOTO_TEMPAT_URL, SITE_INFO} from '../config/siteConfig';
import {buildGeneralWhatsAppUrl} from '../utils/format';
import {Reveal} from './Reveal';
import {FacebookIcon, YouTubeIcon} from './SocialIcons';
import {TikTokIcon} from './TikTokIcon';

/**
 * Bagian Lokasi Praktik (dilengkapi foto tempat asli) dan Hubungi Kami
 * beserta tautan otomatis klik ke WhatsApp, TikTok, YouTube, dan Facebook.
 */
export function Lokasi() {
  const [photoError, setPhotoError] = useState(false);
  const waUrl = buildGeneralWhatsAppUrl();

  return (
    <section
      id="lokasi"
      className="border-t border-line bg-canvas-alt py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Kartu Lokasi Praktik + Foto Tempat */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-md lg:col-span-7">
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-canvas-deep">
                {!photoError ? (
                  <img
                    src={FOTO_TEMPAT_URL}
                    alt={`Foto tempat praktik ${SITE_INFO.nama}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-surface to-canvas-deep text-gold-light">
                    <MapPin className="h-10 w-10 opacity-75" />
                    <p className="mt-2 text-sm font-semibold">
                      {SITE_INFO.nama}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-sm font-semibold text-gold-light">
                    Kunjungi Kami
                  </p>
                  <h2 className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-white">
                    Lokasi Praktik
                  </h2>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-parchment-muted">
                    {SITE_INFO.alamat}
                  </p>
                </div>

                <div className="mt-7">
                  <a
                    href={SITE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-teal-primary px-6 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-teal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light sm:w-auto"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-gold-light" />
                    <span>Buka di Google Maps</span>
                    <ExternalLink className="h-4 w-4 shrink-0 opacity-85" />
                  </a>
                </div>
              </div>
            </div>

            {/* Kartu Hubungi Kami */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line-gold/60 bg-canvas-deep p-6 text-parchment shadow-md sm:p-8 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full opacity-30"
                style={{
                  background:
                    'radial-gradient(circle, rgba(207,160,62,0.45) 0%, rgba(11,12,15,0) 70%)',
                }}
              />

              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/45 bg-surface text-gold-light">
                  <MessageCircle className="h-6 w-6" />
                </div>

                <h2 className="mt-5 font-serif text-3xl font-bold tracking-tight text-white">
                  Hubungi Kami
                </h2>

                <p className="mt-4 text-base leading-relaxed text-parchment-muted">
                  Untuk mendapatkan informasi layanan dan pendaftaran, silakan
                  hubungi:
                </p>

                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-xs font-semibold text-gold-light">
                    WhatsApp
                  </p>
                  <p className="mt-1 font-sans text-2xl font-extrabold tabular-nums tracking-tight text-white sm:text-3xl">
                    {SITE_INFO.whatsappDisplay}
                  </p>
                </div>

                {/* Daftar Media Sosial Resmi */}
                <div className="mt-5 border-t border-line pt-5">
                  <p className="text-xs font-semibold text-gold-light">
                    Media Sosial Resmi
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    <a
                      href={SITE_INFO.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-10 items-center justify-between gap-2 rounded-xl border border-line bg-surface/65 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:border-gold/60 hover:bg-surface-elevated"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <TikTokIcon className="h-4 w-4 text-gold-light" />
                        <span>TikTok {SITE_INFO.tiktokHandle}</span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-parchment-subtle" />
                    </a>

                    <a
                      href={SITE_INFO.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-10 items-center justify-between gap-2 rounded-xl border border-line bg-surface/65 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:border-gold/60 hover:bg-surface-elevated"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <YouTubeIcon className="h-4 w-4 text-gold-light" />
                        <span>YouTube {SITE_INFO.youtubeHandle}</span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-parchment-subtle" />
                    </a>

                    <a
                      href={SITE_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-10 items-center justify-between gap-2 rounded-xl border border-line bg-surface/65 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:border-gold/60 hover:bg-surface-elevated"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <FacebookIcon className="h-4 w-4 text-gold-light" />
                        <span>Facebook {SITE_INFO.namaSingkat}</span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-parchment-subtle" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative mt-7">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gold px-6 py-3 text-sm font-extrabold text-canvas-deep transition-colors duration-150 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Chat WhatsApp Sekarang</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
