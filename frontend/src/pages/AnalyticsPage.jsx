import {
  Alert,
  Box,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import PageHeader from '../components/PageHeader'
import LoadingState, { ErrorState } from '../components/LoadingState'
import { useAnalytics } from '../hooks/useAnalytics'
import { formatSalary, fullName } from '../utils/format'

function Panel({ title, subtitle, children, height }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5 },
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2.5,
        height: height || { xs: 300, sm: 360 },
        bgcolor: 'rgba(255,255,255,0.92)',
        overflow: 'hidden',
      }}
    >
      <Typography variant="h6" sx={{ mb: 0.25 }}>
        {title}
      </Typography>
      {subtitle ? (
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
          {subtitle}
        </Typography>
      ) : (
        <Box sx={{ mb: 1.5 }} />
      )}
      {children}
    </Paper>
  )
}

export default function AnalyticsPage() {
  const { data, isLoading, isError, error } = useAnalytics()

  if (isLoading) return <LoadingState label="Loading insights…" />
  if (isError) return <ErrorState message={error.message} />

  return (
    <Box>
      <PageHeader
        title="Salary Insights"
        subtitle="Compare compensation by country and department, and review top earners."
      />

      <Alert severity="info" sx={{ mb: 2.5, borderRadius: 2 }}>
        Cross-country averages mix local currencies and are best used for directional comparison within
        this demo dataset.
      </Alert>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Panel title="Average salary by country" subtitle="Sorted by average (local currency)">
            <ResponsiveContainer width="100%" height="78%">
              <BarChart data={data.avg_salary_by_country} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis
                  type="category"
                  dataKey="country"
                  width={110}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                />
                <Tooltip formatter={(value) => formatSalary(value)} />
                <Bar dataKey="average_salary" fill="#0369a1" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Panel>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Panel title="Average salary by department">
            <ResponsiveContainer width="100%" height="78%">
              <BarChart data={data.avg_salary_by_department}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="department"
                  tick={{ fontSize: 10, fill: '#64748b' }}
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                  height={70}
                />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip formatter={(value) => formatSalary(value)} />
                <Bar dataKey="average_salary" fill="#0d9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Panel>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Panel title="Salary distribution" subtitle="Employee counts across bands">
            <ResponsiveContainer width="100%" height="78%">
              <LineChart data={data.salary_distribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="bucket" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#b45309" strokeWidth={2.5} dot />
              </LineChart>
            </ResponsiveContainer>
          </Panel>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Panel title="Department spend highlights">
            <Box
              sx={{
                p: 2,
                mb: 2,
                borderRadius: 2,
                bgcolor: 'rgba(13, 148, 136, 0.08)',
                border: '1px solid',
                borderColor: 'rgba(13, 148, 136, 0.2)',
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Highest total spend
              </Typography>
              <Typography sx={{ fontWeight: 700, mt: 0.5, fontSize: '1.1rem' }}>
                {data.highest_paid_department?.department}
              </Typography>
              <Typography color="text.secondary">
                {formatSalary(data.highest_paid_department?.total_salary)} ·{' '}
                {data.highest_paid_department?.employee_count} employees
              </Typography>
            </Box>
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: 'rgba(51, 65, 85, 0.06)',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Lowest total spend
              </Typography>
              <Typography sx={{ fontWeight: 700, mt: 0.5, fontSize: '1.1rem' }}>
                {data.lowest_paid_department?.department}
              </Typography>
              <Typography color="text.secondary">
                {formatSalary(data.lowest_paid_department?.total_salary)} ·{' '}
                {data.lowest_paid_department?.employee_count} employees
              </Typography>
            </Box>
          </Panel>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2.5,
              bgcolor: 'rgba(255,255,255,0.92)',
            }}
          >
            <Typography variant="h6" sx={{ mb: 1.5 }}>
              Top 10 highest salaries
            </Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Country</TableCell>
                  <TableCell align="right">Salary</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.top_10_highest.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell sx={{ fontWeight: 600 }}>{fullName(e)}</TableCell>
                    <TableCell>{e.department}</TableCell>
                    <TableCell>{e.country}</TableCell>
                    <TableCell align="right">{formatSalary(e.salary, e.currency)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2.5,
              bgcolor: 'rgba(255,255,255,0.92)',
            }}
          >
            <Typography variant="h6" sx={{ mb: 1.5 }}>
              Top 10 lowest salaries
            </Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Country</TableCell>
                  <TableCell align="right">Salary</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.top_10_lowest.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell sx={{ fontWeight: 600 }}>{fullName(e)}</TableCell>
                    <TableCell>{e.department}</TableCell>
                    <TableCell>{e.country}</TableCell>
                    <TableCell align="right">{formatSalary(e.salary, e.currency)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
