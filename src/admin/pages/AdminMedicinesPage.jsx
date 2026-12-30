import { useState, useMemo, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  Pill,
  Upload,
  Save,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';
import {
  usePharmacyStore,
  MEDICINE_CATEGORIES,
  deriveStockStatus,
} from '../../context/PharmacyStoreContext';
import {
  Panel,
  StatusPill,
  MedicineThumb,
  ModalShell,
  ConfirmDialog,
  EmptyState,
  FormField,
  inputClassName,
  inputErrorClassName,
} from '../components/AdminUI';

const EMPTY_FORM = {
  name: '',
  category: MEDICINE_CATEGORIES[0],
  manufacturer: '',
  description: '',
  strength: '',
  packSize: '',
  mrp: '',
  image: null,
  quantity: '',
  minStockLevel: '15',
};

export function AdminMedicinesPage() {
  const { medicines, addMedicine, updateMedicine, deleteMedicine } =
    usePharmacyStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const imageInputRef = useRef(null);

  const paramQuery = searchParams.get('q') || '';
  const paramAdd = searchParams.get('add') === '1';

  const [searchQuery, setSearchQuery] = useState(paramQuery);
  const [lastParamQuery, setLastParamQuery] = useState(paramQuery);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('updated'); // 'updated' | 'name'

  const [modalMode, setModalMode] = useState(paramAdd ? 'add' : null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const [viewTarget, setViewTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  if (paramQuery !== lastParamQuery) {
    setLastParamQuery(paramQuery);
    if (paramQuery) setSearchQuery(paramQuery);
  }

  const clearAddQuery = () => {
    if (searchParams.has('add')) {
      const next = new URLSearchParams(searchParams);
      next.delete('add');
      setSearchParams(next, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = medicines.filter((m) => {
      const matchCat = categoryFilter === 'All' || m.category === categoryFilter;
      const matchStatus =
        statusFilter === 'All' || m.stockStatus === statusFilter;
      const matchQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.manufacturer.toLowerCase().includes(q) ||
        m.strength.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      return matchCat && matchStatus && matchQ;
    });

    return [...list].sort((a, b) =>
      sortBy === 'name'
        ? a.name.localeCompare(b.name)
        : new Date(b.updatedAt) - new Date(a.updatedAt)
    );
  }, [medicines, searchQuery, categoryFilter, statusFilter, sortBy]);

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setEditingId(null);
    setModalMode('add');
  };

  const openEdit = (med) => {
    setForm({
      name: med.name,
      category: med.category,
      manufacturer: med.manufacturer,
      description: med.description || med.summary || '',
      strength: med.strength,
      packSize: med.packSize,
      mrp: String(med.mrp),
      image: med.image || null,
      quantity: String(med.quantity),
      minStockLevel: String(med.minStockLevel),
    });
    setErrors({});
    setEditingId(med.id);
    setModalMode('edit');
  };

  const closeModal = () => {
    setModalMode(null);
    setEditingId(null);
    setErrors({});
    clearAddQuery();
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        image: 'Select a valid image file (JPG, PNG, or WebP).',
      }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result }));
        setErrors((prev) => ({ ...prev, image: '' }));
      }
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Medicine name is required.';
    if (!form.manufacturer.trim())
      next.manufacturer = 'Manufacturer is required.';
    if (!form.strength.trim()) next.strength = 'Strength is required.';
    if (!form.packSize.trim()) next.packSize = 'Pack size is required.';
    const mrpVal = Number(form.mrp);
    if (form.mrp === '' || !Number.isFinite(mrpVal) || mrpVal <= 0) {
      next.mrp = 'Enter a valid MRP greater than 0.';
    }
    const qtyVal = Number(form.quantity);
    if (form.quantity === '' || !Number.isFinite(qtyVal) || qtyVal < 0) {
      next.quantity = 'Enter a valid quantity (0 or more).';
    }
    const minVal = Number(form.minStockLevel);
    if (
      form.minStockLevel === '' ||
      !Number.isFinite(minVal) ||
      minVal < 1
    ) {
      next.minStockLevel = 'Minimum stock level must be at least 1.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (modalMode === 'add') {
      addMedicine(form);
    } else if (modalMode === 'edit' && editingId) {
      updateMedicine(editingId, form);
    }
    closeModal();
  };

  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setStatusFilter('All');
    setSortBy('updated');
  };

  const hasFilters =
    searchQuery.trim() !== '' ||
    categoryFilter !== 'All' ||
    statusFilter !== 'All';

  const previewStatus = deriveStockStatus(
    form.quantity === '' ? 0 : Number(form.quantity),
    Number(form.minStockLevel) || 15
  );

  return (
    <div className="space-y-5">
      <Panel
        title="Medicine Catalogue"
        subtitle="Changes sync directly with Stock Management and the public Medicines page."
        action={
          <>
            <Link
              to="/medicines"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DFF3] bg-white px-3.5 py-2 text-xs font-bold text-ink-muted hover:bg-lavender-soft hover:text-royal-purple"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Public Catalogue
            </Link>
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex items-center gap-1.5 rounded-full bg-royal-purple px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-deep-purple"
            >
              <Plus className="h-4 w-4" />
              Add Medicine
            </button>
          </>
        }
        noPadding
      >
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-[#F0EDF8] px-5 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <div className="relative flex-1 lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, manufacturer, strength..."
              className="w-full rounded-full border border-[#E4DFF3] bg-canvas py-2 pl-10 pr-4 text-xs font-medium text-ink placeholder:text-ink-soft focus:border-royal-purple focus:bg-white focus:outline-none focus:ring-2 focus:ring-lavender"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
              className="rounded-full border border-[#E4DFF3] bg-canvas px-3.5 py-2 text-xs font-bold text-ink focus:border-royal-purple focus:bg-white focus:outline-none"
            >
              <option value="All">All Categories</option>
              {MEDICINE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by stock status"
              className="rounded-full border border-[#E4DFF3] bg-canvas px-3.5 py-2 text-xs font-bold text-ink focus:border-royal-purple focus:bg-white focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort medicines"
              className="rounded-full border border-[#E4DFF3] bg-canvas px-3.5 py-2 text-xs font-bold text-ink focus:border-royal-purple focus:bg-white focus:outline-none"
            >
              <option value="updated">Sort: Last Updated</option>
              <option value="name">Sort: Name (A–Z)</option>
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full bg-lavender-soft px-3 py-2 text-xs font-bold text-royal-purple hover:bg-lavender"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={Pill}
            title="No medicines found"
            description="Try adjusting your search or filters, or add a new medicine."
            action={
              <button
                type="button"
                onClick={hasFilters ? resetFilters : openAdd}
                className="rounded-full bg-lavender px-4 py-2 text-xs font-bold text-royal-purple hover:bg-[#DDD6FF]"
              >
                {hasFilters ? 'Clear Filters' : 'Add Medicine'}
              </button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left">
              <thead>
                <tr className="border-b border-[#F0EDF8] bg-canvas/80 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                  <th className="px-6 py-3">Medicine</th>
                  <th className="px-4 py-3">Manufacturer</th>
                  <th className="px-4 py-3">Strength</th>
                  <th className="px-4 py-3">Pack Size</th>
                  <th className="px-4 py-3">MRP</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3">Stock Status</th>
                  <th className="px-4 py-3">Last Updated</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4F2FA] text-[13px]">
                {filtered.map((med) => (
                  <tr
                    key={med.id}
                    className="transition-colors hover:bg-lavender-soft/30"
                  >
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <MedicineThumb medicine={med} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate font-extrabold text-ink">
                            {med.name}
                          </p>
                          <p className="text-[11px] font-medium text-ink-soft">
                            {med.category}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium text-ink-muted">
                      {med.manufacturer}
                    </td>
                    <td className="px-4 py-3.5 text-xs font-semibold text-ink">
                      {med.strength}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-ink-muted">
                      {med.packSize}
                    </td>
                    <td className="px-4 py-3.5 text-xs font-extrabold text-ink">
                      &#8377;{med.mrp.toFixed(2)}
                    </td>
                    <td className="px-4 py-3.5 text-xs font-extrabold text-ink">
                      {med.quantity}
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
                          onClick={() => setViewTarget(med)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#EAE6F6] bg-white text-ink-muted hover:bg-lavender-soft hover:text-royal-purple"
                          aria-label={`View ${med.name}`}
                          title="View Details"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(med)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#EAE6F6] bg-white text-royal-purple hover:bg-lavender"
                          aria-label={`Edit ${med.name}`}
                          title="Edit Medicine"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(med)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#F6D7C9] bg-white text-[#B53D3E] hover:bg-peach"
                          aria-label={`Delete ${med.name}`}
                          title="Delete Medicine"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-[#F0EDF8] bg-canvas/50 px-6 py-3 text-xs font-medium text-ink-soft">
          Showing <strong className="text-ink">{filtered.length}</strong> of{' '}
          <strong className="text-ink">{medicines.length}</strong> medicines.
        </div>
      </Panel>

      {/* 3-Section Add / Edit Medicine Modal */}
      <ModalShell
        open={modalMode !== null}
        onClose={closeModal}
        title={modalMode === 'add' ? 'Add New Medicine' : 'Edit Medicine'}
        subtitle="Organised into Basic Details, Product Information, and Inventory Information."
        maxWidth="max-w-2xl"
        footer={
          <>
            <button
              type="button"
              onClick={closeModal}
              className="rounded-full border border-[#E4DFF3] bg-white px-4 py-2 text-xs font-bold text-ink-muted hover:bg-lavender-soft hover:text-royal-purple"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="medicine-form"
              className="inline-flex items-center gap-1.5 rounded-full bg-royal-purple px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-deep-purple"
            >
              <Save className="h-3.5 w-3.5" />
              {modalMode === 'add' ? 'Add Medicine' : 'Save Changes'}
            </button>
          </>
        }
      >
        <form
          id="medicine-form"
          onSubmit={handleSubmit}
          className="space-y-6"
          noValidate
        >
          {/* Section A: Basic Details */}
          <div className="space-y-3.5">
            <h4 className="border-b border-[#F0EDF8] pb-2 text-xs font-extrabold uppercase tracking-wider text-royal-purple">
              A. Basic Details
            </h4>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Medicine Name"
                htmlFor="med-name"
                required
                error={errors.name}
              >
                <input
                  id="med-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="e.g., Paracalm 650 Tablets"
                  className={errors.name ? inputErrorClassName : inputClassName}
                />
              </FormField>

              <FormField label="Category" htmlFor="med-cat" required>
                <select
                  id="med-cat"
                  value={form.category}
                  onChange={handleChange('category')}
                  className={inputClassName}
                >
                  {MEDICINE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </FormField>

              <div className="sm:col-span-2">
                <FormField
                  label="Manufacturer"
                  htmlFor="med-mfg"
                  required
                  error={errors.manufacturer}
                >
                  <input
                    id="med-mfg"
                    type="text"
                    value={form.manufacturer}
                    onChange={handleChange('manufacturer')}
                    placeholder="e.g., NovaCare Labs"
                    className={
                      errors.manufacturer ? inputErrorClassName : inputClassName
                    }
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField
                  label="Description"
                  htmlFor="med-desc"
                  hint="Optional"
                >
                  <textarea
                    id="med-desc"
                    rows={2}
                    value={form.description}
                    onChange={handleChange('description')}
                    placeholder="Brief note shown in medicine details..."
                    className={`${inputClassName} resize-none`}
                  />
                </FormField>
              </div>
            </div>
          </div>

          {/* Section B: Product Information */}
          <div className="space-y-3.5">
            <h4 className="border-b border-[#F0EDF8] pb-2 text-xs font-extrabold uppercase tracking-wider text-royal-purple">
              B. Product Information
            </h4>
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField
                label="Strength"
                htmlFor="med-strength"
                required
                error={errors.strength}
              >
                <input
                  id="med-strength"
                  type="text"
                  value={form.strength}
                  onChange={handleChange('strength')}
                  placeholder="e.g., 650 mg"
                  className={
                    errors.strength ? inputErrorClassName : inputClassName
                  }
                />
              </FormField>

              <FormField
                label="Pack Size"
                htmlFor="med-pack"
                required
                error={errors.packSize}
              >
                <input
                  id="med-pack"
                  type="text"
                  value={form.packSize}
                  onChange={handleChange('packSize')}
                  placeholder="e.g., Strip of 15"
                  className={
                    errors.packSize ? inputErrorClassName : inputClassName
                  }
                />
              </FormField>

              <FormField
                label="MRP (₹)"
                htmlFor="med-mrp"
                required
                error={errors.mrp}
              >
                <input
                  id="med-mrp"
                  type="number"
                  min="0"
                  step="0.5"
                  value={form.mrp}
                  onChange={handleChange('mrp')}
                  placeholder="e.g., 34.50"
                  className={errors.mrp ? inputErrorClassName : inputClassName}
                />
              </FormField>
            </div>

            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#EAE6F6] bg-canvas p-4">
              {form.image ? (
                <img
                  src={form.image}
                  alt="Medicine preview"
                  className="h-16 w-16 rounded-2xl border border-[#EAE6F6] object-cover"
                />
              ) : (
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-lavender text-royal-purple">
                  <Pill className="h-6 w-6" />
                </span>
              )}
              <div>
                <p className="text-xs font-extrabold text-ink">
                  Medicine Image
                </p>
                <p className="text-[11px] text-ink-soft">
                  Optional image previewed across admin and public catalogue.
                </p>
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-3 py-1.5 text-[11px] font-bold text-royal-purple hover:bg-[#DDD6FF]"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Upload Image
                  </button>
                  {form.image && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, image: null }))
                      }
                      className="rounded-full bg-peach-soft px-3 py-1.5 text-[11px] font-bold text-[#B53D3E]"
                    >
                      Remove
                    </button>
                  )}
                </div>
                {errors.image && (
                  <p className="mt-1 text-xs font-semibold text-[#B53D3E]">
                    {errors.image}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Section C: Inventory Information */}
          <div className="space-y-3.5">
            <h4 className="border-b border-[#F0EDF8] pb-2 text-xs font-extrabold uppercase tracking-wider text-royal-purple">
              C. Inventory Information
            </h4>
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField
                label="Available Quantity"
                htmlFor="med-qty"
                required
                error={errors.quantity}
              >
                <input
                  id="med-qty"
                  type="number"
                  min="0"
                  step="1"
                  value={form.quantity}
                  onChange={handleChange('quantity')}
                  placeholder="e.g., 50"
                  className={
                    errors.quantity ? inputErrorClassName : inputClassName
                  }
                />
              </FormField>

              <FormField
                label="Minimum Stock Level"
                htmlFor="med-min"
                required
                error={errors.minStockLevel}
              >
                <input
                  id="med-min"
                  type="number"
                  min="1"
                  step="1"
                  value={form.minStockLevel}
                  onChange={handleChange('minStockLevel')}
                  className={
                    errors.minStockLevel ? inputErrorClassName : inputClassName
                  }
                />
              </FormField>

              <div className="flex flex-col justify-between rounded-2xl border border-[#EFEBFB] bg-lavender-soft/60 px-4 py-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  Derived Stock Status
                </span>
                <div className="pt-1">
                  <StatusPill status={previewStatus} />
                </div>
              </div>
            </div>
          </div>
        </form>
      </ModalShell>

      {/* View Details Modal */}
      <ModalShell
        open={viewTarget !== null}
        onClose={() => setViewTarget(null)}
        title={viewTarget?.name || 'Medicine Details'}
        subtitle={viewTarget?.category}
        maxWidth="max-w-lg"
        footer={
          viewTarget && (
            <>
              <button
                type="button"
                onClick={() => {
                  const med = viewTarget;
                  setViewTarget(null);
                  openEdit(med);
                }}
                className="rounded-full bg-lavender px-4 py-2 text-xs font-bold text-royal-purple hover:bg-[#DDD6FF]"
              >
                Edit Medicine
              </button>
              <button
                type="button"
                onClick={() => setViewTarget(null)}
                className="rounded-full bg-royal-purple px-5 py-2 text-xs font-bold text-white hover:bg-deep-purple"
              >
                Close
              </button>
            </>
          )
        }
      >
        {viewTarget && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <MedicineThumb medicine={viewTarget} size="md" />
              <div className="space-y-1">
                <StatusPill status={viewTarget.stockStatus} />
                <p className="text-xs text-ink-soft">
                  Last updated: {viewTarget.lastUpdated}
                </p>
              </div>
            </div>
            {(viewTarget.description || viewTarget.summary) && (
              <p className="text-sm leading-relaxed text-ink-muted">
                {viewTarget.description || viewTarget.summary}
              </p>
            )}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl bg-canvas p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  Manufacturer
                </p>
                <p className="mt-1 font-extrabold text-ink">
                  {viewTarget.manufacturer}
                </p>
              </div>
              <div className="rounded-2xl bg-canvas p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  MRP
                </p>
                <p className="mt-1 text-sm font-extrabold text-royal-purple">
                  &#8377;{viewTarget.mrp.toFixed(2)}
                </p>
              </div>
              <div className="rounded-2xl bg-canvas p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  Strength &amp; Pack
                </p>
                <p className="mt-1 font-bold text-ink">
                  {viewTarget.strength} &bull; {viewTarget.packSize}
                </p>
              </div>
              <div className="rounded-2xl bg-canvas p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  Inventory
                </p>
                <p className="mt-1 font-extrabold text-ink">
                  {viewTarget.quantity} units (Min {viewTarget.minStockLevel})
                </p>
              </div>
            </div>
          </div>
        )}
      </ModalShell>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete Medicine"
        message={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.name}"? This will also remove it from Stock Management and the public Medicines page.`
            : ''
        }
        confirmLabel="Delete Medicine"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteMedicine(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
