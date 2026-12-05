import axios from 'axios'

// VITE_API_URL is set in .env  (production: https://api.ukjobs-guide.learnielts.org)
// Override locally via .env.local without touching this file.
const BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api/v1`
  : '/api/v1'

const api = axios.create({
  baseURL: BASE,
  headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
  withCredentials: false, // cross-origin bearer-token auth — cookies not needed
})

// Attach Bearer token from localStorage on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Global 401 → clear token and redirect to login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  },
)

export default api
