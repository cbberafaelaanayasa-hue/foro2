import MenuIcon from '@mui/icons-material/Menu';
import { AppBar, IconButton, Stack, Toolbar, Typography } from '@mui/material';

import { ThemeModeToggle } from './ThemeModeToggle.jsx';

export function AppTopBar({ onMenuClick }) {
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: 'divider', backdropFilter: 'blur(20px)' }}
    >
      <Toolbar>
        <IconButton sx={{ display: { md: 'none' }, mr: 1 }} onClick={onMenuClick}>
          <MenuIcon />
        </IconButton>
        <Stack sx={{ flexGrow: 1 }}>
          <Typography variant="h6">La Bolivianita</Typography>
          <Typography variant="caption" color="text.secondary">
            Luxury Jewelry Management
          </Typography>
        </Stack>
        <ThemeModeToggle />
      </Toolbar>
    </AppBar>
  );
}
