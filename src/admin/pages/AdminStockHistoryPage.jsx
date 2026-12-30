import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  History,
  Eye,
  RotateCcw,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Boxes,
} from 'lucide-react';
import {
  usePharmacyStore,
  STOCK_UPDATE_TYPES,
  formatDateTime,
} from '../../context/PharmacyStoreContext';
import {
  Panel,
  UpdateTypePill,
  ModalShell,
  EmptyState,
} from '../components/AdminUI';

function toIsoDateOnly(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function AdminStockHistoryPage() {
  const { stockHistory } = usePharmacyStore();
  const [searchParams] = useSearchParams();

  const paramQuery = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(paramQuery);
  const [lastParamQuery, setLastParamQuery] = useState(paramQuery);
  const [typeFilter, setTypeFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [viewEntry, setViewEntry] = useState(null);

  if (paramQuery !== lastParamQuery) {
    setLastParamQuery(paramQuery);
    if (paramQuery) setSearchQuery(paramQuery);
  }

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...stockHistory]
      .filter((row) => {
        const matchQ =
          !q ||
          row.medicineName.toLowerCase().includes(q) ||
          (row.remarks || '').toLowerCase().includes(q);
        const matchType =
          typeFilter === 'All' || row.updateType === typeFilter;
        const matchDate =
          !dateFilter || toIsoDateOnly(row.dateTime) === dateFilter;
        return matchQ && matchType && matchDate;
      })
      .sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime));
  }, [stockHistory, searchQuery, typeFilter, dateFilter]);

  const hasFilters =
    searchQuery.trim() !== '' || typeFilter !== 'All' || dateFilter !== '';

  const resetFilters = () => {
    setSearchQuery('');
    setTypeFilter('All');
    setDateFilter('');
  };

  return (
    <div className="space-y-5">
      <Panel
        title="Stock Change History"
        subtitle="Read-only audit log automatically generated whenever stock is updated."
        action={
          <Link
            to="/admin/stock"
            className="inline-flex items-center gap-1.5 rounded-full bg-lavender-soft px-3.5 py-2 text-xs font-bold text-royal-purple hover:bg-lavender"
          >
            <Boxes className="h-3.5 w-3.5" />
            Go to Stock Management
          </Link>
        }
        noPadding
      >
        {/* Filters */}
        <div className="flex flex-col gap-3 border-b border-[#F0EDF8] px-5 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <div className="relative flex-1 lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by medicine name or remarks..."
              className="w-full rounded-full border border-[#E4DFF3] bg-canvas py-2 pl-10 pr-4 text-xs font-medium text-ink placeholder:text-ink-soft focus:border-royal-purple focus:bg-white focus:outline-none focus:ring-2 focus:ring-lavender"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label="Filter by date"
              className="rounded-full border border-[#E4DFF3] bg-canvas px-3.5 py-2 text-xs font-bold text-ink focus:border-royal-purple focus:bg-white focus:outline-none"
            />

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              aria-label="Filter by update type"
              className="rounded-full border border-[#E4DFF3] bg-canvas px-3.5 py-2 text-xs font-bold text-ink focus:border-royal-purple focus:bg-white focus:outline-none"
            >
              <option value="All">All Update Types</option>
              {STOCK_UPDATE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full bg-lavender-soft px-3 py-2 text-xs font-bold text-royal-purple hover:bg-lavender"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={History}
            title="No history entries match your filters"
            description="Try selecting a different date or update type, or clear all filters."
            action={
              hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-full bg-lavender px-4 py-2 text-xs font-bold text-royal-purple hover:bg-[#DDD6FF]"
                >
                  Clear Filters
                </button>
              )
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] text-left">
              <thead>
                <tr className="border-b border-[#F0EDF8] bg-canvas/80 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                  <th className="px-6 py-3">Date and Time</th>
                  <th className="px-4 py-3">Medicine Name</th>
                  <th className="px-4 py-3">Previous Qty</th>
                  <th className="px-4 py-3">Quantity Changed</th>
                  <th className="px-4 py-3">New Qty</th>
                  <th className="px-4 py-3">Update Type</th>
                  <th className="px-4 py-3">Remarks</th>
                  <th className="px-6 py-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4F2FA] text-[13px]">
                {filtered.map((row) => {
                  const isPos = row.quantityChanged > 0;
                  const isNeg = row.quantityChanged < 0;
                  return (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-lavender-soft/25"
                    >
                      <td className="whitespace-nowrap px-6 py-3.5 text-xs font-medium text-ink-muted">
                        {formatDateTime(row.dateTime)}
                      </td>
                      <td className="px-4 py-3.5 text-xs font-extrabold text-ink sm:text-[13px]">
                        {row.medicineName}
                      </td>
                      <td className="px-4 py-3.5 text-xs font-semibold text-ink-muted">
                        {row.previousQuantity}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-0.5 rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                            isPos
                              ? 'bg-mint-soft text-[#0E6B66]'
                              : isNeg
                              ? 'bg-peach-soft text-[#B53D3E]'
                              : 'bg-lavender-soft text-royal-purple'
                          }`}
                        >
                          {isPos ? (
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          ) : isNeg ? (
                            <ArrowDownRight className="h-3.5 w-3.5" />
                          ) : (
                            <Minus className="h-3 w-3" />
                          )}
                          {isPos
                            ? `+${row.quantityChanged}`
                            : row.quantityChanged}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs font-extrabold text-ink">
                        {row.newQuantity}
                      </td>
                      <td className="px-4 py-3.5">
                        <UpdateTypePill type={row.updateType} />
                      </td>
                      <td className="max-w-[200px] truncate px-4 py-3.5 text-xs text-ink-soft">
                        {row.remarks || '—'}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setViewEntry(row)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#EAE6F6] bg-white text-ink-muted hover:bg-lavender-soft hover:text-royal-purple"
                          aria-label={`View details for ${row.medicineName} update`}
                          title="View Details"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-[#F0EDF8] bg-canvas/50 px-6 py-3 text-xs font-medium text-ink-soft">
          Showing <strong className="text-ink">{filtered.length}</strong> of{' '}
          <strong className="text-ink">{stockHistory.length}</strong> recorded
          entries (read-only audit log).
        </div>
      </Panel>

      {/* Read-Only Update Details Modal */}
      <ModalShell
        open={viewEntry !== null}
        onClose={() => setViewEntry(null)}
        title="Stock Update Record"
        subtitle="Read-only historical entry"
        maxWidth="max-w-md"
        footer={
          <button
            type="button"
            onClick={() => setViewEntry(null)}
            className="rounded-full bg-royal-purple px-5 py-2 text-xs font-bold text-white hover:bg-deep-purple"
          >
            Close
          </button>
        }
      >
        {viewEntry && (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-base font-extrabold text-ink">
                  {viewEntry.medicineName}
                </p>
                <p className="mt-0.5 text-xs text-ink-soft">
                  {formatDateTime(viewEntry.dateTime)}
                </p>
              </div>
              <UpdateTypePill type={viewEntry.updateType} />
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
              <div className="rounded-2xl bg-canvas p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  Previous
                </p>
                <p className="mt-1 text-base font-extrabold text-ink-muted">
                  {viewEntry.previousQuantity}
                </p>
              </div>
              <div className="rounded-2xl bg-lavender-soft p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-royal-purple">
                  Change
                </p>
                <p className="mt-1 text-base font-extrabold text-royal-purple">
                  {viewEntry.quantityChanged > 0
                    ? `+${viewEntry.quantityChanged}`
                    : viewEntry.quantityChanged}
                </p>
              </div>
              <div className="rounded-2xl bg-mint-soft p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-teal-dark">
                  New Qty
                </p>
                <p className="mt-1 text-base font-extrabold text-[#0E6B66]">
                  {viewEntry.newQuantity}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#F0EDF8] bg-canvas px-4 py-3 text-xs">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                Remarks
              </p>
              <p className="mt-1 leading-relaxed text-ink">
                {viewEntry.remarks || 'No remarks provided.'}
              </p>
            </div>
          </div>
        )}
      </ModalShell>
    </div>
  );
}
