import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';
import { ToggleButton, ToggleButtonGroup, Tooltip } from '@mui/material';

import { useJewelry } from '../../hooks/useJewelry.js';
import { THEME_MODES } from '../../types/jewelry.js';

export function ThemeModeToggle() {
  const {
    state: { settings },
    dispatch,
  } = useJewelry();

  return (
    <ToggleButtonGroup
      exclusive
      size="small"
      value={settings.themeMode}
      onChange={(_, value) => value && dispatch({ type: 'updateThemeMode', payload: value })}
    >
      <ToggleButton value={THEME_MODES.LIGHT}>
        <Tooltip title="Modo claro">
          <LightModeIcon fontSize="small" />
        </Tooltip>
      </ToggleButton>
      <ToggleButton value={THEME_MODES.DARK}>
        <Tooltip title="Modo oscuro">
          <DarkModeIcon fontSize="small" />
        </Tooltip>
      </ToggleButton>
      <ToggleButton value={THEME_MODES.SYSTEM}>
        <Tooltip title="Usar sistema">
          <SettingsBrightnessIcon fontSize="small" />
        </Tooltip>
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
