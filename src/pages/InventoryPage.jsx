import TuneIcon from '@mui/icons-material/Tune';
import { Button, Card, CardContent, Grid, Stack, Typography } from '@mui/material';
import { useState } from 'react';

import { EmptyState } from '../components/common/EmptyState.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { InventoryMovementsTable } from '../components/inventory/InventoryMovementsTable.jsx';
import { StockAdjustmentDialog } from '../components/inventory/StockAdjustmentDialog.jsx';
import { JewelryStockChip } from '../components/jewelry/JewelryStockChip.jsx';
import { useJewelry } from '../hooks/useJewelry.js';

export function InventoryPage() {
  const { state, dispatch } = useJewelry();
  const [product, setProduct] = useState(null);

  return (
    <>
      <PageHeader
        title="Inventario"
        subtitle="Control de existencias y trazabilidad de movimientos."
      />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {state.jewelry
          .filter((item) => item.isActive)
          .map((item) => (
            <Grid key={item.id} size={{ xs: 12, md: 4 }}>
              <Card>
                <CardContent>
                  <Stack spacing={1.5}>
                    <Typography variant="h6">{item.name}</Typography>
                    <Typography color="text.secondary">{item.sku}</Typography>
                    <JewelryStockChip product={item} />
                    <Button
                      variant="outlined"
                      startIcon={<TuneIcon />}
                      onClick={() => setProduct(item)}
                    >
                      Ajustar stock
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
      </Grid>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Movimientos
      </Typography>
      {state.inventoryMovements.length ? (
        <InventoryMovementsTable movements={state.inventoryMovements} products={state.jewelry} />
      ) : (
        <EmptyState
          title="Sin movimientos"
          message="Los ajustes y ventas actualizaran este historial."
        />
      )}
      <StockAdjustmentDialog
        product={product}
        onClose={() => setProduct(null)}
        onSubmit={(payload) => {
          dispatch({ type: 'adjustStock', payload });
          setProduct(null);
        }}
      />
    </>
  );
}
