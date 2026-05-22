import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {
  Box,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

export function CollectionTable({ collections, onEdit, onDelete }) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Coleccion</TableCell>
            <TableCell>Descripcion</TableCell>
            <TableCell align="right">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {collections.map((collection) => (
            <TableRow key={collection.id} hover>
              <TableCell>
                <Box
                  component="span"
                  sx={{
                    display: 'inline-block',
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    bgcolor: collection.color,
                    mr: 1,
                  }}
                />
                <strong>{collection.name}</strong>
              </TableCell>
              <TableCell>{collection.description}</TableCell>
              <TableCell align="right">
                <IconButton onClick={() => onEdit(collection)}>
                  <EditIcon />
                </IconButton>
                <IconButton color="error" onClick={() => onDelete(collection)}>
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
