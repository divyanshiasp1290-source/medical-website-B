import { useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Info,
  AlertTriangle,
  Pill,
} from 'lucide-react';

const STATUS_STYLES = {
  'In Stock': {
    bg: 'bg-mint',
    text: 'text-[#0E6B66]',
    dot: 'bg-teal',
  },
  'Low Stock': {
    bg: 'bg-soft-yellow',
    text: 'text-[#845C00]',
    dot: 'bg-[#D99B00]',
  },
  'Out of Stock': {
    bg: 'bg-peach',
    text: 'text-[#B53D3E]',
    dot: 'bg-coral',
  },
};

export function StatusPill({ status }) {
  const styles = STATUS_STYLES[status] || STATUS_STYLES['In Stock'];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${styles.bg} ${styles.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} aria-hidden="true" />
      {status}
    </span>
  );
}

const UPDATE_TYPE_STYLES = {
  'Stock Added': 'bg-mint text-[#0E6B66]',
  'Stock Reduced': 'bg-peach text-[#B53D3E]',
  Correction: 'bg-lavender text-royal-purple',
};

export function UpdateTypePill({ type }) {
  const cls =
    UPDATE_TYPE_STYLES[type] || 'bg-lavender-soft text-royal-purple';
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${cls}`}
    >
      {type}
    </span>
  );
}

const TONE_ICON_BG = {
  lavender: 'bg-lavender text-royal-purple',
  mint: 'bg-mint text-[#0E6B66]',
  yellow: 'bg-soft-yellow text-[#8C6509]',
  peach: 'bg-peach text-[#B53D3E]',
};

export function MedicineThumb({ medicine, size = 'md' }) {
  const dims = size === 'sm' ? 'h-10 w-10 rounded-xl' : 'h-12 w-12 rounded-2xl';
  const toneClass = TONE_ICON_BG[medicine?.pastelTone] || TONE_ICON_BG.lavender;

  if (medicine?.image) {
    return (
      <img
        src={medicine.image}
        alt={medicine.name}
        className={`${dims} shrink-0 border border-[#EFEBFB] object-cover`}
      />
    );
  }

  return (
    <span
      className={`inline-flex ${dims} shrink-0 items-center justify-center ${toneClass}`}
      aria-hidden="true"
    >
      <Pill className="h-5 w-5" />
    </span>
  );
}

const STAT_TONES = {
  purple: {
    iconWrap: 'bg-lavender text-royal-purple',
    border: 'border-[#EAE6F6]',
    badge: 'bg-lavender-soft text-royal-purple',
  },
  teal: {
    iconWrap: 'bg-mint text-teal-dark',
    border: 'border-[#D5EFE5]',
    badge: 'bg-mint-soft text-[#0E6B66]',
  },
  yellow: {
    iconWrap: 'bg-soft-yellow text-[#8C6509]',
    border: 'border-[#F3E2AC]',
    badge: 'bg-yellow-soft text-[#845C00]',
  },
  peach: {
    iconWrap: 'bg-peach text-[#B53D3E]',
    border: 'border-[#F6D7C9]',
    badge: 'bg-peach-soft text-[#B53D3E]',
  },
};

export function StatCard({ label, value, caption, icon: Icon, tone = 'purple' }) {
  const style = STAT_TONES[tone] || STAT_TONES.purple;
  return (
    <div
      className={`flex flex-col justify-between rounded-[22px] border ${style.border} bg-white p-5 shadow-[var(--shadow-card)]`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
            {label}
          </p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-ink">
            {value}
          </p>
        </div>
        <span
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${style.iconWrap}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      {caption && (
        <p className="mt-3 text-xs font-medium text-ink-muted">{caption}</p>
      )}
    </div>
  );
}

export function Panel({
  title,
  subtitle,
  action,
  children,
  className = '',
  noPadding = false,
}) {
  return (
    <section
      className={`overflow-hidden rounded-[22px] border border-[#EAE6F6] bg-white shadow-[var(--shadow-card)] ${className}`}
    >
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0EDF8] px-5 py-4 sm:px-6">
          <div>
            {title && (
              <h2 className="text-base font-extrabold text-ink">{title}</h2>
            )}
            {subtitle && (
              <p className="mt-0.5 text-xs font-medium text-ink-soft">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="flex flex-wrap items-center gap-2">{action}</div>}
        </div>
      )}
      <div className={noPadding ? '' : 'p-5 sm:p-6'}>{children}</div>
    </section>
  );
}

