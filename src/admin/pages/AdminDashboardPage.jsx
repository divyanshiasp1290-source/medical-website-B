import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Pill,
  CheckCircle2,
  AlertTriangle,
  PackageX,
  Plus,
  Boxes,
  Building2,
  UserCheck,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
} from 'lucide-react';
import {
  usePharmacyStore,
  formatDateTime,
} from '../../context/PharmacyStoreContext';
import {
  StatCard,
  Panel,
  StatusPill,
  UpdateTypePill,
  MedicineThumb,
} from '../components/AdminUI';

export function AdminDashboardPage() {
  const { pharmacyProfile, pharmacist, medicines, stockHistory, stats } =
    usePharmacyStore();

  const recentlyAdded = useMemo(() => [...medicines].slice(0, 5), [medicines]);

  const recentlyUpdatedStock = useMemo(
    () =>
      [...stockHistory]
        .sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime))
        .slice(0, 5),
    [stockHistory]
  );

  const requiringStockUpdates = useMemo(
    () =>
      medicines
        .filter((m) => m.stockStatus !== 'In Stock')
        .sort((a, b) => a.quantity - b.quantity),
    [medicines]
  );

  return (
    <div className="space-y-6">
      {/* Welcome & Quick Actions */}
      <div className="flex flex-col justify-between gap-4 rounded-[26px] border border-[#E5DFFA] bg-gradient-to-r from-lavender-soft via-white to-mint-soft px-6 py-5 lg:flex-row lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-royal-purple">
            {pharmacyProfile.name}
          </p>
          <h2 className="mt-1 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
            Pharmacy Operations Overview
          </h2>
          <p className="mt-1 text-xs font-medium text-ink-muted sm:text-sm">
            Catalogue last updated {stats.lastCatalogueUpdate}. All changes sync
            live with the public website preview.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/medicines?add=1"
            className="inline-flex items-center gap-1.5 rounded-full bg-royal-purple px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-deep-purple"
          >
            <Plus className="h-3.5 w-3.5" />
            Add New Medicine
          </Link>
          <Link
            to="/admin/stock"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD7F0] bg-white px-4 py-2 text-xs font-bold text-royal-purple transition-colors hover:bg-lavender-soft"
          >
            <Boxes className="h-3.5 w-3.5 text-teal" />
            Update Stock
          </Link>
          <Link
            to="/admin/pharmacy"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD7F0] bg-white px-4 py-2 text-xs font-bold text-ink-muted transition-colors hover:bg-lavender-soft hover:text-royal-purple"
          >
            <Building2 className="h-3.5 w-3.5" />
            Edit Pharmacy Details
          </Link>
          <Link
            to="/admin/pharmacist"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD7F0] bg-white px-4 py-2 text-xs font-bold text-ink-muted transition-colors hover:bg-lavender-soft hover:text-royal-purple"
          >
            <UserCheck className="h-3.5 w-3.5" />
            Manage Pharmacist
          </Link>
        </div>
      </div>

      {/* Summary Statistics (Derived Live from Shared State) */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Medicines"
          value={stats.totalMedicines}
          caption="Active records in catalogue"
          icon={Pill}
          tone="purple"
        />
        <StatCard
          label="Available Medicines"
          value={stats.availableMedicines}
          caption="Above minimum stock level"
          icon={CheckCircle2}
          tone="teal"
        />
        <StatCard
          label="Low Stock Medicines"
          value={stats.lowStockMedicines}
          caption="At or below minimum threshold"
          icon={AlertTriangle}
          tone="yellow"
        />
        <StatCard
          label="Out of Stock Medicines"
          value={stats.outOfStockMedicines}
          caption="Requires immediate restock"
          icon={PackageX}
          tone="peach"
        />
      </div>

      {/* Profile Completion, Pharmacist Status & Weekly Stock Update Summary */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Pharmacy Profile Completion */}
        <Panel
          title="Pharmacy Profile Completion"
          action={
            <Link
              to="/admin/pharmacy"
              className="text-xs font-bold text-royal-purple hover:underline"
            >
              Edit
            </Link>
          }
        >
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-3xl font-extrabold text-royal-purple">
                {stats.profileCompletion.percent}%
              </p>
              <p className="mt-0.5 text-xs font-medium text-ink-soft">
                {stats.profileCompletion.completedCount} of{' '}
                {stats.profileCompletion.totalCount} required fields complete
              </p>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                stats.profileCompletion.percent === 100
                  ? 'bg-mint text-[#0E6B66]'
                  : 'bg-soft-yellow text-[#845C00]'
              }`}
            >
              {stats.profileCompletion.percent === 100
                ? 'Complete'
                : 'Incomplete'}
            </span>
          </div>
          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-lavender-soft">
            <div
              className="h-full rounded-full bg-gradient-to-r from-royal-purple to-teal transition-all duration-300"
              style={{ width: `${stats.profileCompletion.percent}%` }}
            />
          </div>
          {stats.profileCompletion.missingLabels.length > 0 && (
            <p className="mt-3 text-[11px] text-ink-soft">
              Pending:{' '}
              <span className="font-semibold text-ink-muted">
                {stats.profileCompletion.missingLabels.slice(0, 3).join(', ')}
                {stats.profileCompletion.missingLabels.length > 3 ? '...' : ''}
              </span>
            </p>
          )}
        </Panel>

        {/* Pharmacist Information Status */}
        <Panel
          title="Pharmacist Information Status"
          action={
            <Link
              to="/admin/pharmacist"
              className="text-xs font-bold text-royal-purple hover:underline"
            >
              Manage
            </Link>
          }
        >
          {pharmacist ? (
            <div className="flex items-center gap-3.5">
              <img
                src={pharmacist.photo}
                alt={pharmacist.fullName}
                className="h-14 w-12 shrink-0 rounded-2xl border-2 border-lavender object-cover object-top"
              />
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2 py-0.5 text-[10px] font-bold text-[#0E6B66]">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                  Profile Active
                </span>
                <p className="mt-1 truncate text-sm font-extrabold text-ink">
                  {pharmacist.fullName}
                </p>
                <p className="truncate text-xs text-ink-soft">
                  Reg: {pharmacist.registrationNumber}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-peach-soft px-4 py-3.5">
              <div>
                <p className="text-xs font-extrabold text-[#B53D3E]">
                  No Pharmacist Added
                </p>
                <p className="mt-0.5 text-[11px] text-ink-muted">
                  Add details to display on the public Licence page.
                </p>
              </div>
              <Link
                to="/admin/pharmacist"
                className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-royal-purple shadow-sm"
              >
                Add
              </Link>
            </div>
          )}
        </Panel>

        {/* Weekly Stock Update Summary */}
        <Panel
          title="Weekly Stock Update Summary"
          action={
            <Link
              to="/admin/stock-history"
              className="text-xs font-bold text-royal-purple hover:underline"
            >
              History
            </Link>
          }
        >
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-lavender-soft px-3 py-3 text-center">
              <p className="text-xl font-extrabold text-royal-purple">
                {stats.weeklySummary.totalUpdates}
              </p>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-soft">
                Updates
              </p>
            </div>
            <div className="rounded-2xl bg-mint-soft px-3 py-3 text-center">
              <p className="text-xl font-extrabold text-[#0E6B66]">
                +{stats.weeklySummary.unitsAdded}
              </p>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-soft">
                Added
              </p>
            </div>
            <div className="rounded-2xl bg-peach-soft px-3 py-3 text-center">
              <p className="text-xl font-extrabold text-[#B53D3E]">
                −{stats.weeklySummary.unitsReduced}
              </p>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-soft">
                Reduced
              </p>
            </div>
          </div>
          <p className="mt-3 text-[11px] font-medium text-ink-soft">
            {stats.weeklySummary.corrections} correction
            {stats.weeklySummary.corrections === 1 ? '' : 's'} logged in the
            last 7 days.
          </p>
        </Panel>
      </div>

      {/* Medicines Requiring Stock Updates + Recently Updated Stock */}
      <div className="grid gap-6 xl:grid-cols-12">
        <Panel
          className="xl:col-span-6"
          title="Medicines Requiring Stock Updates"
          subtitle="Low stock and out-of-stock items needing attention"
          action={
            <Link
              to="/admin/stock"
              className="inline-flex items-center gap-1 text-xs font-bold text-royal-purple hover:underline"
            >
              Update Stock
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
          noPadding
        >
          {requiringStockUpdates.length === 0 ? (
            <p className="px-6 py-10 text-center text-xs font-semibold text-teal-dark">
              All catalogue medicines are comfortably above their minimum stock
              levels.
            </p>
          ) : (
            <ul className="divide-y divide-[#F0EDF8]">
              {requiringStockUpdates.map((med) => (
                <li
                  key={med.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-6"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <MedicineThumb medicine={med} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-ink sm:text-[13px]">
                        {med.name}
                      </p>
                      <p className="text-[11px] text-ink-soft">
                        {med.quantity} units left &bull; Min {med.minStockLevel}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <StatusPill status={med.stockStatus} />
                    <Link
                      to={`/admin/stock?med=${encodeURIComponent(med.id)}`}
                      className="rounded-full bg-lavender-soft px-3 py-1 text-[11px] font-bold text-royal-purple hover:bg-lavender"
                    >
                      Restock
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          className="xl:col-span-6"
          title="Recently Updated Stock"
          subtitle="Latest recorded stock movements"
          action={
            <Link
              to="/admin/stock-history"
              className="inline-flex items-center gap-1 text-xs font-bold text-royal-purple hover:underline"
            >
              Full History
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
          noPadding
        >
          <ul className="divide-y divide-[#F0EDF8]">
            {recentlyUpdatedStock.map((entry) => {
              const isPos = entry.quantityChanged > 0;
              const isNeg = entry.quantityChanged < 0;
              return (
                <li
                  key={entry.id}
                  className="flex items-center gap-3 px-5 py-3.5 sm:px-6"
                >
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isPos
                        ? 'bg-mint text-[#0E6B66]'
                        : isNeg
                        ? 'bg-peach text-[#B53D3E]'
                        : 'bg-lavender text-royal-purple'
                    }`}
                  >
                    {isPos ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : isNeg ? (
                      <ArrowDownRight className="h-4 w-4" />
                    ) : (
                      <RefreshCw className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-extrabold text-ink sm:text-[13px]">
                      {entry.medicineName}
                    </p>
                    <p className="text-[11px] text-ink-soft">
                      {entry.previousQuantity} → {entry.newQuantity} units &bull;{' '}
                      {formatDateTime(entry.dateTime)}
                    </p>
                  </div>
                  <UpdateTypePill type={entry.updateType} />
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>

      {/* Recently Added Medicines */}
      <Panel
        title="Recently Added Medicines"
        subtitle="Latest items registered in the VelaRx catalogue"
        action={
          <Link
            to="/admin/medicines"
            className="inline-flex items-center gap-1 rounded-full bg-lavender-soft px-3.5 py-1.5 text-xs font-bold text-royal-purple hover:bg-lavender"
          >
            View All Medicines
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
        noPadding
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-[#F0EDF8] bg-canvas/80 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                <th className="px-6 py-3">Medicine</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">MRP</th>
                <th className="px-4 py-3">Quantity</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F2FA] text-[13px]">
              {recentlyAdded.map((med) => (
                <tr
                  key={med.id}
                  className="transition-colors hover:bg-lavender-soft/30"
                >
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <MedicineThumb medicine={med} size="sm" />
                      <div>
                        <p className="font-extrabold text-ink">{med.name}</p>
                        <p className="text-[11px] text-ink-soft">
                          {med.strength} &bull; {med.packSize}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-full bg-lavender-soft px-2.5 py-1 text-[11px] font-bold text-royal-purple">
                      {med.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs font-extrabold text-ink">
                    &#8377;{med.mrp.toFixed(2)}
                  </td>
                  <td className="px-4 py-3.5 text-xs font-bold text-ink">
                    {med.quantity} units
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <StatusPill status={med.stockStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
