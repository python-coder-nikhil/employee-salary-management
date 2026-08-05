import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from '@mui/material'
import { useEmployeeFilters } from '../hooks/useAnalytics'

export default function EmployeeFilters({ filters, onChange }) {
  const { data } = useEmployeeFilters()

  const set = (key) => (event) => {
    onChange({ ...filters, [key]: event.target.value, page: 1 })
  }

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={1.5}
      useFlexGap
      sx={{ mb: 2.5, flexWrap: 'wrap' }}
    >
      <TextField
        size="small"
        label="Search"
        placeholder="Name, email, ID…"
        value={filters.search || ''}
        onChange={set('search')}
        sx={{ minWidth: { md: 220 }, flex: 1 }}
      />
      <FormControl size="small" sx={{ minWidth: 160 }}>
        <InputLabel>Country</InputLabel>
        <Select
          label="Country"
          value={filters.country || ''}
          onChange={set('country')}
        >
          <MenuItem value="">All</MenuItem>
          {(data?.countries || []).map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl size="small" sx={{ minWidth: 160 }}>
        <InputLabel>Department</InputLabel>
        <Select
          label="Department"
          value={filters.department || ''}
          onChange={set('department')}
        >
          <MenuItem value="">All</MenuItem>
          {(data?.departments || []).map((d) => (
            <MenuItem key={d} value={d}>
              {d}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <TextField
        size="small"
        label="Min salary"
        type="number"
        value={filters.min_salary || ''}
        onChange={set('min_salary')}
        sx={{ width: 130 }}
      />
      <TextField
        size="small"
        label="Max salary"
        type="number"
        value={filters.max_salary || ''}
        onChange={set('max_salary')}
        sx={{ width: 130 }}
      />
      <Box />
    </Stack>
  )
}
