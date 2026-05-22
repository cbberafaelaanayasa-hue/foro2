import { useContext } from 'react';

import { JewelryContext } from '../app/providers/JewelryContext.js';

export function useJewelry() {
  const context = useContext(JewelryContext);
  if (!context) {
    throw new Error('useJewelry debe usarse dentro de JewelryProvider');
  }
  return context;
}
