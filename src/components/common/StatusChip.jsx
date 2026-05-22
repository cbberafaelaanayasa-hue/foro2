import { Chip } from '@mui/material';

export function StatusChip({ label, color = 'default' }) {
  return <Chip size="small" label={label} color={color} variant="outlined" />;
}
