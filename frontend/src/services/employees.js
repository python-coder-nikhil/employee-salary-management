import api from './api'

export async function fetchEmployees(params) {
  const { data } = await api.get('/employees', { params })
  return data
}

export async function fetchEmployee(id) {
  const { data } = await api.get(`/employees/${id}`)
  return data
}

export async function createEmployee(payload) {
  const { data } = await api.post('/employees', payload)
  return data
}

export async function updateEmployee(id, payload) {
  const { data } = await api.put(`/employees/${id}`, payload)
  return data
}

export async function deleteEmployee(id) {
  await api.delete(`/employees/${id}`)
}

export async function fetchEmployeeFilters() {
  const { data } = await api.get('/employees/meta/filters')
  return data
}

export async function fetchDashboard() {
  const { data } = await api.get('/dashboard')
  return data
}

export async function fetchAnalytics() {
  const { data } = await api.get('/analytics')
  return data
}

export async function askQuestion(question) {
  const { data } = await api.post('/ask', { question })
  return data
}
