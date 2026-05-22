import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from '@mui/material';

import { formatCurrency } from '../../utils/currency.js';
import { formatDateTime } from '../../utils/dates.js';

export function SaleDetailDialog({ sale, onClose }) {
  return (
    <Dialog open={Boolean(sale)} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Detalle de venta {sale?.code}</DialogTitle>
      <DialogContent>
        {sale ? (
          <Stack spacing={2}>
            <Typography color="text.secondary">
              {formatDateTime(sale.createdAt)} · {sale.customerName} · {sale.paymentMethod}
            </Typography>
            {sale.items.map((item) => (
              <Stack key={item.productId} direction="row" justifyContent="space-between">
                <Typography>
                  {item.name} x {item.quantity}
                </Typography>
                <Typography>{formatCurrency(item.total)}</Typography>
              </Stack>
            ))}
            <Divider />
            <Stack direction="row" justifyContent="space-between">
              <Typography>Subtotal</Typography>
              <Typography>{formatCurrency(sale.subtotal)}</Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography>IVA</Typography>
              <Typography>{formatCurrency(sale.taxAmount)}</Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="h6">Total</Typography>
              <Typography variant="h6">{formatCurrency(sale.total)}</Typography>
            </Stack>
          </Stack>
        ) : null}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cerrar</Button>
      </DialogActions>
    </Dialog>
  );
}
