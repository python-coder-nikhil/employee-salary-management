import {
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import LoadingState, { ErrorState } from '../components/LoadingState'
import { useDeleteEmployee, useEmployee } from '../hooks/useEmployees'
import { formatSalary, fullName } from '../utils/format'

function Field({ label, value }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
        {label}
      </Typography>
      <Typography sx={{ fontWeight: 600, mt: 0.25 }}>{value || '—'}</Typography>
    </Box>
  )
}

export default function EmployeeDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, isLoading, isError, error } = useEmployee(id)
  const deleteMutation = useDeleteEmployee()

  if (isLoading) return <LoadingState />
  if (isError) return <ErrorState message={error.message} />

  const handleDelete = async () => {
    if (!window.confirm(`Delete ${fullName(data)}?`)) return
    await deleteMutation.mutateAsync(data.id)
    navigate('/employees')
  }

  return (
    <Box>
      <PageHeader
        title={fullName(data)}
        subtitle={`${data.designation} · ${data.department}`}
        action={
          <Stack direction="row" spacing={1}>
            <Button component={RouterLink} to={`/employees/${id}/edit`} variant="outlined">
              Edit
            </Button>
            <Button color="error" variant="contained" onClick={handleDelete}>
              Delete
            </Button>
          </Stack>
        }
      />

      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 2.5 }}>
        <Chip label={data.employee_id} size="small" color="primary" variant="outlined" />
        <Chip label={data.country} size="small" variant="outlined" />
        <Chip label={data.currency} size="small" variant="outlined" />
      </Stack>

      <Paper
        elevation={0}
        sx={{
          p: 3,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2.5,
          bgcolor: 'rgba(255,255,255,0.92)',
        }}
      >
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Field label="Email" value={data.email} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Field label="Designation" value={data.designation} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Field label="Salary" value={formatSalary(data.salary, data.currency)} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Field label="Currency" value={data.currency} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Field label="Joining date" value={data.joining_date} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Field label="Department" value={data.department} />
          </Grid>
        </Grid>
      </Paper>
    </Box>
  )
}
