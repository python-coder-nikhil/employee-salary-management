import {
  Button,
  FormControl,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useEmployeeFilters } from '../hooks/useAnalytics'

const EMPTY = {
  search: '',
  country: '',
  department: '',
  min_salary: '',
  max_salary: '',
  page: 1,
}

export default function EmployeeFilters({ filters, onChange }) {
  const { data } = useEmployeeFilters()

  const set = (key) => (event) => {
    onChange({ ...filters, [key]: event.target.value, page: 1 })
  }

  const hasActive =
    Boolean(filters.search) ||
    Boolean(filters.country) ||
    Boolean(filters.department) ||
    filters.min_salary !== '' ||
    filters.max_salary !== ''

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 1.5, sm: 2 },
        mb: 2.5,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2.5,
        bgcolor: 'rgba(255,255,255,0.9)',
      }}
    >
      <Grid container spacing={1.5} alignItems="center">
        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            size="small"
            label="Search"
            placeholder="Name, email, or ID"
            value={filters.search || ''}
            onChange={set('search')}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Country</InputLabel>
            <Select label="Country" value={filters.country || ''} onChange={set('country')}>
              <MenuItem value="">All countries</MenuItem>
              {(data?.countries || []).map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Department</InputLabel>
            <Select
              label="Department"
              value={filters.department || ''}
              onChange={set('department')}
            >
              <MenuItem value="">All departments</MenuItem>
              {(data?.departments || []).map((d) => (
                <MenuItem key={d} value={d}>
                  {d}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2 }}>
          <TextField
            fullWidth
            size="small"
            label="Min salary"
            type="number"
            value={filters.min_salary || ''}
            onChange={set('min_salary')}
            inputProps={{ min: 0 }}
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2 }}>
          <TextField
            fullWidth
            size="small"
            label="Max salary"
            type="number"
            value={filters.max_salary || ''}
            onChange={set('max_salary')}
            inputProps={{ min: 0 }}
          />
        </Grid>
        {hasActive ? (
          <Grid size={{ xs: 12, sm: 4, md: 12, lg: 12 }}>
            <Button
              variant="text"
              color="secondary"
              onClick={() => onChange({ ...filters, ...EMPTY })}
              sx={{ px: { xs: 0, sm: 1 } }}
            >
              Clear filters
            </Button>
          </Grid>
        ) : null}
      </Grid>
    </Paper>
  )
}
