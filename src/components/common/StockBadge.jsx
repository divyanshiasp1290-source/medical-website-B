const STATUS_STYLES = {
  'In Stock': {
    bg: 'bg-mint',
    text: 'text-[#0E6B66]',
    dot: 'bg-teal',
  },
  'Limited Stock': {
    bg: 'bg-soft-yellow',
    text: 'text-[#845C00]',
    dot: 'bg-[#D99B00]',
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

export function StockBadge({ status, size = 'sm' }) {
  const styles = STATUS_STYLES[status] || STATUS_STYLES['In Stock'];
  const padding = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${padding} ${styles.bg} ${styles.text}`}
    >
      <span className={`h-2 w-2 rounded-full ${styles.dot}`} aria-hidden="true" />
      {status}
    </span>
  );
}
