/**
 * Medicine Service Layer
 * ----------------------
 * Currently backed by local demo data (`medicinesData`).
 * Prepared so swapping to Supabase (`supabase.from('medicines').select('*')`)
 * or a REST endpoint later won't require changing page components.
 */

import { medicinesData, medicineCategories } from '../data/medicinesData';

export const medicineService = {
  getCategories() {
    return medicineCategories;
  },

  getAllMedicines() {
    return medicinesData;
  },

  getFeaturedMedicines(limit = 4) {
    return medicinesData.filter((item) => item.featured).slice(0, limit);
  },

  filterMedicines({ query = '', category = 'All', stockFilter = 'All' } = {}) {
    const normalizedQuery = query.trim().toLowerCase();

    return medicinesData.filter((med) => {
      const matchesCategory = category === 'All' || med.category === category;
      const matchesStock =
        stockFilter === 'All' || med.stockStatus === stockFilter;
      const matchesQuery =
        !normalizedQuery ||
        med.name.toLowerCase().includes(normalizedQuery) ||
        med.genericName.toLowerCase().includes(normalizedQuery) ||
        med.manufacturer.toLowerCase().includes(normalizedQuery) ||
        med.category.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesStock && matchesQuery;
    });
  },
};
