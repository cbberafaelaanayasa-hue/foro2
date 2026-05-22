import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

import { formatDateTime } from '../../utils/dates.js';

export function InventoryMovementsTable({ movements, products }) {
  const productName = (id) => products.find((item) => item.id === id)?.name || 'Joya no disponible';

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Fecha</TableCell>
            <TableCell>Joya</TableCell>
            <TableCell>Tipo</TableCell>
            <TableCell>Cantidad</TableCell>
            <TableCell>Stock</TableCell>
            <TableCell>Motivo</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {movements.map((movement) => (
            <TableRow key={movement.id} hover>
              <TableCell>{formatDateTime(movement.createdAt)}</TableCell>
              <TableCell>{productName(movement.productId)}</TableCell>
              <TableCell>{movement.type}</TableCell>
              <TableCell>{movement.quantity}</TableCell>
              <TableCell>
                {movement.previousStock} → {movement.newStock}
              </TableCell>
              <TableCell>{movement.reason}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
