import {ExternalLink, Play} from 'lucide-react';
import {SITE_INFO, VIDEO_TESTIMONI} from '../config/siteConfig';
import {
  getTikTokEmbedUrl,
  getYouTubeEmbedUrl,
  isDirectVideoFile,
  isTikTokUrl,
} from '../utils/format';
import {BrandLogo} from './BrandLogo';
import {Reveal} from './Reveal';
import {TikTokIcon} from './TikTokIcon';

/**
 * Bagian Testimoni Video dengan profil resmi TikTok @tapakkilatmalang dan 3 slot
 * video yang mudah diganti lewat array VIDEO_TESTIMONI di src/config/siteConfig.ts.
 *
 * Mendukung:
 * - Tautan pendek TikTok (https://vt.tiktok.com/...) -> kartu interaktif menuju video TikTok
 * - Tautan lengkap TikTok (@user/video/ID) -> embed player TikTok otomatis
 * - Tautan YouTube (watch / shorts / youtu.be / embed) -> embed iframe otomatis
 * - File video langsung (.mp4 / .webm / .ogg) -> pemutar video HTML5
 */
export function Testimoni() {
  return (
    <section
      id="testimoni"
      className="border-y border-line bg-canvas-alt py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-gold-light">
                Cerita Kunjungan
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Testimoni Video
              </h2>
              <p className="mt-3 text-base leading-relaxed text-parchment-muted">
                Tonton dokumentasi pengalaman pengunjung langsung di akun TikTok
                resmi Terapi Tapak Kilat Malang.
              </p>
            </div>

            <a
              href={SITE_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-xl border border-gold/55 bg-canvas-deep px-5 py-2.5 text-sm font-bold text-gold-light transition-colors duration-150 hover:border-gold-light hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light sm:self-auto"
            >
              <TikTokIcon className="h-4 w-4 shrink-0" />
              <span>Ikuti {SITE_INFO.tiktokHandle}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEO_TESTIMONI.map((video, index) => {
            const ytEmbedUrl = getYouTubeEmbedUrl(video.url);
            const ttEmbedUrl = getTikTokEmbedUrl(video.url);
            const isMp4 = isDirectVideoFile(video.url);
            const isTikTokLink = isTikTokUrl(video.url);
            const aspectClass =
              video.aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16]';

            return (
              <Reveal key={video.id} delayMs={index * 70}>
                <article className="mx-auto flex h-full w-full max-w-sm flex-col lg:max-w-none">
                  <div
                    className={`relative w-full overflow-hidden rounded-2xl border border-line-gold/55 bg-canvas-deep shadow-lg ${aspectClass}`}
                  >
                    {ytEmbedUrl ? (
                      <iframe
                        src={ytEmbedUrl}
                        title={video.judul}
                        className="h-full w-full"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : ttEmbedUrl ? (
                      <iframe
                        src={ttEmbedUrl}
                        title={video.judul}
                        className="h-full w-full"
                        loading="lazy"
                        allow="fullscreen"
                        allowFullScreen
                      />
                    ) : isMp4 ? (
                      <video
                        src={video.url}
                        poster={video.poster}
                        controls
                        preload="metadata"
                        className="h-full w-full object-cover"
                      >
                        Browser Anda tidak mendukung pemutar video HTML5.
                      </video>
                    ) : isTikTokLink ? (
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Tonton ${video.judul} di TikTok`}
                        className="group relative flex h-full w-full flex-col justify-between p-6 text-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gold-light"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 36%, rgba(207, 160, 62, 0.22) 0%, rgba(23, 22, 27, 0.96) 56%, rgba(11, 12, 15, 1) 100%)',
                        }}
                      >
                        {/* Bagian Atas: Identitas Akun */}
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 text-left">
                            <BrandLogo size="sm" />
                            <div>
                              <p className="text-xs font-bold text-white">
                                {SITE_INFO.tiktokHandle}
                              </p>
                              <p className="text-[11px] text-parchment-subtle">
                                Video TikTok
                              </p>
                            </div>
                          </div>
                          <TikTokIcon className="h-5 w-5 text-gold-light opacity-90" />
                        </div>

                        {/* Bagian Tengah: Tombol Putar */}
                        <div className="flex flex-col items-center">
                          <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold/70 bg-canvas-deep/80 text-gold-light shadow-[0_0_40px_rgba(201,155,61,0.22)] transition-transform duration-200 group-hover:scale-105 group-hover:border-gold-light">
                            <Play className="ml-1 h-8 w-8 fill-gold-light/90" />
                          </div>
                          <p className="mt-5 font-serif text-2xl font-bold text-white">
                            {video.judul}
                          </p>
                          <p className="mt-2 max-w-[24ch] text-xs leading-relaxed text-parchment-muted">
                            {video.keterangan}
                          </p>
                        </div>

                        {/* Bagian Bawah: Ajakan Tonton */}
                        <div className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-gold/45 bg-teal-primary/90 px-4 py-2.5 text-sm font-bold text-white transition-colors group-hover:bg-teal-hover">
                          <TikTokIcon className="h-4 w-4 shrink-0 text-gold-light" />
                          <span>Tonton di TikTok</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" />
                        </div>
                      </a>
                    ) : (
                      /* Placeholder rapi saat URL video masih kosong */
                      <div
                        className="flex h-full w-full flex-col items-center justify-center px-6 text-center"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 35%, rgba(207, 160, 62, 0.2) 0%, rgba(11, 12, 15, 1) 70%)',
                        }}
                      >
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-light/50 bg-white/5 text-gold-light">
                          <Play className="ml-0.5 h-7 w-7" />
                        </div>
                        <p className="mt-5 font-serif text-lg font-semibold text-white">
                          Video testimoni segera hadir
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-white">
                        {video.judul}
                      </h3>
                      {video.keterangan && (
                        <p className="mt-1 text-sm text-parchment-muted">
                          {video.keterangan}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
