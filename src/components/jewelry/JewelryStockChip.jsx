import { Chip } from '@mui/material';

import { STOCK_STATUS } from '../../types/jewelry.js';
import { getStockStatus } from '../../utils/stock.js';

const statusMap = {
  [STOCK_STATUS.OUT]: { label: 'Agotado', color: 'error' },
  [STOCK_STATUS.LOW]: { label: 'Stock bajo', color: 'warning' },
  [STOCK_STATUS.AVAILABLE]: { label: 'Disponible', color: 'success' },
};

export function JewelryStockChip({ product }) {
  const status = statusMap[getStockStatus(product)];
  return (
    <Chip
      size="small"
      label={`${status.label} (${product.stock})`}
      color={status.color}
      variant="outlined"
    />
  );
}
