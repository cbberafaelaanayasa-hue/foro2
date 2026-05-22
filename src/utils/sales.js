export function calculateSaleTotals(items, taxRate = 13) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxAmount = subtotal * (Number(taxRate) / 100);
  return {
    subtotal,
    taxRate: Number(taxRate),
    taxAmount,
    total: subtotal + taxAmount,
  };
}
