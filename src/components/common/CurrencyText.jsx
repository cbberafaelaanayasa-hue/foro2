import { Typography } from '@mui/material';

import { formatCurrency } from '../../utils/currency.js';

export function CurrencyText({
  value,
  currency = 'BOB',
  variant = 'body1',
  color = 'text.primary',
}) {
  return (
    <Typography component="span" variant={variant} color={color} fontWeight={700}>
      {formatCurrency(value, currency)}
    </Typography>
  );
}
