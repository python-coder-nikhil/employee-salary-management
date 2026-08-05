import { useState } from 'react'
import { Alert, Box, Paper, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import EmployeeForm from '../components/EmployeeForm'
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
    <Box sx={{ maxWidth: 800 }}>
      <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
        Add employee
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Create a new employee record.
      </Typography>
      {error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : null}
      <Paper
        elevation={0}
        sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}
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
