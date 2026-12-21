import {CalendarClock, Clock} from 'lucide-react';
import {JADWAL_MINGGUAN, JADWAL_RINGKAS} from '../config/siteConfig';
import {Reveal} from './Reveal';

/**
 * Bagian Jadwal Praktik mingguan dengan penanda merah lembut pada hari Jumat (LIBUR).
 */
export function Jadwal() {
  return (
    <section id="jadwal" className="bg-canvas py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Ringkasan Jadwal */}
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-gold-light">
                Waktu Pelayanan
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Jadwal Praktik
              </h2>
              <div className="mt-4 h-0.5 w-14 bg-gold" aria-hidden="true" />

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-surface text-gold-light">
                    <CalendarClock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      {JADWAL_RINGKAS.bukaLabel}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold tabular-nums text-parchment-muted">
                      <Clock className="h-4 w-4 text-gold-light" />
                      <span>Pukul {JADWAL_RINGKAS.jamOperasional}</span>
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-libur-border bg-libur-bg px-4 py-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-libur-text">
                      Hari {JADWAL_RINGKAS.liburHari}
                    </span>
                    <span className="rounded-full border border-libur-border bg-canvas-deep/50 px-3 py-0.5 text-xs font-extrabold text-libur-text">
                      LIBUR
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-libur-text/90">
                    Pemesanan kunjungan tidak dapat dijadwalkan pada hari Jumat.
                  </p>
                </div>
              </div>
            </div>

            {/* Tabel Jadwal Harian */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-md">
                <ul className="divide-y divide-line">
                  {JADWAL_MINGGUAN.map((item) => (
                    <li
                      key={item.hari}
                      className={`flex items-center justify-between gap-4 px-5 py-4 sm:px-6 ${
                        item.libur ? 'bg-libur-bg/65' : ''
                      }`}
                    >
                      <span
                        className={`text-sm font-bold sm:text-base ${
                          item.libur ? 'text-libur-text' : 'text-white'
                        }`}
                      >
                        {item.hari}
                      </span>

                      {item.libur ? (
                        <span className="rounded-full border border-libur-border bg-libur-bg px-3.5 py-1 text-xs font-extrabold tracking-wide text-libur-text">
                          LIBUR
                        </span>
                      ) : (
                        <span className="text-sm font-semibold tabular-nums text-parchment-muted sm:text-base">
                          {item.jam}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
