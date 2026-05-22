import AddIcon from '@mui/icons-material/Add';
import { useMemo, useState } from 'react';

import { ConfirmDialog } from '../components/common/ConfirmDialog.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { JewelryFilters } from '../components/jewelry/JewelryFilters.jsx';
import { JewelryFormDialog } from '../components/jewelry/JewelryFormDialog.jsx';
import { JewelryTable } from '../components/jewelry/JewelryTable.jsx';
import { useJewelry } from '../hooks/useJewelry.js';

export function JewelryPage() {
  const { state, dispatch } = useJewelry();
  const [search, setSearch] = useState('');
  const [collectionId, setCollectionId] = useState('');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const products = useMemo(
    () =>
      state.jewelry.filter((product) => {
        const matchesText = `${product.name} ${product.sku} ${product.gemstone}`
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesCollection = !collectionId || product.collectionId === collectionId;
        return product.isActive && matchesText && matchesCollection;
      }),
    [state.jewelry, search, collectionId],
  );

  const save = (form) => {
    dispatch({ type: editing ? 'updateJewelry' : 'addJewelry', payload: form });
    setDialogOpen(false);
    setEditing(null);
  };

  return (
    <>
      <PageHeader
        title="Gestion de joyas"
        subtitle="Catalogo comercial con stock, certificados y precios premium."
        actionLabel="Nueva joya"
        actionIcon={<AddIcon />}
        onAction={() => setDialogOpen(true)}
      />
      <JewelryFilters
        search={search}
        onSearch={setSearch}
        collectionId={collectionId}
        onCollectionChange={setCollectionId}
        collections={state.collections}
      />
      {products.length ? (
        <JewelryTable
          products={products}
          collections={state.collections}
          onEdit={(product) => {
            setEditing(product);
            setDialogOpen(true);
          }}
          onDelete={setDeleting}
        />
      ) : (
        <EmptyState title="Sin joyas" message="No hay piezas que coincidan con los filtros." />
      )}
      <JewelryFormDialog
        key={editing?.id || (dialogOpen ? 'new-jewelry' : 'closed-jewelry')}
        open={dialogOpen}
        product={editing}
        collections={state.collections}
        onClose={() => {
          setDialogOpen(false);
          setEditing(null);
        }}
        onSubmit={save}
      />
      <ConfirmDialog
        open={Boolean(deleting)}
        title="Eliminar joya"
        message="Si la pieza tiene ventas, se marcara como inactiva para conservar el historial."
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          dispatch({ type: 'deleteJewelry', payload: deleting.id });
          setDeleting(null);
        }}
      />
    </>
  );
}
