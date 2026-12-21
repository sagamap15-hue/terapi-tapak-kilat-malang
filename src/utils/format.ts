import {SITE_INFO} from '../config/siteConfig';

/**
 * Format angka menjadi format Rupiah tanpa spasi dan tanpa desimal (contoh: Rp175.000).
 */
export function formatRupiah(nominal: number): string {
  const formatted = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(nominal);
  return `Rp${formatted}`;
}

/**
 * Mengecek apakah string tanggal (YYYY-MM-DD) jatuh pada hari Jumat.
 * Diparsing manual agar aman dari pergeseran zona waktu.
 */
export function isFridayDate(dateString: string): boolean {
  if (!dateString) return false;
  const parts = dateString.split('-').map(Number);
  if (parts.length !== 3) return false;
  const [year, month, day] = parts;
  if (!year || !month || !day) return false;
  const date = new Date(year, month - 1, day);
  return date.getDay() === 5; // 5 = Jumat
}

/**
 * Format tanggal YYYY-MM-DD ke bahasa Indonesia yang mudah dibaca.
 */
export function formatTanggalIndonesia(dateString: string): string {
  if (!dateString) return '-';
  const parts = dateString.split('-').map(Number);
  if (parts.length !== 3) return dateString;
  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Mengambil tanggal hari ini dalam format YYYY-MM-DD sesuai waktu lokal pengguna.
 */
export function getTodayDateInputValue(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Membuat URL WhatsApp umum untuk pertanyaan atau pendaftaran cepat.
 */
export function buildGeneralWhatsAppUrl(): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    SITE_INFO.pesanWaUmum
  )}`;
}

export interface PesananLineItem {
  nama: string;
  harga: number;
  jumlah: number;
}

export interface CheckoutFormData {
  nama: string;
  whatsapp: string;
  tanggal: string;
  jam: string;
  keluhan: string;
  catatan: string;
}

/**
 * Menyusun pesan pendaftaran sesuai format yang ditentukan dan menghasilkan URL wa.me.
 */
export function buildOrderWhatsAppUrl(
  form: CheckoutFormData,
  items: PesananLineItem[],
  total: number
): string {
  const daftarPesanan = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.nama} x${item.jumlah} = ${formatRupiah(
          item.harga * item.jumlah
        )}`
    )
    .join('\n');

  const tanggalLabel = formatTanggalIndonesia(form.tanggal);
  const keluhanText = form.keluhan.trim() || '-';
  const catatanText = form.catatan.trim() || '-';

  const pesan = [
    `Halo ${SITE_INFO.nama}, saya ingin mendaftar layanan:`,
    '',
    `Nama: ${form.nama.trim()}`,
    `No. WhatsApp: ${form.whatsapp.trim()}`,
    `Tanggal kunjungan: ${tanggalLabel}`,
    `Jam kunjungan: ${form.jam}`,
    `Keluhan: ${keluhanText}`,
    '',
    'Pesanan:',
    daftarPesanan,
    '',
    `Total: ${formatRupiah(total)}`,
    `Catatan: ${catatanText}`,
    '',
    'Terima kasih.',
  ].join('\n');

  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    pesan
  )}`;
}

/**
 * Mengubah URL YouTube (watch, youtu.be, shorts, atau embed) menjadi URL embed.
 * Mengembalikan null jika bukan URL YouTube yang dikenali.
 */
export function getYouTubeEmbedUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const videoId = parsed.pathname.slice(1).split('/')[0];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }

    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      if (parsed.pathname.startsWith('/embed/')) {
        return trimmed;
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const videoId = parsed.pathname.replace('/shorts/', '').split('/')[0];
        return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
      }
      const v = parsed.searchParams.get('v');
      return v ? `https://www.youtube.com/embed/${v}` : null;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Mengekstrak URL embed TikTok jika URL berupa tautan video lengkap
 * (contoh: https://www.tiktok.com/@username/video/1234567890123456789).
 */
export function getTikTokEmbedUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const match = trimmed.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/i);
  if (match && match[1]) {
    return `https://www.tiktok.com/embed/v2/${match[1]}`;
  }
  return null;
}

/**
 * Mengecek apakah URL merupakan tautan TikTok (termasuk link pendek vt.tiktok.com).
 */
export function isTikTokUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    return host.endsWith('tiktok.com');
  } catch {
    return false;
  }
}

/**
 * Mengecek apakah URL mengarah ke file video lokal/eksternal (.mp4, .webm, .ogg).
 */
export function isDirectVideoFile(rawUrl: string): boolean {
  const clean = rawUrl.trim().split('?')[0].toLowerCase();
  return (
    clean.endsWith('.mp4') || clean.endsWith('.webm') || clean.endsWith('.ogg')
  );
}
