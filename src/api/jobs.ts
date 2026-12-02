import api from './client'
import type { Job, Paginated, ApiResponse } from '@/types'

export interface Profession {
  id: number
  name: string
  slug: string
  registration_body: string | null
  specialties: { id: number; name: string; slug: string }[]
}

export interface JobSearchParams {
  page?: number
  per_page?: number
  profession_id?: number
  specialty_id?: number
  keyword?: string
  location?: string
  band?: string
  contract_type?: string
  sort?: 'newest' | 'closing_soon' | 'salary_high' | 'salary_low' | 'relevance'
}

export const professionsApi = {
  list: () =>
    api.get<ApiResponse<Profession[]>>('/professions'),
}

export const jobsApi = {
  list: (params?: JobSearchParams) =>
    api.get<ApiResponse<Job[]> & { meta: { total: number; last_page: number; current_page: number; per_page: number } }>(
      '/jobs',
      { params },
    ),

  show: (id: number) =>
    api.get<ApiResponse<Job>>(`/jobs/${id}`),

  save: (id: number) =>
    api.post(`/jobs/${id}/save`),

  unsave: (id: number) =>
    api.delete(`/jobs/${id}/save`),
}
