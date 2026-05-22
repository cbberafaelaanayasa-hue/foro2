import { Card, CardContent, Stack, Typography } from '@mui/material';

export function StatCard({ label, value, icon, tone = 'primary' }) {
  return (
    <Card>
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="center">
          <Stack
            alignItems="center"
            justifyContent="center"
            sx={{
              width: 44,
              height: 44,
              borderRadius: 1,
              color: `${tone}.main`,
              bgcolor: `${tone}.main`,
              backgroundColor: 'action.hover',
            }}
          >
            {icon}
          </Stack>
          <Stack>
            <Typography color="text.secondary" variant="body2">
              {label}
            </Typography>
            <Typography variant="h5">{value}</Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
