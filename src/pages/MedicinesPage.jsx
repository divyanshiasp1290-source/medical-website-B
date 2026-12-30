import { useMemo, useState } from 'react';
import { Search, X, SlidersHorizontal, CalendarClock, Pill } from 'lucide-react';
import { medicineCategories } from '../data/medicinesData';
import { usePharmacyStore } from '../context/PharmacyStoreContext';
import { MedicineCard } from '../components/medicines/MedicineCard';
import { MedicineDetailModal } from '../components/medicines/MedicineDetailModal';

const CATEGORY_ACTIVE_STYLES = {
  All: 'bg-royal-purple text-white border-royal-purple',
  'Pain & Fever': 'bg-[#51358B] text-white border-[#51358B]',
  'Vitamins & Wellness': 'bg-teal text-white border-teal',
  'Diabetes Care': 'bg-[#D65A5B] text-white border-[#D65A5B]',
  'Digestive Health': 'bg-[#B98200] text-white border-[#B98200]',
  'Allergy & Cold': 'bg-teal-dark text-white border-teal-dark',
  'First Aid': 'bg-deep-purple text-white border-deep-purple',
};

export function MedicinesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  const { medicines: allMedicines, publicPharmacyInfo } = usePharmacyStore();
  const categories = medicineCategories;

  const filteredMedicines = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return allMedicines.filter((med) => {
      const matchesCategory =
        activeCategory === 'All' || med.category === activeCategory;
      const matchesStock =
        stockFilter === 'All' ||
        med.stockStatus === stockFilter ||
        (stockFilter === 'Limited Stock' && med.stockStatus === 'Low Stock');
      const matchesQuery =
        !normalized ||
        med.name.toLowerCase().includes(normalized) ||
        (med.genericName || '').toLowerCase().includes(normalized) ||
        med.manufacturer.toLowerCase().includes(normalized) ||
        med.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesStock && matchesQuery;
    });
  }, [allMedicines, searchQuery, activeCategory, stockFilter]);

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setStockFilter('All');
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' || activeCategory !== 'All' || stockFilter !== 'All';

  return (
    <div className="pb-10">
      {/* Pastel Introduction Banner + Integrated Search */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[34px] bg-gradient-to-r from-lavender via-[#F2F0FF] to-mint/80 px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-peach/80 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-0 left-10 h-32 w-32 bg-dot-lavender opacity-50"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-royal-purple shadow-sm">
              <Pill className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              Medicine Catalogue
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              Explore Our Medicine Shelf
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Search by medicine name, active ingredient, or manufacturer to check
              MRP and stock availability before you visit.
            </p>

            {/* Prominent Search Input */}
            <div className="mx-auto mt-7 flex max-w-2xl items-center gap-2 rounded-full border-2 border-white bg-white p-2 shadow-[0_14px_34px_-12px_rgba(81,53,139,0.25)]">
              <Search
                className="ml-3 h-5 w-5 shrink-0 text-royal-purple"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search medicines (e.g. Paracetamol, Vitamin D3, ORS)..."
                aria-label="Search medicines"
                className="w-full bg-transparent px-1 py-2 text-sm font-medium text-ink placeholder:text-ink-soft focus:outline-none sm:text-[0.95rem]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lavender-soft text-ink-muted transition-colors hover:bg-lavender hover:text-royal-purple"
                  aria-label="Clear search query"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <span className="hidden rounded-full bg-royal-purple px-5 py-2.5 text-xs font-bold text-white sm:inline-flex">
                Search
              </span>
            </div>

            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
              <CalendarClock className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              Last updated: {publicPharmacyInfo.lastCatalogueUpdate}
            </div>
          </div>
        </div>
      </section>

      {/* Category Filters & Stock Toggle */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Pills */}
          <div
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter medicines by category"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const activeClass =
                CATEGORY_ACTIVE_STYLES[cat] || CATEGORY_ACTIVE_STYLES.All;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    isActive
                      ? `${activeClass} shadow-sm`
                      : 'border-[#E6E2F5] bg-white text-ink-muted hover:border-royal-purple/30 hover:bg-lavender-soft hover:text-royal-purple'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Stock Dropdown & Count */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E2F5] bg-white px-3.5 py-2 text-xs font-semibold text-ink-muted sm:text-sm">
              <SlidersHorizontal
                className="h-4 w-4 text-teal"
                aria-hidden="true"
              />
              <label htmlFor="stock-filter" className="sr-only">
                Filter by stock status
              </label>
              <select
                id="stock-filter"
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value)}
                className="bg-transparent font-bold text-ink focus:outline-none"
              >
                <option value="All">All Stock Status</option>
                <option value="In Stock">In Stock</option>
                <option value="Limited Stock">Limited Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-full bg-peach px-3.5 py-2 text-xs font-bold text-[#A73E3F] transition-colors hover:bg-[#F9D8C9]"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <p className="mt-4 text-xs font-semibold text-ink-soft sm:text-sm">
          Showing <span className="font-extrabold text-royal-purple">{filteredMedicines.length}</span>{' '}
          of {allMedicines.length} medicines
        </p>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        {filteredMedicines.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMedicines.map((med) => (
              <MedicineCard
                key={med.id}
                medicine={med}
                onSelect={setSelectedMedicine}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-[30px] border border-dashed border-[#D2C9F5] bg-lavender-soft/60 px-6 py-16 text-center">
            <p className="text-lg font-extrabold text-ink">
              No matching medicines found
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              Try a different keyword or reset your category and stock filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-royal-purple px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-deep-purple"
            >
              Show All Medicines
            </button>
          </div>
        )}
      </section>

      <MedicineDetailModal
        medicine={selectedMedicine}
        onClose={() => setSelectedMedicine(null)}
      />
    </div>
  );
}
