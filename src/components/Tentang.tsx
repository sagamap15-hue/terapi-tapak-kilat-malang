import {HeartHandshake, MessageSquareHeart, ShieldCheck} from 'lucide-react';
import {TENTANG_PARAGRAF} from '../config/siteConfig';
import {Reveal} from './Reveal';

const PILAR_LAYANAN = [
  {
    judul: 'Terapi Fisik',
    keterangan: 'Disesuaikan dengan kondisi serta kebutuhan tiap individu.',
    icon: HeartHandshake,
  },
  {
    judul: 'Fisioterapi',
    keterangan: 'Didampingi dengan komunikasi yang baik dan pelayanan ramah.',
    icon: MessageSquareHeart,
  },
  {
    judul: 'Bekam',
    keterangan: 'Diperhatikan dengan standar kenyamanan dan ketenangan.',
    icon: ShieldCheck,
  },
];

/**
 * Bagian Tentang Kami dengan teks resmi Terapi Tapak Kilat Malang.
 */
export function Tentang() {
  return (
    <section id="tentang" className="bg-canvas py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Naskah Resmi Tentang Kami */}
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-gold-light">
                Mengenal Kami
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Tentang Kami
              </h2>
              <div className="mt-4 h-0.5 w-14 bg-gold" aria-hidden="true" />

              <div className="mt-6 space-y-4 text-base leading-[1.75] text-parchment-muted">
                {TENTANG_PARAGRAF.map((paragraf, index) => (
                  <p key={index} className="max-w-[65ch]">
                    {paragraf}
                  </p>
                ))}
              </div>
            </div>

            {/* Ringkasan Tiga Layanan Utama */}
            <div className="lg:col-span-5 lg:pt-12">
              <div className="divide-y divide-line rounded-2xl border border-line-gold/50 bg-surface px-6 py-2 shadow-sm">
                {PILAR_LAYANAN.map((pilar, index) => {
                  const Icon = pilar.icon;
                  return (
                    <div key={pilar.judul} className="flex items-start gap-4 py-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-canvas-deep text-gold-light">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg font-semibold text-white">
                          0{index + 1}. {pilar.judul}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-parchment-muted">
                          {pilar.keterangan}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
