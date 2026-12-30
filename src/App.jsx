import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PharmacyStoreProvider } from './context/PharmacyStoreContext';

import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { MedicinesPage } from './pages/MedicinesPage';
import { AboutPage } from './pages/AboutPage';
import { LicencePage } from './pages/LicencePage';
import { ContactPage } from './pages/ContactPage';

import { AdminLayout } from './admin/components/AdminLayout';
import { AdminDashboardPage } from './admin/pages/AdminDashboardPage';
import { AdminPharmacyProfilePage } from './admin/pages/AdminPharmacyProfilePage';
import { AdminPharmacistPage } from './admin/pages/AdminPharmacistPage';
import { AdminMedicinesPage } from './admin/pages/AdminMedicinesPage';
import { AdminStockPage } from './admin/pages/AdminStockPage';
import { AdminStockHistoryPage } from './admin/pages/AdminStockHistoryPage';

export default function App() {
  return (
    <PharmacyStoreProvider>
      <BrowserRouter>
        <Routes>
          {/* Admin Panel Route Tree (separate from public navigation) */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="pharmacy" element={<AdminPharmacyProfilePage />} />
            <Route path="pharmacist" element={<AdminPharmacistPage />} />
            <Route path="medicines" element={<AdminMedicinesPage />} />
            <Route path="stock" element={<AdminStockPage />} />
            <Route path="stock-history" element={<AdminStockHistoryPage />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>

          {/* Public VelaRx Pharmacy Website (connected to shared frontend state) */}
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/medicines" element={<MedicinesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/licence" element={<LicencePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PharmacyStoreProvider>
  );
}
