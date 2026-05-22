import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  MenuItem,
  TextField,
} from '@mui/material';
import { useState } from 'react';

const emptyForm = {
  sku: '',
  name: '',
  collectionId: '',
  gemstone: '',
  material: '',
  price: 0,
  cost: 0,
  stock: 0,
  minStock: 1,
  certificateCode: '',
  description: '',
  image: '',
  isFeatured: false,
};

export function JewelryFormDialog({ open, product, collections, onClose, onSubmit }) {
  const [form, setForm] = useState(
    () => product || { ...emptyForm, collectionId: collections[0]?.id || '' },
  );

  if (!open) return null;

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const submit = () => {
    if (!form.name.trim() || !form.sku.trim() || Number(form.price) < 0 || Number(form.stock) < 0)
      return;
    onSubmit(form);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{product ? 'Editar joya' : 'Nueva joya'}</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ pt: 1 }}>
          {[
            ['sku', 'SKU'],
            ['name', 'Nombre'],
            ['gemstone', 'Piedra preciosa'],
            ['material', 'Material'],
            ['certificateCode', 'Certificado'],
            ['image', 'URL imagen'],
          ].map(([field, label]) => (
            <Grid key={field} size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label={label}
                value={form[field]}
                onChange={(e) => update(field, e.target.value)}
              />
            </Grid>
          ))}
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              select
              fullWidth
              label="Coleccion"
              value={form.collectionId}
              onChange={(e) => update('collectionId', e.target.value)}
            >
              {collections.map((collection) => (
                <MenuItem key={collection.id} value={collection.id}>
                  {collection.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          {[
            ['price', 'Precio'],
            ['cost', 'Costo'],
            ['stock', 'Stock'],
            ['minStock', 'Stock minimo'],
          ].map(([field, label]) => (
            <Grid key={field} size={{ xs: 12, md: 3 }}>
              <TextField
                fullWidth
                type="number"
                label={label}
                value={form[field]}
                onChange={(e) => update(field, e.target.value)}
              />
            </Grid>
          ))}
          <Grid size={12}>
            <TextField
              fullWidth
              multiline
              minRows={3}
              label="Descripcion"
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
            />
          </Grid>
          <Grid size={12}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={Boolean(form.isFeatured)}
                  onChange={(e) => update('isFeatured', e.target.checked)}
                />
              }
              label="Pieza destacada"
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={submit}>
          Guardar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
