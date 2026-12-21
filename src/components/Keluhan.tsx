import {useRef} from 'react';
import {
  Activity,
  Bone,
  Brain,
  ChevronLeft,
  ChevronRight,
  Droplet,
  Flame,
  HeartPulse,
  Info,
  PersonStanding,
  Stethoscope,
  Thermometer,
  Waves,
  Wind,
  Zap,
} from 'lucide-react';
import {
  KELUHAN_CATATAN,
  KELUHAN_LIST,
  type KeluhanIconKey,
} from '../config/siteConfig';
import {Reveal} from './Reveal';

const KELUHAN_ICON_MAP: Record<KeluhanIconKey, typeof Bone> = {
  bone: Bone,
  spine: PersonStanding,
  nerve: Zap,
  heart: HeartPulse,
  recovery: Brain,
  stomach: Thermometer,
  drop: Droplet,
  flame: Flame,
  tingle: Waves,
  back: Activity,
  neck: Stethoscope,
  lung: Wind,
  shoulder: PersonStanding,
};

/**
 * Daftar keluhan yang dilayani dalam format geser ke samping (horizontal scroll)
 * agar ringkas dan nyaman dijelajahi di HP maupun desktop.
 */
export function Keluhan() {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const container = scrollRef.current;
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.72, 240);
    container.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section id="keluhan" className="bg-canvas py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-gold-light">
                Cakupan Layanan
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Keluhan yang Dilayani
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-parchment-muted sm:text-base">
                Geser ke samping untuk melihat berbagai keluhan yang dapat
                dikonsultasikan dan dilayani bersama kami.
              </p>
            </div>

            {/* Tombol geser kiri/kanan */}
            <div className="flex items-center gap-2 self-end">
              <button
                type="button"
                onClick={() => scrollByAmount('left')}
                aria-label="Geser daftar keluhan ke kiri"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-gold-light transition-colors hover:border-gold hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount('right')}
                aria-label="Geser daftar keluhan ke kanan"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-gold-light transition-colors hover:border-gold hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Jalur geser ke samping (2 baris ringkas) */}
        <Reveal delayMs={60}>
          <div
            ref={scrollRef}
            className="scrollbar-subtle mt-7 -mx-4 flex overflow-x-auto px-4 pb-3 snap-x snap-mandatory sm:mx-0 sm:px-0"
          >
            <div className="grid grid-flow-col grid-rows-2 gap-3 auto-cols-[215px] sm:auto-cols-[240px]">
              {KELUHAN_LIST.map((item) => {
                const Icon = KELUHAN_ICON_MAP[item.icon];
                return (
                  <div
                    key={item.id}
                    className="snap-start flex items-center gap-3 rounded-xl border border-line bg-surface px-3.5 py-3 transition-colors duration-150 hover:border-gold/60 hover:bg-surface-elevated"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/30 bg-canvas-deep text-gold-light">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <p className="text-sm font-semibold leading-snug text-parchment">
                      {item.nama}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <p className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-parchment-subtle sm:items-center">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-light sm:mt-0" />
            <span>{KELUHAN_CATATAN}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
