import { useMemo, useState } from 'react'
import {
  Alert,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import EmployeeFilters from '../components/EmployeeFilters'
import EmployeeTable from '../components/EmployeeTable'
import PageHeader from '../components/PageHeader'
import LoadingState, { ErrorState } from '../components/LoadingState'
import useDebouncedValue from '../hooks/useDebouncedValue'
import { useDeleteEmployee, useEmployees } from '../hooks/useEmployees'
import { fullName } from '../utils/format'

const SORT_OPTIONS = [
  { value: 'id', label: 'ID' },
  { value: 'first_name', label: 'Name' },
  { value: 'salary', label: 'Salary' },
  { value: 'country', label: 'Country' },
  { value: 'department', label: 'Department' },
  { value: 'joining_date', label: 'Joining date' },
]

export default function EmployeesPage() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const [filters, setFilters] = useState({
    page: 1,
    page_size: 20,
    search: '',
    country: '',
    department: '',
    min_salary: '',
    max_salary: '',
    sort_by: 'id',
    sort_order: 'asc',
  })
  const [pendingDelete, setPendingDelete] = useState(null)
  const [flash, setFlash] = useState('')

  const debouncedSearch = useDebouncedValue(filters.search, 350)

  const queryParams = useMemo(() => {
    const params = {
      page: filters.page,
      page_size: filters.page_size,
      sort_by: filters.sort_by,
      sort_order: filters.sort_order,
    }
    const search = debouncedSearch.trim()
    if (search) params.search = search
    if (filters.country) params.country = filters.country
    if (filters.department) params.department = filters.department
    if (filters.min_salary !== '' && filters.min_salary != null && !Number.isNaN(Number(filters.min_salary))) {
      params.min_salary = Number(filters.min_salary)
    }
    if (filters.max_salary !== '' && filters.max_salary != null && !Number.isNaN(Number(filters.max_salary))) {
      params.max_salary = Number(filters.max_salary)
    }
    return params
  }, [filters, debouncedSearch])

  const { data, isLoading, isError, error, isFetching } = useEmployees(queryParams)
  const deleteMutation = useDeleteEmployee()

  const handleSort = (column) => {
    setFilters((prev) => {
      if (prev.sort_by === column) {
        return {
          ...prev,
          sort_order: prev.sort_order === 'asc' ? 'desc' : 'asc',
          page: 1,
        }
      }
      return { ...prev, sort_by: column, sort_order: 'asc', page: 1 }
    })
  }

  const confirmDelete = async () => {
    if (!pendingDelete) return
    try {
      await deleteMutation.mutateAsync(pendingDelete.id)
      setFlash(`${fullName(pendingDelete)} was deleted.`)
      setPendingDelete(null)
    } catch (err) {
      setFlash(err.message)
      setPendingDelete(null)
    }
  }

  return (
    <Box sx={{ width: '100%', maxWidth: '100%', overflowX: 'hidden' }}>
      <PageHeader
        title="Employees"
        subtitle="Search, filter, sort, and manage employee compensation records."
        action={
          isFetching && !isLoading ? (
            <Stack direction="row" spacing={1} alignItems="center">
              <CircularProgress size={16} />
              <Typography variant="caption" color="text.secondary">
                Updating…
              </Typography>
            </Stack>
          ) : null
        }
      />

      {flash ? (
        <Alert severity="info" sx={{ mb: 2, borderRadius: 2 }} onClose={() => setFlash('')}>
          {flash}
        </Alert>
      ) : null}

      <EmployeeFilters filters={filters} onChange={setFilters} />

      {isMobile ? (
        <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
          <FormControl size="small" fullWidth>
            <InputLabel>Sort by</InputLabel>
            <Select
              label="Sort by"
              value={filters.sort_by}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, sort_by: e.target.value, page: 1 }))
              }
            >
              {SORT_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Order</InputLabel>
            <Select
              label="Order"
              value={filters.sort_order}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, sort_order: e.target.value, page: 1 }))
              }
            >
              <MenuItem value="asc">Asc</MenuItem>
              <MenuItem value="desc">Desc</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      ) : null}

      {isLoading ? <LoadingState label="Loading employees…" /> : null}
      {isError ? <ErrorState message={error.message} /> : null}

      {!isLoading && !isError ? (
        <>
          <EmployeeTable
            employees={data?.items}
            sortBy={filters.sort_by}
            sortOrder={filters.sort_order}
            onSort={handleSort}
            onDelete={setPendingDelete}
          />
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            alignItems="center"
            justifyContent="space-between"
            sx={{ mt: 2.5, gap: 1.5 }}
          >
            <Typography variant="body2" color="text.secondary" textAlign={{ xs: 'center', sm: 'left' }}>
              Page {data?.page ?? 1} of {data?.total_pages || 1} ·{' '}
              {(data?.total ?? 0).toLocaleString()} employees
            </Typography>
            <Pagination
              count={data?.total_pages || 1}
              page={filters.page}
              onChange={(_e, page) => setFilters((prev) => ({ ...prev, page }))}
              color="primary"
              shape="rounded"
              size={isMobile ? 'small' : 'medium'}
              siblingCount={isMobile ? 0 : 1}
              boundaryCount={1}
            />
          </Stack>
        </>
      ) : null}

      <Dialog
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Delete employee?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will permanently remove {pendingDelete ? fullName(pendingDelete) : 'this employee'}.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setPendingDelete(null)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={confirmDelete} disabled={deleteMutation.isPending}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
