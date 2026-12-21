import {useState} from 'react';
import {
  Activity,
  Droplets,
  HandHeart,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import {
  LAYANAN_LIST,
  type LayananIconKey,
  type LayananItem,
} from '../config/siteConfig';
import {formatRupiah} from '../utils/format';
import {Reveal} from './Reveal';

interface LayananProps {
  quantities: Record<string, number>;
  onAdd: (item: LayananItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onOpenCart: () => void;
}

const ICON_MAP: Record<LayananIconKey, typeof HandHeart> = {
  terapi: HandHeart,
  bekam: Droplets,
  fisioterapi: Activity,
  paket: Sparkles,
};

/**
 * Thumbnail kotak ringkas untuk kartu pricelist dengan fallback ikon.
 */
function ServiceThumbnail({item}: {item: LayananItem}) {
  const [failed, setFailed] = useState(false);
  const Icon = ICON_MAP[item.icon];

  return (
    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-canvas-deep sm:h-28 sm:w-28">
      {!failed ? (
        <img
          src={item.gambar}
          alt={`Foto layanan ${item.nama}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] ${
            item.gambarClass ?? 'object-center'
          }`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface to-canvas-deep text-gold-light">
          <Icon className="h-8 w-8 opacity-80" />
        </div>
      )}
    </div>
  );
}

/**
 * Daftar layanan dan harga dengan tata letak ringkas (compact),
 * foto khusus tiap layanan, tombol Tambah, dan kontrol jumlah + / −.
 */
export function Layanan({
  quantities,
  onAdd,
  onUpdateQty,
  onOpenCart,
}: LayananProps) {
  const totalSelected = Object.values(quantities).reduce(
    (sum, qty) => sum + qty,
    0
  );

  return (
    <section
      id="layanan"
      className="border-y border-line bg-canvas-alt py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-gold-light">
                Tarif Transparan
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Layanan &amp; Harga
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-parchment-muted sm:text-base">
                Pilih layanan yang dibutuhkan ke keranjang, lalu lanjutkan
                pendaftaran via WhatsApp.
              </p>
            </div>

            {totalSelected > 0 && (
              <button
                type="button"
                onClick={onOpenCart}
                className="inline-flex min-h-10 items-center justify-center gap-2 self-start whitespace-nowrap rounded-xl border border-gold/50 bg-surface px-4 py-2 text-xs font-bold text-gold-light shadow-sm transition-colors hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light sm:self-auto sm:text-sm cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="tabular-nums">
                  Lihat Keranjang ({totalSelected})
                </span>
              </button>
            )}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {LAYANAN_LIST.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            const qty = quantities[item.id] ?? 0;
            const isPaket = Boolean(item.hemat);

            return (
              <Reveal key={item.id} delayMs={idx * 50}>
                <article
                  className={`group flex h-full items-center gap-3.5 rounded-2xl border p-3.5 shadow-sm transition-[border-color,background-color] duration-150 sm:gap-4 sm:p-4 ${
                    isPaket
                      ? 'border-gold/65 bg-surface-gold hover:border-gold-light'
                      : 'border-line bg-surface hover:border-gold/50'
                  }`}
                >
                  {/* Foto thumbnail ringkas */}
                  <ServiceThumbnail item={item} />

                  {/* Konten, Harga & Tombol */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-parchment-subtle">
                          <Icon className="h-3.5 w-3.5 shrink-0 text-gold-light" />
                          <span>{item.kategori}</span>
                        </span>
                        {item.hemat && (
                          <span className="text-[11px] font-extrabold tabular-nums text-gold-light">
                            Hemat {formatRupiah(item.hemat)}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1 font-serif text-lg font-bold leading-snug text-white sm:text-xl">
                        {item.nama}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-parchment-muted sm:text-[13px]">
                        {item.deskripsi}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-line/70">
                      <p className="font-sans text-lg font-extrabold tabular-nums text-gold-light sm:text-xl">
                        {formatRupiah(item.harga)}
                      </p>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAdd(item)}
                          className="inline-flex min-h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-teal-primary px-3.5 py-1.5 text-xs font-bold text-white transition-colors duration-150 hover:bg-teal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light sm:text-sm cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5 shrink-0" />
                          <span>Tambah</span>
                        </button>
                      ) : (
                        <div
                          className="inline-flex items-center gap-1 rounded-lg border border-gold/45 bg-canvas-deep p-0.5"
                          aria-label={`Jumlah ${item.nama}`}
                        >
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Kurangi jumlah ${item.nama}`}
                            className="flex h-8 w-8 items-center justify-center rounded-md text-gold-light transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-gold-light cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-extrabold tabular-nums text-white sm:text-sm">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Tambah jumlah ${item.nama}`}
                            className="flex h-8 w-8 items-center justify-center rounded-md bg-gold text-canvas-deep transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-gold-light cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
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
