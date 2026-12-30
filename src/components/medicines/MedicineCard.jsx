import { CalendarClock, Building2, ArrowUpRight, Pill } from 'lucide-react';
import { StockBadge } from '../common/StockBadge';

const TONE_MAP = {
  lavender: {
    imageBg: 'bg-lavender',
    pill: 'bg-lavender-soft text-royal-purple',
    border: 'hover:border-[#CFC5FF]',
  },
  mint: {
    imageBg: 'bg-mint',
    pill: 'bg-mint-soft text-[#0E6B66]',
    border: 'hover:border-[#A8E3CC]',
  },
  peach: {
    imageBg: 'bg-peach',
    pill: 'bg-peach-soft text-[#B44647]',
    border: 'hover:border-[#F2C3B0]',
  },
  yellow: {
    imageBg: 'bg-soft-yellow',
    pill: 'bg-yellow-soft text-[#865F06]',
    border: 'hover:border-[#EED88E]',
  },
};

export function MedicineCard({ medicine, onSelect, compact = false }) {
  const tone = TONE_MAP[medicine.pastelTone] || TONE_MAP.lavender;

  return (
    <article
      className={`card-interactive group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#EFEDF7] bg-white shadow-[0_8px_24px_-14px_rgba(37,35,58,0.12)] ${tone.border}`}
    >
      {/* Product Photo Container */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden ${tone.imageBg}`}
      >
        {medicine.image ? (
          <img
            src={medicine.image}
            alt={`${medicine.name} — ${medicine.strength}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-royal-purple/50">
            <Pill className="h-14 w-14" aria-hidden="true" />
          </div>
        )}
        <div className="absolute left-3 top-3">
          <StockBadge status={medicine.stockStatus} />
        </div>
        {medicine.prescriptionRequired && (
          <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-royal-purple shadow-sm">
            Rx
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tone.pill}`}
          >
            {medicine.category}
          </span>
          {!compact && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-soft">
              <CalendarClock className="h-3 w-3" aria-hidden="true" />
              {medicine.lastUpdated}
            </span>
          )}
        </div>

        <h3 className="mt-2.5 text-base font-extrabold leading-snug text-ink sm:text-[1.05rem]">
          {medicine.name}
        </h3>

        <p className="mt-1 text-xs font-semibold text-ink-muted sm:text-[13px]">
          {medicine.strength} &bull; {medicine.packSize}
        </p>

        {!compact && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-ink-soft">
            <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{medicine.manufacturer}</span>
          </p>
        )}

        {/* Price Row */}
        <div className="mt-auto flex items-end justify-between gap-2 border-t border-[#F2EFFA] pt-3.5">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
              MRP
            </span>
            <span className="text-lg font-extrabold text-royal-purple">
              &#8377;{medicine.mrp.toFixed(2)}
            </span>
          </div>

          {onSelect ? (
            <button
              type="button"
              onClick={() => onSelect(medicine)}
              className="inline-flex items-center gap-1 rounded-full bg-lavender-soft px-3.5 py-2 text-xs font-bold text-royal-purple transition-colors hover:bg-royal-purple hover:text-white"
            >
              Details
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <span className="text-xs font-semibold text-teal-dark">
              {medicine.lastUpdated}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
