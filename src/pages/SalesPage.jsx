import { useMemo, useState } from 'react';

import { EmptyState } from '../components/common/EmptyState.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { SearchField } from '../components/common/SearchField.jsx';
import { SaleDetailDialog } from '../components/sales/SaleDetailDialog.jsx';
import { SalesTable } from '../components/sales/SalesTable.jsx';
import { useJewelry } from '../hooks/useJewelry.js';

export function SalesPage() {
  const { state } = useJewelry();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const sales = useMemo(
    () =>
      state.sales.filter((sale) =>
        `${sale.code} ${sale.customerName}`.toLowerCase().includes(search.toLowerCase()),
      ),
    [state.sales, search],
  );

  return (
    <>
      <PageHeader
        title="Registro de ventas"
        subtitle="Historial comercial con detalle y totales."
      />
      <SearchField value={search} onChange={setSearch} placeholder="Buscar por codigo o cliente" />
      <div style={{ height: 16 }} />
      {sales.length ? (
        <SalesTable sales={sales} onView={setSelected} />
      ) : (
        <EmptyState title="Sin ventas" message="Las ventas registradas apareceran aqui." />
      )}
      <SaleDetailDialog sale={selected} onClose={() => setSelected(null)} />
    </>
  );
}
