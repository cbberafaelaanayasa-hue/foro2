import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from '@mui/material';

import { formatCurrency } from '../../utils/currency.js';
import { JewelryStockChip } from './JewelryStockChip.jsx';

export function JewelryTable({ products, collections, onEdit, onDelete }) {
  const collectionName = (id) =>
    collections.find((item) => item.id === id)?.name || 'Sin coleccion';

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Joya</TableCell>
            <TableCell>Coleccion</TableCell>
            <TableCell>Material</TableCell>
            <TableCell>Precio</TableCell>
            <TableCell>Stock</TableCell>
            <TableCell align="right">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id} hover>
              <TableCell>
                <strong>{product.name}</strong>
                <br />
                {product.sku}
              </TableCell>
              <TableCell>{collectionName(product.collectionId)}</TableCell>
              <TableCell>{product.material}</TableCell>
              <TableCell>{formatCurrency(product.price)}</TableCell>
              <TableCell>
                <JewelryStockChip product={product} />
              </TableCell>
              <TableCell align="right">
                <Tooltip title="Editar">
                  <IconButton onClick={() => onEdit(product)}>
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Eliminar">
                  <IconButton color="error" onClick={() => onDelete(product)}>
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
