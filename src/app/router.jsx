import { Navigate, Route, Routes } from 'react-router-dom';

import { AppLayout } from '../components/layout/AppLayout.jsx';
import { CollectionsPage } from '../pages/CollectionsPage.jsx';
import { DashboardPage } from '../pages/DashboardPage.jsx';
import { InventoryPage } from '../pages/InventoryPage.jsx';
import { JewelryPage } from '../pages/JewelryPage.jsx';
import { NotFoundPage } from '../pages/NotFoundPage.jsx';
import { PointOfSalePage } from '../pages/PointOfSalePage.jsx';
import { SalesPage } from '../pages/SalesPage.jsx';
import { SettingsPage } from '../pages/SettingsPage.jsx';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="joyas" element={<JewelryPage />} />
        <Route path="colecciones" element={<CollectionsPage />} />
        <Route path="caja" element={<PointOfSalePage />} />
        <Route path="ventas" element={<SalesPage />} />
        <Route path="inventario" element={<InventoryPage />} />
        <Route path="configuracion" element={<SettingsPage />} />
        <Route path="404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
}
