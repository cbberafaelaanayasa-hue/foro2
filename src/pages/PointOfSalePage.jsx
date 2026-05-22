import { Card, CardContent, Grid } from '@mui/material';

import { PageHeader } from '../components/common/PageHeader.jsx';
import { CartSummary } from '../components/sales/CartSummary.jsx';
import { JewelrySaleCard } from '../components/sales/JewelrySaleCard.jsx';
import { useJewelry } from '../hooks/useJewelry.js';

export function PointOfSalePage() {
  const { state, dispatch } = useJewelry();
  const products = state.jewelry.filter((product) => product.isActive);

  return (
    <>
      <PageHeader
        title="Punto de venta premium"
        subtitle="Venta consultiva con carrito, IVA y stock validado."
      />
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Grid container spacing={2}>
            {products.map((product) => (
              <Grid key={product.id} size={{ xs: 12, sm: 6, xl: 4 }}>
                <JewelrySaleCard
                  product={product}
                  onAdd={(id) => dispatch({ type: 'addToCart', payload: id })}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ position: { lg: 'sticky' }, top: 88 }}>
            <CardContent>
              <CartSummary
                cart={state.cart}
                products={state.jewelry}
                taxRate={state.settings.taxRate}
                onQuantity={(productId, quantity) =>
                  dispatch({ type: 'updateCartItemQuantity', payload: { productId, quantity } })
                }
                onRemove={(id) => dispatch({ type: 'removeFromCart', payload: id })}
                onClear={() => dispatch({ type: 'clearCart' })}
                onComplete={(payload) => dispatch({ type: 'completeSale', payload })}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}
