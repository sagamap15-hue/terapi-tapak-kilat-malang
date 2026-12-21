/**
 * Konfigurasi terpusat untuk website Terapi Tapak Kilat Malang.
 * Semua data penting (logo, foto tempat, kontak, TikTok, alamat, jadwal,
 * layanan beserta ilustrasinya, keluhan, dan video testimoni) dikumpulkan
 * di sini agar mudah diperbarui.
 */

// ------------------------------------------------------------------
// LOGO, FOTO TEMPAT & IDENTITAS
// Untuk mengganti logo atau foto tempat, cukup ubah variabel di bawah.
// ------------------------------------------------------------------
export const LOGO_URL =
  '/assets/aistudio/6d80aea9-4737-49a8-90dc-160a0c9169e4_910c6a1f.jpeg';

export const FOTO_TEMPAT_URL = '/assets/aistudio/IMG_9945_17cbcf02.jpeg';

export const SITE_INFO = {
  nama: 'Terapi Tapak Kilat Malang',
  namaSingkat: 'Tapak Kilat Malang',
  slogan: 'Melayani, Mengutamakan Kenyamanan.',
  kota: 'Kota Malang, Jawa Timur',
  // Format internasional tanpa tanda + untuk link wa.me
  whatsappNumber: '6282132106561',
  // Format tampilan nomor telepon untuk pengguna
  whatsappDisplay: '0821 3210 6561',
  pesanWaUmum:
    'Halo Terapi Tapak Kilat Malang, saya ingin mendapatkan informasi layanan dan pendaftaran.',
  // Media sosial resmi
  tiktokHandle: '@tapakkilatmalang',
  tiktokUrl:
    'https://www.tiktok.com/@tapakkilatmalang?_r=1&_t=ZS-9CPQhcZ7CSO',
  youtubeHandle: '@tapakkilatmalang',
  youtubeUrl: 'https://youtube.com/@tapakkilatmalang?si=Ef76UTWHPZ4UanHK',
  facebookLabel: 'Facebook',
  facebookUrl:
    'https://www.facebook.com/share/1MPRZvS7nX/?mibextid=wwXIfr',
  alamat:
    'Jl. Mayjend Sungkono Gg. 7 No. 14, Kelurahan Buring, Kecamatan Kedungkandang, Kota Malang, Jawa Timur.',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'Jl. Mayjend Sungkono Gg. 7 No. 14, Kelurahan Buring, Kecamatan Kedungkandang, Kota Malang, Jawa Timur'
    ),
  hakCiptaTahun: 2026,
};

// ------------------------------------------------------------------
// MENU NAVIGASI
// ------------------------------------------------------------------
export const NAV_LINKS = [
  {label: 'Tentang', href: '#tentang'},
  {label: 'Layanan', href: '#layanan'},
  {label: 'Keluhan', href: '#keluhan'},
  {label: 'Testimoni', href: '#testimoni'},
  {label: 'Jadwal', href: '#jadwal'},
  {label: 'Lokasi', href: '#lokasi'},
];

// ------------------------------------------------------------------
// TEKS TENTANG KAMI (sesuai naskah resmi)
// ------------------------------------------------------------------
export const TENTANG_PARAGRAF: string[] = [
  'Terapi Tapak Kilat Malang merupakan tempat layanan terapi yang hadir untuk membantu masyarakat mendapatkan pelayanan dengan mengutamakan kenyamanan dan kebutuhan setiap individu.',
  'Kami menyediakan tiga layanan utama, yaitu Bekam, Terapi, dan Fisioterapi. Pelayanan diberikan dengan memperhatikan kondisi dan kebutuhan masing-masing pasien.',
  'Kami memahami bahwa setiap orang memiliki keluhan dan kondisi yang berbeda. Karena itu, kami mengutamakan pelayanan yang ramah, komunikasi yang baik, serta kenyamanan selama menjalani layanan.',
];

// ------------------------------------------------------------------
// LAYANAN & HARGA (dilengkapi gambar ilustrasi khusus per layanan)
// ------------------------------------------------------------------
export type LayananIconKey = 'terapi' | 'bekam' | 'fisioterapi' | 'paket';

