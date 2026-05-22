import AddIcon from '@mui/icons-material/Add';
import { useState } from 'react';

import { CollectionFormDialog } from '../components/collections/CollectionFormDialog.jsx';
import { CollectionTable } from '../components/collections/CollectionTable.jsx';
import { ConfirmDialog } from '../components/common/ConfirmDialog.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { useJewelry } from '../hooks/useJewelry.js';

export function CollectionsPage() {
  const { state, dispatch } = useJewelry();
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [open, setOpen] = useState(false);

  const save = (form) => {
    dispatch({ type: editing ? 'updateCollection' : 'addCollection', payload: form });
    setEditing(null);
    setOpen(false);
  };

  return (
    <>
      <PageHeader
        title="Colecciones"
        subtitle="Lineas editoriales para ordenar el catalogo de lujo."
        actionLabel="Nueva coleccion"
        actionIcon={<AddIcon />}
        onAction={() => setOpen(true)}
      />
      <CollectionTable
        collections={state.collections}
        onEdit={(collection) => {
          setEditing(collection);
          setOpen(true);
        }}
        onDelete={setDeleting}
      />
      <CollectionFormDialog
        key={editing?.id || (open ? 'new-collection' : 'closed-collection')}
        open={open}
        collection={editing}
        onClose={() => {
          setOpen(false);
          setEditing(null);
        }}
        onSubmit={save}
      />
      <ConfirmDialog
        open={Boolean(deleting)}
        title="Eliminar coleccion"
        message="No se eliminara si hay joyas asociadas a esta coleccion."
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          dispatch({ type: 'deleteCollection', payload: deleting.id });
          setDeleting(null);
        }}
      />
    </>
  );
}
