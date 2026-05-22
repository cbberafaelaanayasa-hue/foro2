import { Button, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <Stack spacing={2} alignItems="flex-start">
      <Typography variant="h4">Pagina no encontrada</Typography>
      <Typography color="text.secondary">La ruta solicitada no forma parte del MVP.</Typography>
      <Button component={RouterLink} to="/" variant="contained">
        Volver al dashboard
      </Button>
    </Stack>
  );
}
