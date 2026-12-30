import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
  useRef,
} from 'react';
import { pharmacyConfig } from '../config/pharmacyConfig';
import { medicinesData, medicineCategories } from '../data/medicinesData';
import pharmacistProfileImg from '../assets/images/pharmacist-profile.jpg';

const PharmacyStoreContext = createContext(null);

export const MEDICINE_CATEGORIES = medicineCategories.filter((c) => c !== 'All');

export const STOCK_UPDATE_TYPES = [
  'Stock Added',
  'Stock Reduced',
  'Correction',
];

export function deriveStockStatus(quantity, minStockLevel = 15) {
  const qty = Number(quantity) || 0;
  const min = Number(minStockLevel) || 0;
  if (qty <= 0) return 'Out of Stock';
  if (qty <= min) return 'Low Stock';
  return 'In Stock';
}

export function formatShortDate(isoOrDate) {
  const d = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return String(isoOrDate);
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(isoOrDate) {
  const d = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return String(isoOrDate);
  const datePart = d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const timePart = d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return `${datePart}, ${timePart.toUpperCase()}`;
}

export function computeProfileCompletion(profile) {
  const fields = [
    { key: 'name', label: 'Pharmacy Name' },
    { key: 'phone', label: 'Contact Number' },
    { key: 'email', label: 'Email Address' },
    { key: 'licenceNumber', label: 'Drug Licence Number' },
    { key: 'licenceHolderName', label: 'Licence Holder Name' },
    { key: 'licenceType', label: 'Licence Type' },
    { key: 'licenceValidity', label: 'Licence Validity' },
    { key: 'address', label: 'Complete Address' },
    { key: 'city', label: 'City' },
    { key: 'state', label: 'State' },
    { key: 'pincode', label: 'Pincode' },
  ];

  const completed = fields.filter(
    (f) => String(profile?.[f.key] || '').trim().length > 0
  );
  const missing = fields.filter(
    (f) => String(profile?.[f.key] || '').trim().length === 0
  );

  return {
    percent: Math.round((completed.length / fields.length) * 100),
    completedCount: completed.length,
    totalCount: fields.length,
    missingLabels: missing.map((f) => f.label),
  };
}

const INITIAL_PHARMACY_PROFILE = {
  name: pharmacyConfig.brand.fullName,
  logo: null,
  phone: pharmacyConfig.contact.phoneDisplay,
  email: pharmacyConfig.contact.email,
  licenceNumber: 'KA-B12-20B-048291 / KA-B12-21B-048292',
  licenceHolderName: 'VelaRx Retail Healthcare LLP',
  licenceType: 'Retail Drug Licence — Form 20 & Form 21',
  licenceValidity: '01 Apr 2024 – 31 Mar 2029',
  address: pharmacyConfig.contact.addressLine1,
  city: 'Indiranagar, Bengaluru',
  state: 'Karnataka',
  pincode: '560038',
};

const INITIAL_PHARMACIST = {
  photo: pharmacistProfileImg,
  fullName: pharmacyConfig.pharmacist.name,
  registrationNumber: 'KSPC-48219-A',
  qualification: 'B.Pharm, Diploma in Clinical Pharmacy',
  contactInfo: '+91 98450 22190 • ananya.k@velarxpharmacy.in',
};

const INITIAL_STOCK_META = {
  'med-001': { qty: 124, min: 20, updatedAt: '2026-12-30T10:15:00' },
  'med-002': { qty: 46, min: 12, updatedAt: '2026-12-29T16:40:00' },
  'med-003': { qty: 68, min: 15, updatedAt: '2026-12-29T11:20:00' },
  'med-004': { qty: 9, min: 15, updatedAt: '2026-12-30T09:05:00' },
  'med-005': { qty: 82, min: 18, updatedAt: '2026-12-28T17:30:00' },
  'med-006': { qty: 54, min: 15, updatedAt: '2026-12-27T14:15:00' },
  'med-007': { qty: 11, min: 15, updatedAt: '2026-12-29T18:50:00' },
  'med-008': { qty: 0, min: 8, updatedAt: '2026-12-26T12:10:00' },
};

const INITIAL_MEDICINES = medicinesData.map((med) => {
  const meta = INITIAL_STOCK_META[med.id] || {
    qty: 30,
    min: 15,
    updatedAt: '2026-12-28T12:00:00',
  };
  return {
    id: med.id,
    name: med.name,
    genericName: med.genericName || '',
    category: med.category,
    manufacturer: med.manufacturer,
    description: med.summary || '',
    summary: med.summary || '',
    strength: med.strength,
    packSize: med.packSize,
    mrp: med.mrp,
    image: med.image || null,
    quantity: meta.qty,
    minStockLevel: meta.min,
    stockStatus: deriveStockStatus(meta.qty, meta.min),
    prescriptionRequired: Boolean(med.prescriptionRequired),
    storage: med.storage || 'Store below 30°C in a dry place.',
    pastelTone: med.pastelTone || 'lavender',
    featured: Boolean(med.featured),
    updatedAt: meta.updatedAt,
    lastUpdated: formatShortDate(meta.updatedAt),
  };
});

const INITIAL_STOCK_HISTORY = [
  {
    id: 'hist-101',
    medicineId: 'med-001',
    medicineName: 'Paracalm 650 Tablets',
    previousQuantity: 84,
    quantityChanged: 40,
    newQuantity: 124,
    updateType: 'Stock Added',
    dateTime: '2026-12-30T10:15:00',
    remarks: 'Weekly distributor refill received (Batch PC-2612).',
  },
  {
    id: 'hist-102',
    medicineId: 'med-004',
    medicineName: 'PantoEase DSR Capsules',
    previousQuantity: 16,
    quantityChanged: -7,
    newQuantity: 9,
    updateType: 'Stock Reduced',
    dateTime: '2026-12-30T09:05:00',
    remarks: 'Dispensed at counter — reorder required.',
  },
  {
    id: 'hist-103',
    medicineId: 'med-007',
    medicineName: 'SootheBerry Cough Syrup',
    previousQuantity: 19,
    quantityChanged: -8,
    newQuantity: 11,
    updateType: 'Stock Reduced',
    dateTime: '2026-12-29T18:50:00',
    remarks: 'Seasonal demand outflow; below minimum threshold.',
  },
  {
    id: 'hist-104',
    medicineId: 'med-002',
    medicineName: 'SunVita D3 Softgels',
    previousQuantity: 26,
    quantityChanged: 20,
    newQuantity: 46,
    updateType: 'Stock Added',
    dateTime: '2026-12-29T16:40:00',
    remarks: 'Wellness counter restock logged.',
  },
  {
    id: 'hist-105',
    medicineId: 'med-003',
    medicineName: 'GlycoBalance SR 500',
    previousQuantity: 38,
    quantityChanged: 30,
    newQuantity: 68,
    updateType: 'Stock Added',
    dateTime: '2026-12-29T11:20:00',
    remarks: 'Chronic care pack replenishment.',
  },
  {
    id: 'hist-106',
    medicineId: 'med-005',
    medicineName: 'CetiClear 10 Tablets',
    previousQuantity: 52,
    quantityChanged: 30,
    newQuantity: 82,
    updateType: 'Stock Added',
    dateTime: '2026-12-28T17:30:00',
    remarks: 'Allergy rack restocked.',
  },
  {
    id: 'hist-107',
    medicineId: 'med-006',
    medicineName: 'HydroCitrus ORS Sachets',
    previousQuantity: 48,
    quantityChanged: 6,
    newQuantity: 54,
    updateType: 'Correction',
    dateTime: '2026-12-27T14:15:00',
    remarks: 'Physical shelf count reconciliation.',
  },
  {
    id: 'hist-108',
    medicineId: 'med-008',
    medicineName: 'GlucoSense Test Strips Kit',
    previousQuantity: 4,
    quantityChanged: -4,
    newQuantity: 0,
    updateType: 'Stock Reduced',
    dateTime: '2026-12-26T12:10:00',
    remarks: 'Last kits sold; awaiting next vendor shipment.',
  },
];

const PASTEL_ROTATION = ['lavender', 'mint', 'peach', 'yellow'];

export function PharmacyStoreProvider({ children }) {
  const [pharmacyProfile, setPharmacyProfile] = useState(
    INITIAL_PHARMACY_PROFILE
  );
  const [pharmacist, setPharmacist] = useState(INITIAL_PHARMACIST);
  const [medicines, setMedicines] = useState(INITIAL_MEDICINES);
  const [stockHistory, setStockHistory] = useState(INITIAL_STOCK_HISTORY);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, tone = 'success') => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  // Pharmacy Profile
  const updatePharmacyProfile = useCallback(
    (next) => {
      setPharmacyProfile(next);
      showToast('Pharmacy profile updated across admin and public preview.');
    },
    [showToast]
  );

  // Pharmacist Management
  const savePharmacist = useCallback(
    (next) => {
      const isNew = !pharmacist;
      setPharmacist(next);
      showToast(
        isNew
          ? 'Pharmacist profile added and synced with public page.'
          : 'Pharmacist details updated and synced with public page.'
      );
    },
    [pharmacist, showToast]
  );

  const removePharmacist = useCallback(() => {
    setPharmacist(null);
    showToast('Pharmacist profile removed.', 'info');
  }, [showToast]);

  // Medicine Management
  const addMedicine = useCallback(
    (payload) => {
      const nowIso = new Date().toISOString();
      const quantity = Math.max(0, Math.floor(Number(payload.quantity) || 0));
      const minStockLevel = Math.max(
        1,
        Math.floor(Number(payload.minStockLevel) || 10)
      );
      const tone =
        PASTEL_ROTATION[medicines.length % PASTEL_ROTATION.length] || 'lavender';
      const newMed = {
        id: `med-${Date.now()}`,
        name: payload.name.trim(),
        genericName: (payload.genericName || '').trim() || payload.name.trim(),
        category: payload.category,
        manufacturer: payload.manufacturer.trim(),
        description: (payload.description || '').trim(),
        summary:
          (payload.description || '').trim() ||
          'Available at VelaRx Pharmacy counter.',
        strength: payload.strength.trim(),
        packSize: payload.packSize.trim(),
        mrp: Number(payload.mrp) || 0,
        image: payload.image || null,
        quantity,
        minStockLevel,
        stockStatus: deriveStockStatus(quantity, minStockLevel),
        prescriptionRequired: Boolean(payload.prescriptionRequired),
        storage: 'Store below 30°C in a cool, dry place.',
        pastelTone: tone,
        featured: false,
        updatedAt: nowIso,
        lastUpdated: formatShortDate(nowIso),
      };

      setMedicines((prev) => [newMed, ...prev]);
      setStockHistory((prev) => [
        {
          id: `hist-${Date.now()}`,
          medicineId: newMed.id,
          medicineName: newMed.name,
          previousQuantity: 0,
          quantityChanged: quantity,
          newQuantity: quantity,
          updateType: quantity === 0 ? 'Correction' : 'Stock Added',
          dateTime: nowIso,
          remarks: 'Initial stock recorded when medicine was added.',
        },
        ...prev,
      ]);
      showToast(`"${newMed.name}" added to the medicine catalogue.`);
      return newMed;
    },
    [medicines.length, showToast]
  );

  const updateMedicine = useCallback(
    (id, payload) => {
      const nowIso = new Date().toISOString();
      let prevQty = null;
      let nextQty = null;
      let medName = '';

      setMedicines((prev) =>
        prev.map((med) => {
          if (med.id !== id) return med;
          prevQty = med.quantity;
          nextQty = Math.max(0, Math.floor(Number(payload.quantity) || 0));
          const minStockLevel = Math.max(
            1,
            Math.floor(Number(payload.minStockLevel) || med.minStockLevel)
          );
          medName = payload.name.trim();
          const desc = (payload.description || '').trim();
          return {
            ...med,
            name: medName,
            category: payload.category,
            manufacturer: payload.manufacturer.trim(),
            description: desc,
            summary: desc || med.summary,
            strength: payload.strength.trim(),
            packSize: payload.packSize.trim(),
            mrp: Number(payload.mrp) || 0,
            image: payload.image !== undefined ? payload.image : med.image,
            quantity: nextQty,
            minStockLevel,
            stockStatus: deriveStockStatus(nextQty, minStockLevel),
            updatedAt: nowIso,
            lastUpdated: formatShortDate(nowIso),
          };
        })
      );

      if (prevQty !== null && nextQty !== null && prevQty !== nextQty) {
        setStockHistory((prev) => [
          {
            id: `hist-${Date.now()}`,
            medicineId: id,
            medicineName: medName,
            previousQuantity: prevQty,
            quantityChanged: nextQty - prevQty,
            newQuantity: nextQty,
            updateType: 'Correction',
            dateTime: nowIso,
            remarks: 'Quantity updated via Medicine Management.',
          },
          ...prev,
        ]);
      }

      showToast(`"${medName || 'Medicine'}" updated.`);
    },
    [showToast]
  );

  const deleteMedicine = useCallback(
    (id) => {
      const target = medicines.find((m) => m.id === id);
      setMedicines((prev) => prev.filter((m) => m.id !== id));
      if (target) {
        showToast(`"${target.name}" removed from the catalogue.`, 'info');
      }
    },
    [medicines, showToast]
  );

  // Stock Management (single update path → medicine + stockHistory + dashboard)
  const updateStock = useCallback(
    ({ medicineId, updateType, amount, updateDate, remarks }) => {
      const target = medicines.find((m) => m.id === medicineId);
      if (!target) {
        return { ok: false, error: 'Please select a valid medicine.' };
      }

      const raw = Number(amount);
      if (!Number.isFinite(raw) || raw < 0) {
        return { ok: false, error: 'Enter a valid non-negative number.' };
      }

      const numeric = Math.floor(raw);
      const previousQuantity = target.quantity;
      let newQuantity = previousQuantity;

      if (updateType === 'Stock Added') {
        if (numeric <= 0) {
          return { ok: false, error: 'Quantity to add must be greater than 0.' };
        }
        newQuantity = previousQuantity + numeric;
      } else if (updateType === 'Stock Reduced') {
        if (numeric <= 0) {
          return {
            ok: false,
            error: 'Quantity to reduce must be greater than 0.',
          };
        }
        if (numeric > previousQuantity) {
          return {
            ok: false,
            error: `Cannot reduce by ${numeric} units — only ${previousQuantity} available.`,
          };
        }
        newQuantity = previousQuantity - numeric;
      } else if (updateType === 'Correction') {
        newQuantity = numeric;
      }

      const quantityChanged = newQuantity - previousQuantity;

      // Preserve current time on selected date
      const now = new Date();
      let dateTimeIso = now.toISOString();
      if (updateDate) {
        const picked = new Date(`${updateDate}T${now.toTimeString().slice(0, 8)}`);
        if (!Number.isNaN(picked.getTime())) {
          dateTimeIso = picked.toISOString();
        }
      }

      const nextStatus = deriveStockStatus(newQuantity, target.minStockLevel);

      setMedicines((prev) =>
        prev.map((med) =>
          med.id === medicineId
            ? {
                ...med,
                quantity: newQuantity,
                stockStatus: nextStatus,
                updatedAt: dateTimeIso,
                lastUpdated: formatShortDate(dateTimeIso),
              }
            : med
        )
      );

      const entry = {
        id: `hist-${Date.now()}`,
        medicineId: target.id,
        medicineName: target.name,
        previousQuantity,
        quantityChanged,
        newQuantity,
        updateType,
        dateTime: dateTimeIso,
        remarks:
          (remarks || '').trim() ||
          `${updateType} recorded via Stock Management.`,
      };

      setStockHistory((prev) => [entry, ...prev]);
      showToast(
        `${target.name}: ${previousQuantity} → ${newQuantity} units (${nextStatus}).`
      );
      return { ok: true, entry };
    },
    [medicines, showToast]
  );

  // Derived data shared by Dashboard, Stock Management, and Public Site
  const stats = useMemo(() => {
    const totalMedicines = medicines.length;
    const availableMedicines = medicines.filter(
      (m) => m.stockStatus === 'In Stock'
    ).length;
    const lowStockMedicines = medicines.filter(
      (m) => m.stockStatus === 'Low Stock'
    ).length;
    const outOfStockMedicines = medicines.filter(
      (m) => m.stockStatus === 'Out of Stock'
    ).length;
    const requiringUpdates = lowStockMedicines + outOfStockMedicines;
    const profileCompletion = computeProfileCompletion(pharmacyProfile);

    const latestUpdated = medicines.reduce((latest, m) => {
      if (!latest) return m.updatedAt;
      return new Date(m.updatedAt) > new Date(latest) ? m.updatedAt : latest;
    }, null);

    // Weekly stock update summary (last 7 days relative to most recent log entry)
    const latestHistoryMs = stockHistory.reduce((max, entry) => {
      const t = new Date(entry.dateTime).getTime();
      return Number.isFinite(t) && t > max ? t : max;
    }, 0);
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    const weeklyEntries = latestHistoryMs
      ? stockHistory.filter((entry) => {
          const diff = latestHistoryMs - new Date(entry.dateTime).getTime();
          return diff >= 0 && diff <= sevenDaysMs;
        })
      : [];

    const weeklySummary = {
      totalUpdates: weeklyEntries.length,
      unitsAdded: weeklyEntries
        .filter((e) => e.quantityChanged > 0)
        .reduce((acc, e) => acc + e.quantityChanged, 0),
      unitsReduced: weeklyEntries
        .filter((e) => e.quantityChanged < 0)
        .reduce((acc, e) => acc + Math.abs(e.quantityChanged), 0),
      corrections: weeklyEntries.filter((e) => e.updateType === 'Correction')
        .length,
    };

    return {
      totalMedicines,
      availableMedicines,
      lowStockMedicines,
      outOfStockMedicines,
      requiringUpdates,
      profileCompletion,
      hasPharmacist: Boolean(pharmacist),
      lastCatalogueUpdate: latestUpdated
        ? formatShortDate(latestUpdated)
        : pharmacyConfig.storeDetails.lastCatalogueUpdate,
      weeklySummary,
    };
  }, [medicines, stockHistory, pharmacyProfile, pharmacist]);

  // Derived public-friendly view objects (single source of truth)
  const publicPharmacyInfo = useMemo(() => {
    const cityStatePin = [
      pharmacyProfile.city,
      pharmacyProfile.state,
      pharmacyProfile.pincode,
    ]
      .filter(Boolean)
      .join(', ')
      .replace(/, (\d{6})$/, ' $1');

    const fullAddress = [pharmacyProfile.address, cityStatePin]
      .filter(Boolean)
      .join(', ');

    const digitsOnly = String(pharmacyProfile.phone || '').replace(/[^\d+]/g, '');

    return {
      name: pharmacyProfile.name || pharmacyConfig.brand.fullName,
      logo: pharmacyProfile.logo,
      phoneDisplay: pharmacyProfile.phone || pharmacyConfig.contact.phoneDisplay,
      phoneHref: digitsOnly ? `tel:${digitsOnly}` : pharmacyConfig.contact.phoneHref,
      email: pharmacyProfile.email || pharmacyConfig.contact.email,
      addressLine1: pharmacyProfile.address || pharmacyConfig.contact.addressLine1,
      addressLine2: cityStatePin || pharmacyConfig.contact.addressLine2,
      fullAddress: fullAddress || pharmacyConfig.contact.fullAddress,
      lastCatalogueUpdate: stats.lastCatalogueUpdate,
      licenceItems: [
        {
          label: 'Licence Number(s)',
          value: pharmacyProfile.licenceNumber || 'To Be Updated',
          note: 'Retail drug licence certificates on display in store.',
        },
        {
          label: 'Licence Holder Name',
          value: pharmacyProfile.licenceHolderName || pharmacyProfile.name,
          note: 'Registered retail pharmacy entity.',
        },
        {
          label: 'Licence Type',
          value: pharmacyProfile.licenceType || 'Retail Drug Licence',
          note: 'For retail sale of scheduled and non-scheduled medicines.',
        },
        {
          label: 'Validity / Expiry Date',
          value: pharmacyProfile.licenceValidity || 'Available In Store',
          note: 'Updated upon each renewal cycle.',
        },
        {
          label: 'Issuing Authority',
          value: 'State Drugs Control Department',
          note: 'Issued as per applicable retail pharmacy regulations.',
        },
        {
          label: 'Licensed Premises Address',
          value: fullAddress || pharmacyConfig.contact.fullAddress,
          note: 'Matches the physical pharmacy premises.',
        },
      ],
    };
  }, [pharmacyProfile, stats.lastCatalogueUpdate]);

  const value = useMemo(
    () => ({
      pharmacyProfile,
      pharmacist,
      medicines,
      stockHistory,
      stats,
      publicPharmacyInfo,
      toast,
      dismissToast,
      updatePharmacyProfile,
      savePharmacist,
      removePharmacist,
      addMedicine,
      updateMedicine,
      deleteMedicine,
      updateStock,
    }),
    [
      pharmacyProfile,
      pharmacist,
      medicines,
      stockHistory,
      stats,
      publicPharmacyInfo,
      toast,
      dismissToast,
      updatePharmacyProfile,
      savePharmacist,
      removePharmacist,
      addMedicine,
      updateMedicine,
      deleteMedicine,
      updateStock,
    ]
  );

  return (
    <PharmacyStoreContext.Provider value={value}>
      {children}
    </PharmacyStoreContext.Provider>
  );
}

export function usePharmacyStore() {
  const ctx = useContext(PharmacyStoreContext);
  if (!ctx) {
    throw new Error(
      'usePharmacyStore must be used within PharmacyStoreProvider'
    );
  }
  return ctx;
}