export function FormField({ label, error, hint, required, children, htmlFor }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={htmlFor}
          className="text-xs font-bold uppercase tracking-wider text-ink-muted"
        >
          {label}
          {required && <span className="ml-0.5 text-coral">*</span>}
        </label>
        {hint && (
          <span className="text-[11px] font-medium text-ink-soft">{hint}</span>
        )}
      </div>
      {children}
      {error && (
        <p className="text-xs font-semibold text-[#B53D3E]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputClassName =
  'w-full rounded-2xl border border-[#E4DFF3] bg-canvas px-4 py-2.5 text-sm font-medium text-ink placeholder:text-ink-soft/75 transition-colors focus:border-royal-purple focus:bg-white focus:outline-none focus:ring-2 focus:ring-lavender';

export const inputErrorClassName =
  'w-full rounded-2xl border border-coral bg-peach-soft/40 px-4 py-2.5 text-sm font-medium text-ink placeholder:text-ink-soft/75 transition-colors focus:border-coral focus:bg-white focus:outline-none focus:ring-2 focus:ring-peach';

export function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  maxWidth = 'max-w-2xl',
  children,
  footer,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#25233A]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`animate-fade-in-up flex max-h-[90vh] w-full ${maxWidth} flex-col overflow-hidden rounded-[26px] border border-[#EAE6F6] bg-white shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F0EDF8] bg-lavender-soft/60 px-6 py-4">
          <div>
            <h3 className="text-base font-extrabold text-ink sm:text-lg">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 text-xs font-medium text-ink-muted">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-ink-muted shadow-sm transition-colors hover:bg-lavender hover:text-royal-purple"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {footer && (
          <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#F0EDF8] bg-canvas/70 px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  tone = 'danger',
  onConfirm,
  onCancel,
}) {
  return (
    <ModalShell
      open={open}
      onClose={onCancel}
      title={title}
      maxWidth="max-w-md"
      footer={
        <>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-[#E4DFF3] bg-white px-4 py-2 text-xs font-bold text-ink-muted transition-colors hover:bg-lavender-soft hover:text-royal-purple"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-full px-5 py-2 text-xs font-bold text-white shadow-sm transition-colors ${
              tone === 'danger'
                ? 'bg-[#C94B4D] hover:bg-[#AD3B3D]'
                : 'bg-royal-purple hover:bg-deep-purple'
            }`}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <div className="flex items-start gap-3">
        <span
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
            tone === 'danger'
              ? 'bg-peach text-[#B53D3E]'
              : 'bg-lavender text-royal-purple'
          }`}
        >
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="text-sm leading-relaxed text-ink-muted">{message}</p>
      </div>
    </ModalShell>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lavender-soft text-royal-purple">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-3 text-sm font-extrabold text-ink">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-xs leading-relaxed text-ink-soft">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ToastBanner({ toast, onDismiss }) {
  if (!toast) return null;
  const isInfo = toast.tone === 'info';
  const Icon = isInfo ? Info : CheckCircle2;

  return (
    <div
      className="pointer-events-none fixed bottom-5 right-5 z-[60] max-w-sm"
      role="status"
      aria-live="polite"
    >
      <div
        className={`animate-fade-in-up pointer-events-auto flex items-center gap-2.5 rounded-2xl border bg-white px-4 py-3 shadow-[0_14px_34px_-12px_rgba(37,35,58,0.22)] ${
          isInfo ? 'border-[#D7CEFB]' : 'border-[#BCE6D6]'
        }`}
      >
        <span
          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${
            isInfo
              ? 'bg-lavender text-royal-purple'
              : 'bg-mint text-teal-dark'
          }`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <p className="text-xs font-bold leading-snug text-ink">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="ml-1 rounded-full p-1 text-ink-soft hover:bg-lavender-soft hover:text-royal-purple"
          aria-label="Dismiss message"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
