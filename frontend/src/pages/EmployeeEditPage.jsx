import { useState } from 'react'
import { Alert, Box, Paper } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import EmployeeForm from '../components/EmployeeForm'
import PageHeader from '../components/PageHeader'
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
    <Box sx={{ maxWidth: 820 }}>
      <PageHeader
        title="Edit employee"
        subtitle={`Update details for ${data.first_name} ${data.last_name}.`}
      />
      {submitError ? (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
          {submitError}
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
          initialValues={data}
          onSubmit={handleSubmit}
          submitting={updateMutation.isPending}
          submitLabel="Save changes"
        />
      </Paper>
    </Box>
  )
}
