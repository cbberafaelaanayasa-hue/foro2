import { STOCK_STATUS } from '../types/jewelry.js';

export function getStockStatus(product) {
  if (!product.stock) return STOCK_STATUS.OUT;
  if (product.stock <= product.minStock) return STOCK_STATUS.LOW;
  return STOCK_STATUS.AVAILABLE;
}

export function isLowStock(product) {
  return getStockStatus(product) === STOCK_STATUS.LOW;
}
