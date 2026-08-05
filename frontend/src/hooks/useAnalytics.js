import { useQuery } from '@tanstack/react-query'
import { fetchDashboard, fetchAnalytics, fetchEmployeeFilters } from '../services/employees'

export function useDashboard() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboard,
  })
}

export function useAnalytics() {
  return useQuery({
    queryKey: ['analytics'],
    queryFn: fetchAnalytics,
  })
}

export function useEmployeeFilters() {
  return useQuery({
    queryKey: ['employee-filters'],
    queryFn: fetchEmployeeFilters,
    staleTime: 5 * 60 * 1000,
  })
}
