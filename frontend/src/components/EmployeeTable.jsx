import {
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { Link as RouterLink } from 'react-router-dom'
import { formatSalary, fullName } from '../utils/format'
import { EmptyState } from './LoadingState'

const COLUMNS = [
  { id: 'employee_id', label: 'ID', hideOnTablet: false },
  { id: 'first_name', label: 'Name', hideOnTablet: false },
  { id: 'email', label: 'Email', hideOnTablet: true },
  { id: 'country', label: 'Country', hideOnTablet: false },
  { id: 'department', label: 'Department', hideOnTablet: true },
  { id: 'salary', label: 'Salary', hideOnTablet: false },
]

function ActionButtons({ employee, onDelete }) {
  return (
    <Stack direction="row" spacing={0.25} justifyContent="flex-end">
      <Tooltip title="View">
        <IconButton
          component={RouterLink}
          to={`/employees/${employee.id}`}
          size="small"
          aria-label={`View ${fullName(employee)}`}
        >
          <VisibilityOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Edit">
        <IconButton
          component={RouterLink}
          to={`/employees/${employee.id}/edit`}
          size="small"
          aria-label={`Edit ${fullName(employee)}`}
        >
          <EditOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Delete">
        <IconButton
          size="small"
          color="error"
          onClick={() => onDelete(employee)}
          aria-label={`Delete ${fullName(employee)}`}
        >
          <DeleteOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Stack>
  )
}

function EmployeeCards({ employees, onDelete }) {
  return (
    <Stack spacing={1.5}>
      {employees.map((employee) => (
        <Paper
          key={employee.id}
          elevation={0}
          sx={{
            p: 2,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2.5,
            bgcolor: 'rgba(255,255,255,0.95)',
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.75, flexWrap: 'wrap' }}>
                <Chip label={employee.employee_id} size="small" variant="outlined" />
                <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                  {fullName(employee)}
                </Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                {employee.designation}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ wordBreak: 'break-word', mb: 1 }}
              >
                {employee.email}
              </Typography>
              <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 1.25 }}>
                <Chip label={employee.country} size="small" />
                <Chip label={employee.department} size="small" variant="outlined" />
              </Stack>
              <Typography sx={{ fontWeight: 700, fontSize: '1.05rem' }}>
                {formatSalary(employee.salary, employee.currency)}
              </Typography>
            </Box>
          </Stack>
          <Divider sx={{ my: 1.5 }} />
          <Stack direction="row" spacing={1} justifyContent="flex-end">
            <Button
              component={RouterLink}
              to={`/employees/${employee.id}`}
              size="small"
              variant="outlined"
            >
              View
            </Button>
            <Button
              component={RouterLink}
              to={`/employees/${employee.id}/edit`}
              size="small"
              variant="outlined"
            >
              Edit
            </Button>
            <Button size="small" color="error" variant="text" onClick={() => onDelete(employee)}>
              Delete
            </Button>
          </Stack>
        </Paper>
      ))}
    </Stack>
  )
}

function DesktopTable({ employees, sortBy, sortOrder, onSort, onDelete, isTablet }) {
  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2.5,
        overflow: 'auto',
        maxWidth: '100%',
        WebkitOverflowScrolling: 'touch',
      }}
    >
      <Table size="small" stickyHeader sx={{ minWidth: isTablet ? 720 : 960 }}>
        <TableHead>
          <TableRow>
            {COLUMNS.map((col) => {
              if (isTablet && col.hideOnTablet) return null
              return (
                <TableCell
                  key={col.id}
                  sortDirection={sortBy === col.id ? sortOrder : false}
                  sx={{ whiteSpace: 'nowrap' }}
                >
                  <TableSortLabel
                    active={sortBy === col.id}
                    direction={sortBy === col.id ? sortOrder : 'asc'}
                    onClick={() => onSort(col.id)}
                  >
                    {col.label}
                  </TableSortLabel>
                </TableCell>
              )
            })}
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {employees.map((employee) => (
            <TableRow key={employee.id} hover sx={{ '&:last-child td': { borderBottom: 0 } }}>
              <TableCell>
                <Chip label={employee.employee_id} size="small" variant="outlined" />
              </TableCell>
              <TableCell sx={{ minWidth: 140 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {fullName(employee)}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  {employee.designation}
                </Typography>
              </TableCell>
              {!isTablet ? (
                <TableCell sx={{ maxWidth: 220 }}>
                  <Typography variant="body2" noWrap title={employee.email}>
                    {employee.email}
                  </Typography>
                </TableCell>
              ) : null}
              <TableCell sx={{ whiteSpace: 'nowrap' }}>{employee.country}</TableCell>
              {!isTablet ? <TableCell>{employee.department}</TableCell> : null}
              <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                {formatSalary(employee.salary, employee.currency)}
              </TableCell>
              <TableCell align="right">
                <ActionButtons employee={employee} onDelete={onDelete} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default function EmployeeTable({
  employees,
  sortBy,
  sortOrder,
  onSort,
  onDelete,
}) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'lg'))

  if (!employees?.length) {
    return (
      <Paper
        elevation={0}
        sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2.5, py: 2 }}
      >
        <EmptyState
          title="No employees found"
          description="Try adjusting search or filters, or clear filters to see everyone."
        />
      </Paper>
    )
  }

  if (isMobile) {
    return <EmployeeCards employees={employees} onDelete={onDelete} />
  }

  return (
    <DesktopTable
      employees={employees}
      sortBy={sortBy}
      sortOrder={sortOrder}
      onSort={onSort}
      onDelete={onDelete}
      isTablet={isTablet}
    />
  )
}
