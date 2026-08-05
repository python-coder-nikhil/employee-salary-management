import {
  Alert,
  Box,
  Grid,
  Paper,
  Typography,
} from '@mui/material'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined'
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import NorthIcon from '@mui/icons-material/North'
import SouthIcon from '@mui/icons-material/South'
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
import PageHeader from '../components/PageHeader'
import LoadingState, { ErrorState } from '../components/LoadingState'
import { useDashboard } from '../hooks/useAnalytics'
import { formatNumber, formatSalary } from '../utils/format'

const PIE_COLORS = [
  '#0d9488',
  '#0369a1',
  '#b45309',
  '#be123c',
  '#4f46e5',
  '#0891b2',
  '#4d7c0f',
  '#c2410c',
  '#334155',
  '#0e7490',
]

function ChartCard({ title, subtitle, children, height }) {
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
      }}
    >
      <Typography variant="h6" sx={{ mb: 0.25 }}>
        {title}
      </Typography>
      {subtitle ? (
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
          {subtitle}
        </Typography>
      ) : (
        <Box sx={{ mb: 2 }} />
      )}
      {children}
    </Paper>
  )
}

export default function DashboardPage() {
  const { data, isLoading, isError, error } = useDashboard()

  if (isLoading) return <LoadingState label="Loading dashboard…" />
  if (isError) return <ErrorState message={error.message} />

  return (
    <Box>
      <PageHeader
        title="Dashboard"
        subtitle="Workforce and compensation snapshot across the organization."
      />

      <Alert severity="info" sx={{ mb: 2.5, borderRadius: 2 }}>
        Salary figures are stored in each employee&apos;s local currency. Aggregates are not FX-normalized.
      </Alert>

      <Grid container spacing={2} sx={{ mb: 2.5 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            label="Employees"
            value={formatNumber(data.total_employees)}
            icon={<GroupsOutlinedIcon />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            label="Countries"
            value={formatNumber(data.countries)}
            icon={<PublicOutlinedIcon />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            label="Departments"
            value={formatNumber(data.departments)}
            icon={<AccountTreeOutlinedIcon />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            label="Average salary"
            value={formatSalary(data.average_salary)}
            icon={<TrendingUpIcon />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            label="Highest"
            value={formatSalary(data.highest_salary)}
            icon={<NorthIcon />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            label="Lowest"
            value={formatSalary(data.lowest_salary)}
            icon={<SouthIcon />}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 7 }}>
          <ChartCard
            title="Salary distribution"
            subtitle="Headcount by local-currency salary band"
          >
            <ResponsiveContainer width="100%" height="78%">
              <BarChart data={data.salary_distribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="bucket" tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0d9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <ChartCard title="Country distribution" subtitle="Share of workforce by country">
            <ResponsiveContainer width="100%" height="78%">
              <PieChart>
                <Pie
                  data={data.country_distribution}
                  dataKey="count"
                  nameKey="country"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={95}
                  paddingAngle={2}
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
          </ChartCard>
        </Grid>
      </Grid>
    </Box>
  )
}
