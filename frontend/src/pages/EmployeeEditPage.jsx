import { useState } from 'react'
import { Alert, Box, Paper, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import EmployeeForm from '../components/EmployeeForm'
import LoadingState, { ErrorState } from '../components/LoadingState'
import { useEmployee, useUpdateEmployee } from '../hooks/useEmployees'

export default function EmployeeEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, isLoading, isError, error } = useEmployee(id)
  const updateMutation = useUpdateEmployee()
  const [submitError, setSubmitError] = useState('')

  if (isLoading) return <LoadingState />
  if (isError) return <ErrorState message={error.message} />

  const handleSubmit = async (payload) => {
    setSubmitError('')
    try {
      await updateMutation.mutateAsync({ id: Number(id), payload })
      navigate(`/employees/${id}`)
    } catch (err) {
      setSubmitError(err.message)
    }
  }

  return (
    <Box sx={{ maxWidth: 800 }}>
      <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
        Edit employee
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Update details for {data.first_name} {data.last_name}.
      </Typography>
      {submitError ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {submitError}
        </Alert>
      ) : null}
      <Paper
        elevation={0}
        sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}
      >
        <EmployeeForm
          initialValues={data}
          onSubmit={handleSubmit}
          submitting={updateMutation.isPending}
          submitLabel="Save changes"
        />
      </Paper>
    </Box>
  )
}
