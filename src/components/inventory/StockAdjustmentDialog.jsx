import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';
import { useState } from 'react';

export function StockAdjustmentDialog({ product, onClose, onSubmit }) {
  const [quantity, setQuantity] = useState(1);
  const [reason, setReason] = useState('Ajuste manual');

  return (
    <Dialog open={Boolean(product)} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Ajustar stock</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <TextField label="Joya" value={product?.name || ''} fullWidth disabled />
          <TextField
            label="Cantidad (+ entrada / - salida)"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            fullWidth
          />
          <TextField
            label="Motivo"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            fullWidth
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button
          variant="contained"
          onClick={() => onSubmit({ productId: product.id, quantity, reason })}
        >
          Guardar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
