import {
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
import LoadingState, { ErrorState } from '../components/LoadingState'
import { useAnalytics } from '../hooks/useAnalytics'
import { formatSalary, fullName } from '../utils/format'

function Panel({ title, children, height = 340 }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        height,
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        {title}
      </Typography>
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
      <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
        Salary Insights
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Compare compensation by country and department, and review top earners.
      </Typography>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Panel title="Average salary by country">
            <ResponsiveContainer width="100%" height="82%">
              <BarChart data={data.avg_salary_by_country} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="country" width={110} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(value) => formatSalary(value)} />
                <Bar dataKey="average_salary" fill="#1d4ed8" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Panel>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Panel title="Average salary by department">
            <ResponsiveContainer width="100%" height="82%">
              <BarChart data={data.avg_salary_by_department}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="department" tick={{ fontSize: 10 }} interval={0} angle={-25} textAnchor="end" height={70} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(value) => formatSalary(value)} />
                <Bar dataKey="average_salary" fill="#0f766e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Panel>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Panel title="Salary distribution">
            <ResponsiveContainer width="100%" height="82%">
              <LineChart data={data.salary_distribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="bucket" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#b45309" strokeWidth={2} dot />
              </LineChart>
            </ResponsiveContainer>
          </Panel>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Panel title="Department spend highlights" height={340}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Highest total spend
              </Typography>
              <Typography sx={{ fontWeight: 600 }}>
                {data.highest_paid_department?.department} —{' '}
                {formatSalary(data.highest_paid_department?.total_salary)}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Lowest total spend
              </Typography>
              <Typography sx={{ fontWeight: 600 }}>
                {data.lowest_paid_department?.department} —{' '}
                {formatSalary(data.lowest_paid_department?.total_salary)}
              </Typography>
            </Box>
          </Panel>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={0} sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Top 10 highest salaries
            </Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell align="right">Salary</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.top_10_highest.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell>{fullName(e)}</TableCell>
                    <TableCell>{e.department}</TableCell>
                    <TableCell align="right">{formatSalary(e.salary, e.currency)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={0} sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Top 10 lowest salaries
            </Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell align="right">Salary</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.top_10_lowest.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell>{fullName(e)}</TableCell>
                    <TableCell>{e.department}</TableCell>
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
