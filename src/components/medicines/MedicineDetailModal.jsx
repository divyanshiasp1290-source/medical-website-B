import { useEffect } from 'react';
import {
  X,
  Building2,
  Package,
  CalendarClock,
  Thermometer,
  MessageCircle,
  AlertCircle,
  Pill,
} from 'lucide-react';
import { StockBadge } from '../common/StockBadge';
import { getWhatsAppUrl } from '../../config/pharmacyConfig';

export function MedicineDetailModal({ medicine, onClose }) {
  useEffect(() => {
    if (!medicine) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [medicine, onClose]);

  if (!medicine) return null;

  const waMessage = `Hello VelaRx Pharmacy, I would like to check availability for ${medicine.name} (${medicine.strength}, ${medicine.packSize}).`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#25233A]/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="medicine-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-in-up relative grid w-full max-w-2xl overflow-hidden rounded-[30px] bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink shadow-md transition-colors hover:bg-lavender hover:text-royal-purple"
          aria-label="Close medicine details"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image Side */}
        <div
          className={`flex items-center justify-center p-6 ${
            medicine.pastelTone === 'mint'
              ? 'bg-mint'
              : medicine.pastelTone === 'peach'
              ? 'bg-peach'
              : medicine.pastelTone === 'yellow'
              ? 'bg-soft-yellow'
              : 'bg-lavender'
          }`}
        >
          {medicine.image ? (
            <img
              src={medicine.image}
              alt={medicine.name}
              className="aspect-square w-full max-w-[260px] rounded-2xl object-cover shadow-md"
            />
          ) : (
            <div className="flex aspect-square w-full max-w-[260px] items-center justify-center rounded-2xl bg-white/80 text-royal-purple/50 shadow-md">
              <Pill className="h-20 w-20" aria-hidden="true" />
            </div>
          )}
        </div>

        {/* Info Side */}
        <div className="flex flex-col p-6">
          <div className="flex flex-wrap items-center gap-2">
            <StockBadge status={medicine.stockStatus} />
            {medicine.prescriptionRequired && (
              <span className="inline-flex items-center gap-1 rounded-full bg-lavender px-2.5 py-1 text-xs font-bold text-royal-purple">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Prescription Required
              </span>
            )}
          </div>

          <h2
            id="medicine-modal-title"
            className="mt-3 text-xl font-extrabold text-ink"
          >
            {medicine.name}
          </h2>
          <p className="text-sm font-medium text-ink-soft">
            {medicine.genericName}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {medicine.summary}
          </p>

          <dl className="mt-4 space-y-2.5 border-y border-[#F0EDF8] py-4 text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 shrink-0 text-royal-purple" aria-hidden="true" />
              <dt className="font-semibold text-ink">Strength / Pack:</dt>
              <dd>
                {medicine.strength} &bull; {medicine.packSize}
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              <dt className="font-semibold text-ink">Manufacturer:</dt>
              <dd>{medicine.manufacturer}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Thermometer className="h-4 w-4 shrink-0 text-coral" aria-hidden="true" />
              <dt className="font-semibold text-ink">Storage:</dt>
              <dd>{medicine.storage}</dd>
            </div>
            <div className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 shrink-0 text-ink-soft" aria-hidden="true" />
              <dt className="font-semibold text-ink">Last Updated:</dt>
              <dd>{medicine.lastUpdated}</dd>
            </div>
          </dl>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                MRP
              </span>
              <span className="text-2xl font-extrabold text-royal-purple">
                &#8377;{medicine.mrp.toFixed(2)}
              </span>
            </div>

            <a
              href={getWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-teal px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-teal-dark"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask Availability
            </a>
          </div>

          <p className="mt-3 text-[11px] text-ink-soft">
            Prices shown are indicative MRP. Contact our counter to confirm current stock availability.
          </p>
        </div>
      </div>
    </div>
  );
}
