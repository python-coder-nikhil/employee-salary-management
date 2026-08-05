import {
  Box,
  Grid,
  Paper,
  Typography,
} from '@mui/material'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import StatCard from '../components/StatCard'
import LoadingState, { ErrorState } from '../components/LoadingState'
import { useDashboard } from '../hooks/useAnalytics'
import { formatNumber, formatSalary } from '../utils/format'

const PIE_COLORS = ['#0f766e', '#1d4ed8', '#b45309', '#be123c', '#7c3aed', '#0891b2', '#4d7c0f', '#c2410c', '#4338ca', '#0e7490']

export default function DashboardPage() {
  const { data, isLoading, isError, error } = useDashboard()

  if (isLoading) return <LoadingState label="Loading dashboard…" />
  if (isError) return <ErrorState message={error.message} />

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
        Dashboard
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Workforce and compensation snapshot across the organization.
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard label="Employees" value={formatNumber(data.total_employees)} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard label="Countries" value={formatNumber(data.countries)} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard label="Departments" value={formatNumber(data.departments)} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard label="Average salary" value={formatSalary(data.average_salary)} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard label="Highest" value={formatSalary(data.highest_salary)} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard label="Lowest" value={formatSalary(data.lowest_salary)} />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper
            elevation={0}
            sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2, height: 360 }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Salary distribution
            </Typography>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={data.salary_distribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="bucket" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0f766e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Paper
            elevation={0}
            sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2, height: 360 }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Country distribution
            </Typography>
            <ResponsiveContainer width="100%" height="85%">
              <PieChart>
                <Pie
                  data={data.country_distribution}
                  dataKey="count"
                  nameKey="country"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ country, percent }) =>
                    `${country.split(' ')[0]} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {data.country_distribution.map((_, index) => (
                    <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
