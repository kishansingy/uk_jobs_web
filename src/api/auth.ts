import api from './client'
import type { User } from '@/types'

export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ success: boolean; data: { token: string; user: User } }>('/auth/login', { email, password }),

  register: (data: {
    name: string
    email: string
    password: string
    password_confirmation: string
    phone?: string
    country?: string
    job_location_preference?: string
  }) =>
    api.post<{ success: boolean; data: { token: string; user: User } }>('/auth/register', data),

  me: () =>
    api.get<{ success: boolean; data: User }>('/auth/me'),

  logout: () =>
    api.post('/auth/logout'),
}
