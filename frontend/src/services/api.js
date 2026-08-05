import axios from 'axios'

const rawBase = import.meta.env.VITE_API_URL || '/api'
const baseURL = String(rawBase).replace(/\/$/, '')

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 60000,
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'Something went wrong'
    if (error.code === 'ECONNABORTED') {
      message = 'Request timed out. The API may be waking up — try again in a moment.'
    } else if (error.message === 'Network Error') {
      message =
        'Network error. Check that the API is running and CORS allows this site.'
    } else if (error.response?.data?.detail) {
      message =
        typeof error.response.data.detail === 'string'
          ? error.response.data.detail
          : JSON.stringify(error.response.data.detail)
    } else if (error.message) {
      message = error.message
    }
    return Promise.reject(new Error(message))
  },
)

export default api
