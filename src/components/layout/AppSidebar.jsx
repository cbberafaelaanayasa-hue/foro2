import CategoryIcon from '@mui/icons-material/Category';
import DashboardIcon from '@mui/icons-material/Dashboard';
import DiamondIcon from '@mui/icons-material/Diamond';
import InventoryIcon from '@mui/icons-material/Inventory';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import ReceiptIcon from '@mui/icons-material/Receipt';
import SettingsIcon from '@mui/icons-material/Settings';
import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', to: '/', icon: <DashboardIcon /> },
  { label: 'Joyas', to: '/joyas', icon: <DiamondIcon /> },
  { label: 'Colecciones', to: '/colecciones', icon: <CategoryIcon /> },
  { label: 'Caja', to: '/caja', icon: <PointOfSaleIcon /> },
  { label: 'Ventas', to: '/ventas', icon: <ReceiptIcon /> },
  { label: 'Inventario', to: '/inventario', icon: <InventoryIcon /> },
  { label: 'Configuracion', to: '/configuracion', icon: <SettingsIcon /> },
];

export function AppSidebar({ onNavigate }) {
  return (
    <Box sx={{ width: 272, height: '100%', p: 2 }}>
      <Box sx={{ p: 2 }}>
        <Typography variant="h5">La Bolivianita</Typography>
        <Typography variant="body2" color="text.secondary">
          Amatista, citrino y alta joyeria
        </Typography>
      </Box>
      <Divider sx={{ my: 1 }} />
      <List>
        {navItems.map((item) => (
          <ListItemButton
            key={item.to}
            component={NavLink}
            to={item.to}
            onClick={onNavigate}
            sx={{
              borderRadius: 1,
              mb: 0.5,
              '&.active': { bgcolor: 'action.selected', color: 'primary.main' },
            }}
          >
            <ListItemIcon sx={{ color: 'inherit' }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}
