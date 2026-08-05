import { useEffect, useState } from 'react'
import {
  Button,
  Grid,
  Stack,
  TextField,
} from '@mui/material'
import { useEmployeeFilters } from '../hooks/useAnalytics'

const emptyForm = {
  first_name: '',
  last_name: '',
  email: '',
  country: '',
  department: '',
  designation: '',
  salary: '',
  currency: 'USD',
  joining_date: '',
}

export default function EmployeeForm({ initialValues, onSubmit, submitting, submitLabel }) {
  const { data: filters } = useEmployeeFilters()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialValues) {
      setForm({
        ...emptyForm,
        ...initialValues,
        salary: initialValues.salary ?? '',
        joining_date: initialValues.joining_date
          ? String(initialValues.joining_date).slice(0, 10)
          : '',
      })
    }
  }, [initialValues])

  const setField = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }))
  }

  const validate = () => {
    const next = {}
    ;['first_name', 'last_name', 'email', 'country', 'department', 'designation', 'joining_date'].forEach(
      (key) => {
        if (!String(form[key] || '').trim()) next[key] = 'Required'
      },
    )
    if (!form.salary || Number(form.salary) <= 0) next.salary = 'Enter a valid salary'
    if (!form.currency || form.currency.length !== 3) next.currency = 'Use a 3-letter code'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return
    onSubmit({
      ...form,
      salary: Number(form.salary),
      currency: form.currency.toUpperCase(),
      email: form.email.trim().toLowerCase(),
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            label="First name"
            value={form.first_name}
            onChange={setField('first_name')}
            error={Boolean(errors.first_name)}
            helperText={errors.first_name}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            label="Last name"
            value={form.last_name}
            onChange={setField('last_name')}
            error={Boolean(errors.last_name)}
            helperText={errors.last_name}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={form.email}
            onChange={setField('email')}
            error={Boolean(errors.email)}
            helperText={errors.email}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            label="Country"
            value={form.country}
            onChange={setField('country')}
            error={Boolean(errors.country)}
            helperText={errors.country || (filters?.countries?.length ? 'e.g. India, United States' : undefined)}
            inputProps={{ list: 'country-options' }}
          />
          <datalist id="country-options">
            {(filters?.countries || []).map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            label="Department"
            value={form.department}
            onChange={setField('department')}
            error={Boolean(errors.department)}
            helperText={errors.department}
            inputProps={{ list: 'department-options' }}
          />
          <datalist id="department-options">
            {(filters?.departments || []).map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            label="Designation"
            value={form.designation}
            onChange={setField('designation')}
            error={Boolean(errors.designation)}
            helperText={errors.designation}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="Salary"
            type="number"
            value={form.salary}
            onChange={setField('salary')}
            error={Boolean(errors.salary)}
            helperText={errors.salary}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="Currency"
            value={form.currency}
            onChange={setField('currency')}
            error={Boolean(errors.currency)}
            helperText={errors.currency || 'ISO code, e.g. USD'}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="Joining date"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={form.joining_date}
            onChange={setField('joining_date')}
            error={Boolean(errors.joining_date)}
            helperText={errors.joining_date}
          />
        </Grid>
      </Grid>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
        <Button
          type="submit"
          variant="contained"
          disabled={submitting}
          fullWidth
          sx={{ width: { sm: 'auto' }, alignSelf: { sm: 'flex-end' }, ml: { sm: 'auto' } }}
        >
          {submitting ? 'Saving…' : submitLabel}
        </Button>
      </Stack>
    </form>
  )
}
