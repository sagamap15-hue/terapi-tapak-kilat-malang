import {useEffect, useMemo, useState} from 'react';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Jadwal} from './components/Jadwal';
import {Keluhan} from './components/Keluhan';
import {Keranjang, type CartEntry} from './components/Keranjang';
import {Layanan} from './components/Layanan';
import {Lokasi} from './components/Lokasi';
import {Navbar} from './components/Navbar';
import {Tentang} from './components/Tentang';
import {Testimoni} from './components/Testimoni';
import {WhatsAppFloat} from './components/WhatsAppFloat';
import {
  CART_STORAGE_KEY,
  LAYANAN_LIST,
  type LayananItem,
} from './config/siteConfig';
import {useViewerCount} from './hooks/useViewerCount';

type CartQuantities = Record<string, number>;

/**
 * Membaca data keranjang tersimpan dari localStorage dengan validasi ID layanan.
 */
function loadCartFromStorage(): CartQuantities {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};

    const validIds = new Set(LAYANAN_LIST.map((item) => item.id));
    const cleaned: CartQuantities = {};

    for (const [id, value] of Object.entries(parsed)) {
      if (validIds.has(id) && typeof value === 'number' && value > 0) {
        cleaned[id] = Math.floor(value);
      }
    }

    return cleaned;
  } catch {
    return {};
  }
}

export default function App() {
  const [quantities, setQuantities] = useState<CartQuantities>(() =>
    typeof window !== 'undefined' ? loadCartFromStorage() : {}
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const viewerCount = useViewerCount();

  // Simpan keranjang ke localStorage setiap ada perubahan
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Abaikan jika penyimpanan browser tidak tersedia / penuh
    }
  }, [quantities]);

  const cartEntries: CartEntry[] = useMemo(() => {
    return LAYANAN_LIST.filter((item) => (quantities[item.id] ?? 0) > 0).map(
      (item) => ({
        item,
        jumlah: quantities[item.id],
      })
    );
  }, [quantities]);

  const totalItemCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.jumlah, 0),
    [cartEntries]
  );

  const handleAddToCart = (item: LayananItem) => {
    setQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setQuantities((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const next = {...prev};
        delete next[id];
        return next;
      }
      return {...prev, [id]: nextQty};
    });
  };

  const handleRemoveItem = (id: string) => {
    setQuantities((prev) => {
      const next = {...prev};
      delete next[id];
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-canvas-deep text-parchment">
      <Navbar
        cartCount={totalItemCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Hero />
        <Tentang />
        <Layanan
          quantities={quantities}
          onAdd={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          onOpenCart={() => setIsCartOpen(true)}
        />
        <Keluhan />
        <Testimoni />
        <Jadwal />
        <Lokasi />
      </main>

      <Footer viewerCount={viewerCount} />

      <WhatsAppFloat />

      <Keranjang
        isOpen={isCartOpen}
        entries={cartEntries}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
      />
    </div>
  );
}
