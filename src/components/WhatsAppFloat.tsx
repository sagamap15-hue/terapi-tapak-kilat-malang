import {MessageCircle} from 'lucide-react';
import {SITE_INFO} from '../config/siteConfig';
import {buildGeneralWhatsAppUrl} from '../utils/format';

/**
 * Tombol WhatsApp melayang di pojok kanan bawah.
 */
export function WhatsAppFloat() {
  const waUrl = buildGeneralWhatsAppUrl();

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Hubungi ${SITE_INFO.nama} via WhatsApp`}
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full border border-gold/70 bg-teal-primary text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-[transform,background-color] duration-150 hover:scale-105 hover:bg-teal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3.5"
    >
      <MessageCircle className="h-6 w-6 shrink-0 text-gold-light" />
      <span className="hidden whitespace-nowrap text-sm font-bold sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
