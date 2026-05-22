import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { Box, Button, Card, CardContent, CardMedia, Stack, Typography } from '@mui/material';

import { CurrencyText } from '../common/CurrencyText.jsx';
import { JewelryStockChip } from '../jewelry/JewelryStockChip.jsx';

export function JewelrySaleCard({ product, onAdd }) {
  return (
    <Card sx={{ height: '100%', overflow: 'hidden' }}>
      <CardMedia component="img" height="170" image={product.image} alt={product.name} />
      <CardContent>
        <Stack spacing={1.25}>
          <Box>
            <Typography variant="h6">{product.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {product.material}
            </Typography>
          </Box>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <CurrencyText value={product.price} />
            <JewelryStockChip product={product} />
          </Stack>
          <Button
            fullWidth
            variant="contained"
            startIcon={<AddShoppingCartIcon />}
            disabled={!product.stock || !product.isActive}
            onClick={() => onAdd(product.id)}
          >
            Agregar
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
