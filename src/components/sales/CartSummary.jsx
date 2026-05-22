import DeleteIcon from '@mui/icons-material/Delete';
import {
  Box,
  Button,
  Divider,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useMemo, useState } from 'react';

import { calculateSaleTotals } from '../../utils/sales.js';
import { CurrencyText } from '../common/CurrencyText.jsx';

export function CartSummary({
  cart,
  products,
  taxRate,
  onQuantity,
  onRemove,
  onComplete,
  onClear,
}) {
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Tarjeta premium');
  const items = cart
    .map((cartItem) => {
      const product = products.find((item) => item.id === cartItem.productId);
      return product ? { ...product, quantity: cartItem.quantity } : null;
    })
    .filter(Boolean);
  const totals = useMemo(() => calculateSaleTotals(items, taxRate), [items, taxRate]);

  return (
    <Stack spacing={2}>
      <Typography variant="h6">Resumen de caja</Typography>
      {items.length ? (
        items.map((item) => (
          <Box key={item.id}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Box sx={{ flexGrow: 1 }}>
                <Typography fontWeight={700}>{item.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  <CurrencyText value={item.price} variant="body2" /> x {item.quantity}
                </Typography>
              </Box>
              <TextField
                size="small"
                type="number"
                value={item.quantity}
                onChange={(e) => onQuantity(item.id, e.target.value)}
                sx={{ width: 78 }}
              />
              <IconButton color="error" onClick={() => onRemove(item.id)}>
                <DeleteIcon />
              </IconButton>
            </Stack>
            <Divider sx={{ mt: 1.5 }} />
          </Box>
        ))
      ) : (
        <Typography color="text.secondary">Selecciona joyas para iniciar una venta.</Typography>
      )}
      <TextField
        label="Cliente"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        placeholder="Cliente privado"
        fullWidth
      />
      <TextField
        select
        label="Metodo de pago"
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
      >
        {['Tarjeta premium', 'Transferencia', 'Efectivo', 'Mixto'].map((method) => (
          <MenuItem key={method} value={method}>
            {method}
          </MenuItem>
        ))}
      </TextField>
      <Stack spacing={0.5}>
        <Stack direction="row" justifyContent="space-between">
          <Typography color="text.secondary">Subtotal</Typography>
          <CurrencyText value={totals.subtotal} />
        </Stack>
        <Stack direction="row" justifyContent="space-between">
          <Typography color="text.secondary">IVA {taxRate}%</Typography>
          <CurrencyText value={totals.taxAmount} />
        </Stack>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="h6">Total</Typography>
          <CurrencyText value={totals.total} variant="h6" />
        </Stack>
      </Stack>
      <Button
        variant="contained"
        size="large"
        disabled={!items.length}
        onClick={() => onComplete({ customerName, paymentMethod })}
      >
        Registrar venta
      </Button>
      <Button disabled={!items.length} onClick={onClear}>
        Limpiar carrito
      </Button>
    </Stack>
  );
}
