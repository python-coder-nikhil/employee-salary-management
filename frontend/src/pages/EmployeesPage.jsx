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
  Pagination,
  Stack,
  Typography,
} from '@mui/material'
import EmployeeFilters from '../components/EmployeeFilters'
import EmployeeTable from '../components/EmployeeTable'
import LoadingState, { ErrorState } from '../components/LoadingState'
import { useDeleteEmployee, useEmployees } from '../hooks/useEmployees'
import { fullName } from '../utils/format'

export default function EmployeesPage() {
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

  const queryParams = useMemo(() => {
    const params = {
      page: filters.page,
      page_size: filters.page_size,
      sort_by: filters.sort_by,
      sort_order: filters.sort_order,
    }
    if (filters.search) params.search = filters.search
    if (filters.country) params.country = filters.country
    if (filters.department) params.department = filters.department
    if (filters.min_salary !== '' && filters.min_salary != null) {
      params.min_salary = Number(filters.min_salary)
    }
    if (filters.max_salary !== '' && filters.max_salary != null) {
      params.max_salary = Number(filters.max_salary)
    }
    return params
  }, [filters])

  const { data, isLoading, isError, error, isFetching } = useEmployees(queryParams)
  const deleteMutation = useDeleteEmployee()

  const handleSort = (column) => {
    setFilters((prev) => {
      if (prev.sort_by === column) {
        return {
          ...prev,
          sort_order: prev.sort_order === 'asc' ? 'desc' : 'asc',
        }
      }
      return { ...prev, sort_by: column, sort_order: 'asc' }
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
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ sm: 'center' }}
        sx={{ mb: 2, gap: 1 }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Employees
          </Typography>
          <Typography color="text.secondary">
            Search, filter, and manage employee records.
          </Typography>
        </Box>
        {isFetching && !isLoading ? (
          <Typography variant="caption" color="text.secondary">
            Updating…
          </Typography>
        ) : null}
      </Stack>

      {flash ? (
        <Alert severity="info" sx={{ mb: 2 }} onClose={() => setFlash('')}>
          {flash}
        </Alert>
      ) : null}

      <EmployeeFilters filters={filters} onChange={setFilters} />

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
          <Stack alignItems="center" sx={{ mt: 3 }}>
            <Pagination
              count={data?.total_pages || 1}
              page={filters.page}
              onChange={(_e, page) => setFilters((prev) => ({ ...prev, page }))}
              color="primary"
            />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
              {data?.total ?? 0} employees
            </Typography>
          </Stack>
        </>
      ) : null}

      <Dialog open={Boolean(pendingDelete)} onClose={() => setPendingDelete(null)}>
        <DialogTitle>Delete employee?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will permanently remove {pendingDelete ? fullName(pendingDelete) : 'this employee'}.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPendingDelete(null)}>Cancel</Button>
          <Button color="error" onClick={confirmDelete} disabled={deleteMutation.isPending}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