export interface LayananItem {
  id: string;
  nama: string;
  harga: number;
  deskripsi: string;
  icon: LayananIconKey;
  kategori: string;
  gambar: string;
  gambarClass?: string;
  hemat?: number;
}

export const LAYANAN_LIST: LayananItem[] = [
  {
    id: 'jasa-terapi',
    nama: 'Terapi Fisik',
    harga: 100000,
    deskripsi:
      'Layanan terapi fisik terarah sesuai kondisi dan kenyamanan pasien.',
    icon: 'terapi',
    kategori: 'Layanan Utama',
    gambar: '/assets/images/jasa-terapi.jpg',
    gambarClass: 'object-center',
  },
  {
    id: 'fisioterapi',
    nama: 'Fisioterapi',
    harga: 100000,
    deskripsi:
      'Pendampingan fisioterapi ramah menyesuaikan kebutuhan gerak tubuh.',
    icon: 'fisioterapi',
    kategori: 'Layanan Utama',
    gambar: '/assets/aistudio/a2a61dc5-9479-447b-bf7e-687bd2178f79_18336216.jpeg',
    // Fokus ke area lampu inframerah dan punggung pasien
    gambarClass: 'object-[50%_38%]',
  },
  {
    id: 'bekam',
    nama: 'Bekam',
    harga: 100000,
    deskripsi:
      'Pelayanan bekam dengan perhatian penuh pada kebersihan dan kenyamanan.',
    icon: 'bekam',
    kategori: 'Layanan Utama',
    gambar: '/assets/aistudio/bbaeb99c-780a-4831-b754-cb42b7d81e68_4bf71996.jpeg',
    // Fokus ke area punggung dan kop bekam agar tepi blur tidak dominan
    gambarClass: 'object-[50%_47%] scale-[1.22]',
  },
  {
    id: 'paket-terapi-bekam',
    nama: 'Pijat & Bekam',
    harga: 175000,
    deskripsi:
      'Paket gabungan pijat/terapi dan bekam dalam satu kunjungan.',
    icon: 'paket',
    kategori: 'Paket Pilihan',
    gambar: '/assets/images/paket-terapi-bekam.jpg',
    gambarClass: 'object-center',
    hemat: 25000,
  },
];

// ------------------------------------------------------------------
// KELUHAN YANG DILAYANI
// Tanpa klaim "menyembuhkan" atau janji hasil apa pun.
// ------------------------------------------------------------------
export type KeluhanIconKey =
  | 'bone'
  | 'spine'
  | 'nerve'
  | 'heart'
  | 'recovery'
  | 'stomach'
  | 'drop'
  | 'flame'
  | 'tingle'
  | 'back'
  | 'neck'
  | 'lung'
  | 'shoulder';

export interface KeluhanItem {
  id: string;
  nama: string;
  icon: KeluhanIconKey;
}

export const KELUHAN_CATATAN =
  'Layanan disesuaikan dengan kondisi dan kebutuhan masing-masing pasien.';

export const KELUHAN_LIST: KeluhanItem[] = [
  {id: 'nyeri-sendi-lutut', nama: 'Nyeri sendi lutut', icon: 'bone'},
  {id: 'hnp-saraf-kejepit', nama: 'HNP (saraf kejepit)', icon: 'spine'},
  {id: 'neuropati-diabetik', nama: 'Neuropati diabetik', icon: 'nerve'},
  {id: 'keluhan-jantung', nama: 'Keluhan jantung', icon: 'heart'},
  {id: 'pemulihan-pascastroke', nama: 'Pemulihan pascastroke', icon: 'recovery'},
  {id: 'gerd-asam-lambung', nama: 'GERD (asam lambung)', icon: 'stomach'},
  {id: 'kolesterol-tinggi', nama: 'Kolesterol tinggi', icon: 'drop'},
  {id: 'asam-urat', nama: 'Asam urat', icon: 'flame'},
  {id: 'kebas-dan-kesemutan', nama: 'Kebas dan kesemutan', icon: 'tingle'},
  {id: 'sakit-pinggang', nama: 'Sakit pinggang', icon: 'back'},
  {id: 'leher-kaku', nama: 'Leher kaku', icon: 'neck'},
  {
    id: 'sesak-napas-nyeri-dada',
    nama: 'Sesak napas dan nyeri dada',
    icon: 'lung',
  },
  {id: 'nyeri-bahu', nama: 'Nyeri bahu', icon: 'shoulder'},
];

