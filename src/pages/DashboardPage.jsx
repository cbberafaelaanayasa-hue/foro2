import DiamondIcon from '@mui/icons-material/Diamond';
import InventoryIcon from '@mui/icons-material/Inventory';
import PaidIcon from '@mui/icons-material/Paid';
import WarningIcon from '@mui/icons-material/Warning';
import { Card, CardContent, Grid, Stack, Typography } from '@mui/material';

import { CurrencyText } from '../components/common/CurrencyText.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { StatCard } from '../components/common/StatCard.jsx';
import { useJewelry } from '../hooks/useJewelry.js';
import { isToday } from '../utils/dates.js';
import { isLowStock } from '../utils/stock.js';

export function DashboardPage() {
  const {
    state: { jewelry, sales },
  } = useJewelry();
  const activeProducts = jewelry.filter((item) => item.isActive);
  const lowStock = activeProducts.filter(isLowStock);
  const todaysSales = sales.filter((sale) => isToday(sale.createdAt));
  const totalSold = sales.reduce((sum, sale) => sum + sale.total, 0);
  const featured = activeProducts
    .filter((item) => item.isFeatured || item.stock <= item.minStock)
    .slice(0, 5);

  return (
    <>
      <PageHeader
        title="Dashboard ejecutivo"
        subtitle="Vision comercial de piezas exclusivas, caja y stock limitado."
      />
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard label="Total de joyas" value={activeProducts.length} icon={<DiamondIcon />} />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard
            label="Stock bajo"
            value={lowStock.length}
            icon={<WarningIcon />}
            tone="warning"
          />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard
            label="Ventas del dia"
            value={todaysSales.length}
            icon={<InventoryIcon />}
            tone="secondary"
          />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard
            label="Total vendido"
            value={<CurrencyText value={totalSold} />}
            icon={<PaidIcon />}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Ultimas ventas
              </Typography>
              <Stack spacing={2}>
                {sales.slice(0, 5).map((sale) => (
                  <Stack key={sale.id} direction="row" justifyContent="space-between">
                    <Typography>{sale.code}</Typography>
                    <CurrencyText value={sale.total} />
                  </Stack>
                ))}
                {!sales.length ? (
                  <Typography color="text.secondary">Aun no hay ventas registradas.</Typography>
                ) : null}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Stock limitado
              </Typography>
              <Stack spacing={2}>
                {featured.map((item) => (
                  <Stack key={item.id} direction="row" justifyContent="space-between">
                    <Typography>{item.name}</Typography>
                    <Typography color="text.secondary">{item.stock} u.</Typography>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}
