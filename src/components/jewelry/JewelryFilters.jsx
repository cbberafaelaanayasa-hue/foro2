import { FormControl, InputLabel, MenuItem, Select, Stack } from '@mui/material';

import { SearchField } from '../common/SearchField.jsx';

export function JewelryFilters({
  search,
  onSearch,
  collectionId,
  onCollectionChange,
  collections,
}) {
  return (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 2 }}>
      <SearchField
        value={search}
        onChange={onSearch}
        placeholder="Buscar por nombre, SKU o piedra"
      />
      <FormControl size="small" sx={{ minWidth: 220 }}>
        <InputLabel>Coleccion</InputLabel>
        <Select
          label="Coleccion"
          value={collectionId}
          onChange={(event) => onCollectionChange(event.target.value)}
        >
          <MenuItem value="">Todas</MenuItem>
          {collections.map((collection) => (
            <MenuItem key={collection.id} value={collection.id}>
              {collection.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
}