// ------------------------------------------------------------------
// TESTIMONI VIDEO
// Cara menambahkan atau mengganti video:
// 1. Cari slot yang ingin diisi (Testimoni 1, 2, atau 3).
// 2. Isi properti `url` dengan salah satu format berikut:
//    - Link pendek TikTok (contoh: 'https://vt.tiktok.com/ZSGtVG7ac/')
//      -> tampil sebagai kartu video interaktif yang membuka TikTok.
//    - Link penuh video TikTok (contoh: 'https://www.tiktok.com/@user/video/1234567890')
//      -> otomatis diputar langsung via embed TikTok.
//    - Link YouTube biasa / Shorts / youtu.be / embed.
//    - Atau link langsung ke file video .mp4 (misal '/videos/testimoni-1.mp4').
// 3. Ubah `aspectRatio` menjadi '9:16' untuk video vertikal (Reels/TikTok/Shorts)
//    atau '16:9' untuk video mendatar (YouTube reguler).
// ------------------------------------------------------------------
export interface VideoTestimoniItem {
  id: string;
  judul: string;
  keterangan: string;
  url: string;
  aspectRatio: '9:16' | '16:9';
  poster?: string;
}

export const VIDEO_TESTIMONI: VideoTestimoniItem[] = [
  {
    id: 'testimoni-1',
    judul: 'Video Testimoni 1',
    keterangan: 'Dokumentasi kunjungan pasien di @tapakkilatmalang',
    url: 'https://vt.tiktok.com/ZSGtVG7ac/',
    aspectRatio: '9:16',
  },
  {
    id: 'testimoni-2',
    judul: 'Video Testimoni 2',
    keterangan: 'Dokumentasi layanan terapi di @tapakkilatmalang',
    url: 'https://vt.tiktok.com/ZSGtVb5E6/',
    aspectRatio: '9:16',
  },
  {
    id: 'testimoni-3',
    judul: 'Video Testimoni 3',
    keterangan: 'Cerita pengalaman pengunjung @tapakkilatmalang',
    url: 'https://vt.tiktok.com/ZSGtqrRGp/',
    aspectRatio: '9:16',
  },
];

// ------------------------------------------------------------------
// JADWAL PRAKTIK & PILIHAN JAM KUNJUNGAN
// ------------------------------------------------------------------
export interface JadwalHariItem {
  hari: string;
  jam: string;
  libur: boolean;
}

export const JADWAL_RINGKAS = {
  bukaLabel: 'Senin–Kamis dan Sabtu–Minggu',
  jamOperasional: '08.00–15.00 WIB',
  liburHari: 'Jumat',
};

export const JADWAL_MINGGUAN: JadwalHariItem[] = [
  {hari: 'Senin', jam: '08.00 – 15.00 WIB', libur: false},
  {hari: 'Selasa', jam: '08.00 – 15.00 WIB', libur: false},
  {hari: 'Rabu', jam: '08.00 – 15.00 WIB', libur: false},
  {hari: 'Kamis', jam: '08.00 – 15.00 WIB', libur: false},
  {hari: 'Jumat', jam: 'LIBUR', libur: true},
  {hari: 'Sabtu', jam: '08.00 – 15.00 WIB', libur: false},
  {hari: 'Minggu', jam: '08.00 – 15.00 WIB', libur: false},
];

export const JAM_KUNJUNGAN_OPTIONS: string[] = [
  '08.00 WIB',
  '09.00 WIB',
  '10.00 WIB',
  '11.00 WIB',
  '12.00 WIB',
  '13.00 WIB',
  '14.00 WIB',
  '15.00 WIB',
];

export const CART_STORAGE_KEY = 'tapak_kilat_malang_cart_v1';
