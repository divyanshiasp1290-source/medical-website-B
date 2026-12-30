import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertTriangle,
  PackageX,
  Boxes,
  Save,
  Eye,
  History,
  Search,
} from 'lucide-react';
import {
  usePharmacyStore,
  STOCK_UPDATE_TYPES,
  deriveStockStatus,
} from '../../context/PharmacyStoreContext';
import {
  StatCard,
  Panel,
  StatusPill,
  MedicineThumb,
  ModalShell,
  FormField,
  EmptyState,
  inputClassName,
  inputErrorClassName,
} from '../components/AdminUI';

function getTodayIsoDate() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function AdminStockPage() {
  const { medicines, stats, updateStock } = usePharmacyStore();
  const [searchParams] = useSearchParams();

  const paramMed = searchParams.get('med');
  const paramQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(paramQuery);
  const [lastParamQuery, setLastParamQuery] = useState(paramQuery);
  const [statusFilter, setStatusFilter] = useState('All');

  const [selectedMedId, setSelectedMedId] = useState(
    () => paramMed || medicines[0]?.id || ''
  );
  const [lastParamMed, setLastParamMed] = useState(paramMed);

  const [updateType, setUpdateType] = useState('Stock Added');
  const [amount, setAmount] = useState('15');
  const [updateDate, setUpdateDate] = useState(getTodayIsoDate);
  const [remarks, setRemarks] = useState('');
  const [error, setError] = useState('');

  const [detailTarget, setDetailTarget] = useState(null);

  if (paramQuery !== lastParamQuery) {
    setLastParamQuery(paramQuery);
    if (paramQuery) setSearchQuery(paramQuery);
  }
  if (paramMed && paramMed !== lastParamMed) {
    setLastParamMed(paramMed);
    if (medicines.some((m) => m.id === paramMed)) {
      setSelectedMedId(paramMed);
    }
  }

  const selectedMedicine = useMemo(
    () => medicines.find((m) => m.id === selectedMedId) || medicines[0] || null,
    [medicines, selectedMedId]
  );

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return medicines
      .filter((m) => {
        const matchStatus =
          statusFilter === 'All' || m.stockStatus === statusFilter;
        const matchQ =
          !q ||
          m.name.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q) ||
          m.manufacturer.toLowerCase().includes(q);
        return matchStatus && matchQ;
      })
      .sort((a, b) => a.quantity - b.quantity);
  }, [medicines, searchQuery, statusFilter]);

  const calculated = useMemo(() => {
    if (!selectedMedicine) return { prev: 0, next: 0, status: 'In Stock' };
    const prev = selectedMedicine.quantity;
    const num = Math.max(0, Math.floor(Number(amount) || 0));
    let next = prev;
    if (updateType === 'Stock Added') next = prev + num;
    else if (updateType === 'Stock Reduced') next = Math.max(0, prev - num);
    else if (updateType === 'Correction') next = num;
    return {
      prev,
      next,
      status: deriveStockStatus(next, selectedMedicine.minStockLevel),
    };
  }, [selectedMedicine, updateType, amount]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedMedicine) return;
    setError('');
    const result = updateStock({
      medicineId: selectedMedicine.id,
      updateType,
      amount,
      updateDate,
      remarks,
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setRemarks('');
    if (updateType === 'Correction') {
      setAmount(String(result.entry.newQuantity));
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Available Medicines"
          value={stats.availableMedicines}
          caption="Above minimum stock level"
          icon={CheckCircle2}
          tone="teal"
        />
        <StatCard
          label="Low Stock Items"
          value={stats.lowStockMedicines}
          caption="At or below threshold"
          icon={AlertTriangle}
          tone="yellow"
        />
        <StatCard
          label="Out of Stock Items"
          value={stats.outOfStockMedicines}
          caption="Zero quantity remaining"
          icon={PackageX}
          tone="peach"
        />
        <StatCard
          label="Stock Requiring Updates"
          value={stats.requiringUpdates}
          caption="Low stock + out of stock"
          icon={Boxes}
          tone="purple"
        />
      </div>

      {/* Warning Banner for Low / Out of Stock */}
      {stats.requiringUpdates > 0 && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F3C2B8] bg-peach-soft px-5 py-3.5 text-xs font-semibold text-[#8E2F31]"
          role="alert"
        >
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#B53D3E]" />
            <span>
              <strong>{stats.outOfStockMedicines}</strong> out-of-stock and{' '}
              <strong>{stats.lowStockMedicines}</strong> low-stock medicine
              {stats.lowStockMedicines === 1 ? '' : 's'} require replenishment.
            </span>
          </div>
          <Link
            to="/admin/stock-history"
            className="inline-flex items-center gap-1 font-bold text-royal-purple hover:underline"
          >
            <History className="h-3.5 w-3.5" />
            View Stock History
          </Link>
        </div>
      )}

      {/* Split Layout: Stock Listing + Update Form */}
      <div className="grid gap-6 xl:grid-cols-12">
        <Panel
          className="xl:col-span-8"
          title="Stock Listing"
          subtitle="Select any medicine to update its quantity on the right"
          action={
            <Link
              to="/admin/stock-history"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DFF3] bg-white px-3.5 py-1.5 text-xs font-bold text-royal-purple hover:bg-lavender-soft"
            >
              <History className="h-3.5 w-3.5" />
              View Stock History
            </Link>
          }
          noPadding
        >
          <div className="flex flex-col gap-3 border-b border-[#F0EDF8] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search medicine..."
                className="w-full rounded-full border border-[#E4DFF3] bg-canvas py-2 pl-10 pr-4 text-xs font-medium text-ink placeholder:text-ink-soft focus:border-royal-purple focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['All', 'Out of Stock', 'Low Stock', 'In Stock'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                    statusFilter === st
                      ? 'bg-royal-purple text-white'
                      : 'bg-lavender-soft text-ink-muted hover:text-royal-purple'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {filteredMedicines.length === 0 ? (
            <EmptyState
              icon={Boxes}
              title="No matching stock records"
              description="Try clearing the search query or selecting another status filter."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left">
                <thead>
                  <tr className="border-b border-[#F0EDF8] bg-canvas/80 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    <th className="px-6 py-3">Medicine Name</th>
                    <th className="px-4 py-3">Current Qty</th>
                    <th className="px-4 py-3">Min Level</th>
                    <th className="px-4 py-3">Stock Status</th>
                    <th className="px-4 py-3">Last Updated</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4F2FA] text-[13px]">
                  {filteredMedicines.map((med) => {
                    const isSelected = selectedMedicine?.id === med.id;
                    return (
                      <tr
                        key={med.id}
                        className={`transition-colors ${
                          isSelected
                            ? 'bg-lavender-soft/65'
                            : 'hover:bg-lavender-soft/25'
                        }`}
                      >
                        <td className="px-6 py-3.5">
                          <div className="flex items-center gap-3">
                            <MedicineThumb medicine={med} size="sm" />
                            <div className="min-w-0">
                              <p className="truncate font-extrabold text-ink">
                                {med.name}
                              </p>
                              <p className="text-[11px] text-ink-soft">
                                {med.strength} &bull; {med.packSize}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-xs font-extrabold text-ink">
                          {med.quantity} units
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium text-ink-muted">
                          {med.minStockLevel} units
                        </td>
                        <td className="px-4 py-3.5">
                          <StatusPill status={med.stockStatus} />
                        </td>
                        <td className="px-4 py-3.5 text-xs text-ink-soft">
                          {med.lastUpdated}
                        </td>
                        <td className="px-6 py-3.5">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setDetailTarget(med)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#EAE6F6] bg-white text-ink-muted hover:bg-lavender-soft hover:text-royal-purple"
                              title="View stock details"
                              aria-label={`View stock details for ${med.name}`}
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedMedId(med.id);
                                setError('');
                              }}
                              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                                isSelected
                                  ? 'bg-royal-purple text-white'
                                  : 'border border-[#E4DFF3] bg-white text-royal-purple hover:bg-lavender-soft'
                              }`}
                            >
                              {isSelected ? 'Selected' : 'Update Stock'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        {/* Dedicated Stock Update Form */}
        <div className="xl:col-span-4">
          <Panel
            className="xl:sticky xl:top-[94px]"
            title="Stock Update Form"
            subtitle="Automatically updates catalogue, dashboard & history"
          >
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <FormField label="Select Medicine" htmlFor="st-med" required>
                <select
                  id="st-med"
                  value={selectedMedicine?.id || ''}
                  onChange={(e) => {
                    setSelectedMedId(e.target.value);
                    setError('');
                  }}
                  className={inputClassName}
                >
                  {medicines.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.quantity} units)
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Current Quantity" htmlFor="st-current">
                <input
                  id="st-current"
                  type="text"
                  readOnly
                  value={
                    selectedMedicine
                      ? `${selectedMedicine.quantity} units (Min: ${selectedMedicine.minStockLevel})`
                      : '—'
                  }
                  className="w-full rounded-2xl border border-[#EAE6F6] bg-lavender-soft/45 px-4 py-2.5 text-sm font-bold text-ink-muted"
                />
              </FormField>

              <FormField label="Update Type" htmlFor="st-type" required>
                <select
                  id="st-type"
                  value={updateType}
                  onChange={(e) => {
                    const nextType = e.target.value;
                    setUpdateType(nextType);
                    setError('');
                    if (nextType === 'Correction' && selectedMedicine) {
                      setAmount(String(selectedMedicine.quantity));
                    }
                  }}
                  className={inputClassName}
                >
                  {STOCK_UPDATE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                label={
                  updateType === 'Stock Added'
                    ? 'Quantity to Add'
                    : updateType === 'Stock Reduced'
                    ? 'Quantity to Reduce'
                    : 'Corrected Quantity'
                }
                htmlFor="st-amount"
                required
                error={error}
              >
                <input
                  id="st-amount"
                  type="number"
                  min={updateType === 'Correction' ? '0' : '1'}
                  step="1"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setError('');
                  }}
                  className={error ? inputErrorClassName : inputClassName}
                />
              </FormField>

              <FormField
                label="Updated Quantity (Calculated)"
                htmlFor="st-next"
              >
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#E5DFFA] bg-lavender-soft/60 px-4 py-2.5">
                  <span
                    id="st-next"
                    className="text-sm font-extrabold text-ink"
                  >
                    {calculated.prev} → {calculated.next} units
                  </span>
                  <StatusPill status={calculated.status} />
                </div>
              </FormField>

              <FormField label="Update Date" htmlFor="st-date" required>
                <input
                  id="st-date"
                  type="date"
                  value={updateDate}
                  onChange={(e) => setUpdateDate(e.target.value)}
                  className={inputClassName}
                />
              </FormField>

              <FormField label="Remarks" htmlFor="st-remarks" hint="Optional">
                <textarea
                  id="st-remarks"
                  rows={2}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="e.g., Received distributor refill"
                  className={`${inputClassName} resize-none`}
                />
              </FormField>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-purple px-5 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-deep-purple"
              >
                <Save className="h-4 w-4" />
                Update Stock
              </button>
            </form>
          </Panel>
        </div>
      </div>

      {/* View Stock Details Modal */}
      <ModalShell
        open={detailTarget !== null}
        onClose={() => setDetailTarget(null)}
        title={detailTarget?.name || 'Stock Details'}
        subtitle={detailTarget?.manufacturer}
        maxWidth="max-w-md"
        footer={
          detailTarget && (
            <>
              <button
                type="button"
                onClick={() => {
                  setSelectedMedId(detailTarget.id);
                  setDetailTarget(null);
                }}
                className="rounded-full bg-lavender px-4 py-2 text-xs font-bold text-royal-purple hover:bg-[#DDD6FF]"
              >
                Load in Form
              </button>
              <button
                type="button"
                onClick={() => setDetailTarget(null)}
                className="rounded-full bg-royal-purple px-5 py-2 text-xs font-bold text-white hover:bg-deep-purple"
              >
                Close
              </button>
            </>
          )
        }
      >
        {detailTarget && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <MedicineThumb medicine={detailTarget} size="md" />
              <StatusPill status={detailTarget.stockStatus} />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl bg-canvas p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  Current Quantity
                </p>
                <p className="mt-1 text-base font-extrabold text-ink">
                  {detailTarget.quantity} units
                </p>
              </div>
              <div className="rounded-2xl bg-canvas p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  Minimum Stock Level
                </p>
                <p className="mt-1 text-base font-extrabold text-ink">
                  {detailTarget.minStockLevel} units
                </p>
              </div>
              <div className="rounded-2xl bg-canvas p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  Pack Info
                </p>
                <p className="mt-1 font-bold text-ink">
                  {detailTarget.strength} &bull; {detailTarget.packSize}
                </p>
              </div>
              <div className="rounded-2xl bg-canvas p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  Last Updated
                </p>
                <p className="mt-1 font-bold text-ink">
                  {detailTarget.lastUpdated}
                </p>
              </div>
            </div>
          </div>
        )}
      </ModalShell>
    </div>
  );
}
