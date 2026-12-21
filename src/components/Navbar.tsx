import {useState} from 'react';
import {Menu, ShoppingBag, X} from 'lucide-react';
import {NAV_LINKS, SITE_INFO} from '../config/siteConfig';
import {BrandLogo} from './BrandLogo';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

/**
 * Navbar sticky satu baris bernuansa hijau gelap-emerald dengan aksen emas.
 */
export function Navbar({cartCount, onOpenCart}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas-deep/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Identitas Brand */}
        <a
          href="#beranda"
          className="flex min-w-0 items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
        >
          <BrandLogo size="sm" />
          <span className="truncate font-serif text-base font-semibold tracking-tight text-parchment sm:text-lg">
            {SITE_INFO.nama}
          </span>
        </a>

        {/* Menu Navigasi Desktop */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 text-sm font-semibold text-parchment-muted transition-colors duration-150 hover:border-gold hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Tombol Keranjang & Menu Mobile */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang, ${cartCount} layanan dipilih`}
            className="relative flex h-10 items-center gap-2 rounded-full border border-gold/40 bg-teal-primary px-3.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-teal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0 text-gold-light" />
            <span className="hidden whitespace-nowrap sm:inline">Keranjang</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-light px-1 text-xs font-extrabold tabular-nums text-canvas-deep">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-parchment transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light lg:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Navigasi Mobile */}
      {menuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-line bg-canvas px-4 py-3 lg:hidden"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-parchment transition-colors hover:bg-surface hover:text-gold-light"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
