import DiamondIcon from '@mui/icons-material/Diamond';
import { Box, Button, Typography } from '@mui/material';

export function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <Box sx={{ py: 8, textAlign: 'center', color: 'text.secondary' }}>
      <DiamondIcon color="secondary" sx={{ fontSize: 44, mb: 1 }} />
      <Typography variant="h6" color="text.primary">
        {title}
      </Typography>
      <Typography sx={{ mt: 1, mb: 2 }}>{message}</Typography>
      {actionLabel ? (
        <Button variant="outlined" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </Box>
  );
}
