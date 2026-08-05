import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
} from '@mui/material'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { Link as RouterLink } from 'react-router-dom'
import { formatSalary, fullName } from '../utils/format'
import { EmptyState } from './LoadingState'

const COLUMNS = [
  { id: 'employee_id', label: 'ID' },
  { id: 'first_name', label: 'Name' },
  { id: 'email', label: 'Email' },
  { id: 'country', label: 'Country' },
  { id: 'department', label: 'Department' },
  { id: 'salary', label: 'Salary' },
]

export default function EmployeeTable({
  employees,
  sortBy,
  sortOrder,
  onSort,
  onDelete,
}) {
  if (!employees?.length) {
    return (
      <EmptyState
        title="No employees found"
        description="Try adjusting search or filters."
      />
    )
  }

  return (
    <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'divider' }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            {COLUMNS.map((col) => (
              <TableCell key={col.id} sortDirection={sortBy === col.id ? sortOrder : false}>
                <TableSortLabel
                  active={sortBy === col.id}
                  direction={sortBy === col.id ? sortOrder : 'asc'}
                  onClick={() => onSort(col.id)}
                >
                  {col.label}
                </TableSortLabel>
              </TableCell>
            ))}
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {employees.map((employee) => (
            <TableRow key={employee.id} hover>
              <TableCell>{employee.employee_id}</TableCell>
              <TableCell>{fullName(employee)}</TableCell>
              <TableCell>{employee.email}</TableCell>
              <TableCell>{employee.country}</TableCell>
              <TableCell>{employee.department}</TableCell>
              <TableCell>{formatSalary(employee.salary, employee.currency)}</TableCell>
              <TableCell align="right">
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
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
