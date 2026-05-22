import { Card, CardContent, Grid, MenuItem, Stack, TextField, Typography } from '@mui/material';

import { PageHeader } from '../components/common/PageHeader.jsx';
import { ThemeModeToggle } from '../components/layout/ThemeModeToggle.jsx';
import { useJewelry } from '../hooks/useJewelry.js';

export function SettingsPage() {
  const { state, dispatch } = useJewelry();
  const update = (field, value) =>
    dispatch({ type: 'updateSettings', payload: { [field]: value } });

  return (
    <>
      <PageHeader title="Configuracion" subtitle="Preferencias visuales y comerciales del MVP." />
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Stack spacing={2}>
                <Typography variant="h6">Marca y ventas</Typography>
                <TextField
                  label="Nombre de marca"
                  value={state.settings.brandName}
                  onChange={(e) => update('brandName', e.target.value)}
                />
                <TextField
                  select
                  label="Moneda"
                  value={state.settings.currency}
                  onChange={(e) => update('currency', e.target.value)}
                >
                  <MenuItem value="BOB">BOB</MenuItem>
                </TextField>
                <TextField
                  label="IVA (%)"
                  type="number"
                  value={state.settings.taxRate}
                  inputProps={{ min: 0, max: 100 }}
                  onChange={(e) =>
                    update('taxRate', Math.min(100, Math.max(0, Number(e.target.value || 0))))
                  }
                />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Stack spacing={2}>
                <Typography variant="h6">Apariencia</Typography>
                <ThemeModeToggle />
                <Typography color="text.secondary">
                  MVP sin backend, autenticacion, facturacion real, pasarela de pago ni reportes
                  avanzados.
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}
