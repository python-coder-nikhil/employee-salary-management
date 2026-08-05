import { useState } from 'react'
import { Alert, Box, Paper } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import EmployeeForm from '../components/EmployeeForm'
import PageHeader from '../components/PageHeader'
import { useCreateEmployee } from '../hooks/useEmployees'

export default function EmployeeCreatePage() {
  const navigate = useNavigate()
  const createMutation = useCreateEmployee()
  const [error, setError] = useState('')

  const handleSubmit = async (payload) => {
    setError('')
    try {
      const employee = await createMutation.mutateAsync(payload)
      navigate(`/employees/${employee.id}`)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Box sx={{ maxWidth: 820 }}>
      <PageHeader title="Add employee" subtitle="Create a new employee compensation record." />
      {error ? (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
          {error}
        </Alert>
      ) : null}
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
        <EmployeeForm
          onSubmit={handleSubmit}
          submitting={createMutation.isPending}
          submitLabel="Create employee"
        />
      </Paper>
    </Box>
  )
}
