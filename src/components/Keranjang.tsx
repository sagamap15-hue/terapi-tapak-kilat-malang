import {useEffect, useState} from 'react';
import {
  AlertCircle,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {JAM_KUNJUNGAN_OPTIONS, type LayananItem} from '../config/siteConfig';
import {
  buildOrderWhatsAppUrl,
  formatRupiah,
  getTodayDateInputValue,
  isFridayDate,
  type CheckoutFormData,
} from '../utils/format';

export interface CartEntry {
  item: LayananItem;
  jumlah: number;
}

interface KeranjangProps {
  isOpen: boolean;
  entries: CartEntry[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

const INITIAL_FORM: CheckoutFormData = {
  nama: '',
  whatsapp: '',
  tanggal: '',
  jam: JAM_KUNJUNGAN_OPTIONS[0],
  keluhan: '',
  catatan: '',
};

/**
 * Drawer keranjang belanja & formulir pendaftaran layanan menuju WhatsApp.
 * - Di desktop: slide-over dari kanan.
 * - Di HP: drawer full-width dari bawah.
 */
export function Keranjang({
  isOpen,
  entries,
  onClose,
  onUpdateQty,
  onRemove,
}: KeranjangProps) {
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [lastWaUrl, setLastWaUrl] = useState<string | null>(null);

  const totalHarga = entries.reduce(
    (sum, entry) => sum + entry.item.harga * entry.jumlah,
    0
  );
  const totalItem = entries.reduce((sum, entry) => sum + entry.jumlah, 0);

  const isSelectedFriday = isFridayDate(form.tanggal);
  const isCartEmpty = entries.length === 0;
  const isFormIncomplete =
    !form.nama.trim() ||
    !form.whatsapp.trim() ||
    !form.tanggal ||
    !form.jam ||
    isSelectedFriday;

  const isSubmitDisabled = isCartEmpty || isFormIncomplete;

  // Tutup dengan tombol Escape & kunci scroll halaman saat drawer terbuka
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFieldChange = (
    field: keyof CheckoutFormData,
    value: string
  ) => {
    setForm((prev) => ({...prev, [field]: value}));
    if (lastWaUrl) {
      setLastWaUrl(null);
    }
  };

  const handleOrderSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitDisabled) return;

    const waUrl = buildOrderWhatsAppUrl(
      form,
      entries.map((entry) => ({
        nama: entry.item.nama,
        harga: entry.item.harga,
        jumlah: entry.jumlah,
      })),
      totalHarga
    );

    setLastWaUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-labelledby="keranjang-title"
    >
      {/* Latar gelap transparan */}
      <div
        className="animate-fade-in fixed inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel Drawer: full-width dari bawah di HP, slide-over dari kanan di desktop */}
      <div className="animate-drawer-mobile sm:animate-drawer-desktop relative flex h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl border-t border-line-gold/50 bg-canvas shadow-2xl sm:h-full sm:max-w-lg sm:rounded-none sm:rounded-l-2xl sm:border-l sm:border-t-0">
        {/* Garis pegangan visual di HP */}
        <div
          className="mx-auto mt-2.5 h-1.5 w-12 rounded-full bg-line-strong sm:hidden"
          aria-hidden="true"
        />

        {/* Header Drawer */}
        <div className="flex items-center justify-between border-b border-line bg-canvas-deep px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-gold-light" />
            <h2
              id="keranjang-title"
              className="font-serif text-xl font-bold text-white"
            >
              Keranjang Layanan
            </h2>
            {totalItem > 0 && (
              <span className="text-sm font-semibold tabular-nums text-gold-light">
                ({totalItem})
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="flex h-9 w-9 items-center justify-center rounded-full text-parchment-muted transition-colors hover:bg-surface hover:text-white focus-visible:outline-2 focus-visible:outline-gold-light cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Isi Scrollable */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {isCartEmpty ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-surface text-gold-light">
                <ShoppingBag className="h-8 w-8 opacity-80" />
              </div>
              <p className="mt-4 font-serif text-xl font-semibold text-white">
                Keranjang masih kosong
              </p>
              <p className="mt-2 max-w-xs text-sm text-parchment-muted">
                Silakan pilih layanan Terapi, Bekam, atau Fisioterapi terlebih
                dahulu.
              </p>
              <a
                href="#layanan"
                onClick={onClose}
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-gold px-6 py-2.5 text-sm font-extrabold text-canvas-deep transition-colors hover:bg-gold-light"
              >
                Pilih Layanan
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Daftar Item Keranjang */}
              <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
                {entries.map(({item, jumlah}) => (
                  <li key={item.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-line bg-canvas-deep">
                          <img
                            src={item.gambar}
                            alt={item.nama}
                            referrerPolicy="no-referrer"
                            className={`h-full w-full object-cover ${
                              item.gambarClass ?? 'object-center'
                            }`}
                          />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-sans text-base font-bold text-white">
                            {item.nama}
                          </h3>
                          <p className="mt-0.5 text-sm tabular-nums text-parchment-subtle">
                            {formatRupiah(item.harga)} / sesi
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Hapus ${item.nama}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-parchment-subtle transition-colors hover:bg-libur-bg hover:text-libur-text cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-1 rounded-xl border border-gold/35 bg-canvas-deep p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Kurangi jumlah ${item.nama}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-gold-light transition-colors hover:bg-surface cursor-pointer"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-7 text-center text-sm font-extrabold tabular-nums text-white">
                          {jumlah}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Tambah jumlah ${item.nama}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold text-canvas-deep transition-colors hover:bg-gold-light cursor-pointer"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="text-sm font-extrabold tabular-nums text-gold-light">
                        {formatRupiah(item.harga * jumlah)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Ringkasan Total */}
              <div className="flex items-center justify-between rounded-xl border border-gold/50 bg-surface-gold px-4 py-3.5">
                <span className="text-sm font-bold text-parchment">
                  Total Keseluruhan
                </span>
                <span className="text-xl font-extrabold tabular-nums text-gold-light">
                  {formatRupiah(totalHarga)}
                </span>
              </div>

              {/* Form Data Kunjungan */}
              <form
                id="checkout-form"
                onSubmit={handleOrderSubmit}
                className="space-y-4"
              >
                <p className="font-serif text-lg font-bold text-white">
                  Data Pendaftaran
                </p>

                <div>
                  <label
                    htmlFor="form-nama"
                    className="mb-1.5 block text-sm font-bold text-parchment"
                  >
                    Nama lengkap <span className="text-libur-text">*</span>
                  </label>
                  <input
                    id="form-nama"
                    type="text"
                    required
                    value={form.nama}
                    onChange={(e) => handleFieldChange('nama', e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-white placeholder:text-parchment-subtle/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="form-wa"
                    className="mb-1.5 block text-sm font-bold text-parchment"
                  >
                    Nomor WhatsApp <span className="text-libur-text">*</span>
                  </label>
                  <input
                    id="form-wa"
                    type="tel"
                    inputMode="tel"
                    required
                    value={form.whatsapp}
                    onChange={(e) =>
                      handleFieldChange('whatsapp', e.target.value)
                    }
                    placeholder="Contoh: 081234567890"
                    className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm tabular-nums text-white placeholder:text-parchment-subtle/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="form-tanggal"
                      className="mb-1.5 block text-sm font-bold text-parchment"
                    >
                      Tanggal kunjungan{' '}
                      <span className="text-libur-text">*</span>
                    </label>
                    <input
                      id="form-tanggal"
                      type="date"
                      required
                      min={getTodayDateInputValue()}
                      value={form.tanggal}
                      onChange={(e) =>
                        handleFieldChange('tanggal', e.target.value)
                      }
                      aria-invalid={isSelectedFriday}
                      className={`w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm tabular-nums text-white focus:outline-none focus:ring-2 ${
                        isSelectedFriday
                          ? 'border-libur-border focus:border-libur-text focus:ring-libur-text/25'
                          : 'border-line focus:border-gold focus:ring-gold/25'
                      }`}
                    />
                    {isSelectedFriday && (
                      <p
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-libur-text"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>Hari Jumat kami libur</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="form-jam"
                      className="mb-1.5 block text-sm font-bold text-parchment"
                    >
                      Jam kunjungan <span className="text-libur-text">*</span>
                    </label>
                    <select
                      id="form-jam"
                      required
                      value={form.jam}
                      onChange={(e) => handleFieldChange('jam', e.target.value)}
                      className="w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm tabular-nums text-white focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                    >
                      {JAM_KUNJUNGAN_OPTIONS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="form-keluhan"
                    className="mb-1.5 block text-sm font-bold text-parchment"
                  >
                    Keluhan{' '}
                    <span className="font-normal text-parchment-subtle">
                      (opsional)
                    </span>
                  </label>
                  <textarea
                    id="form-keluhan"
                    rows={2}
                    value={form.keluhan}
                    onChange={(e) =>
                      handleFieldChange('keluhan', e.target.value)
                    }
                    placeholder="Ceritakan keluhan yang sedang dirasakan"
                    className="w-full resize-none rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-white placeholder:text-parchment-subtle/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="form-catatan"
                    className="mb-1.5 block text-sm font-bold text-parchment"
                  >
                    Catatan{' '}
                    <span className="font-normal text-parchment-subtle">
                      (opsional)
                    </span>
                  </label>
                  <input
                    id="form-catatan"
                    type="text"
                    value={form.catatan}
                    onChange={(e) =>
                      handleFieldChange('catatan', e.target.value)
                    }
                    placeholder="Catatan tambahan untuk kunjungan Anda"
                    className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-white placeholder:text-parchment-subtle/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                  />
                </div>

                {lastWaUrl && (
                  <p className="rounded-xl border border-gold/40 bg-surface-gold px-3.5 py-2.5 text-xs leading-relaxed text-parchment">
                    Jika WhatsApp tidak terbuka otomatis,{' '}
                    <a
                      href={lastWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-gold-light underline"
                    >
                      klik di sini untuk mengirim pesanan
                    </a>
                    .
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Footer Tombol Checkout */}
        {!isCartEmpty && (
          <div className="border-t border-line bg-canvas-deep px-5 py-4 sm:px-6">
            <button
              type="submit"
              form="checkout-form"
              disabled={isSubmitDisabled}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-extrabold text-canvas-deep transition-colors duration-150 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light disabled:cursor-not-allowed disabled:bg-surface disabled:text-parchment-subtle cursor-pointer"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              <span>Pesan via WhatsApp</span>
            </button>
            {isFormIncomplete && (
              <p className="mt-2 text-center text-xs text-parchment-subtle">
                {isSelectedFriday
                  ? 'Silakan pilih tanggal selain hari Jumat.'
                  : 'Lengkapi nama, nomor WhatsApp, dan tanggal kunjungan terlebih dahulu.'}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
