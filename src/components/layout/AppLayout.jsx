import { Alert, Box, Drawer, Snackbar } from '@mui/material';
import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import { useJewelry } from '../../hooks/useJewelry.js';
import { AppSidebar } from './AppSidebar.jsx';
import { AppTopBar } from './AppTopBar.jsx';

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { state, dispatch } = useJewelry();

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box
        component="aside"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: 272,
          flexShrink: 0,
          borderRight: 1,
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <AppSidebar />
      </Box>
      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <AppSidebar onNavigate={() => setMobileOpen(false)} />
      </Drawer>
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <AppTopBar onMenuClick={() => setMobileOpen(true)} />
        <Box component="main" sx={{ p: { xs: 2, md: 4 }, maxWidth: 1440, mx: 'auto' }}>
          <Outlet />
        </Box>
      </Box>
      <Snackbar
        open={Boolean(state.error)}
        autoHideDuration={3500}
        onClose={() => dispatch({ type: 'clearError' })}
      >
        <Alert severity="warning" variant="filled" onClose={() => dispatch({ type: 'clearError' })}>
          {state.error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
