import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/auth'
import type { User } from '@/types'

export const useAuthStore = defineStore('auth', () => {
  const user  = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))

  const isLoggedIn = computed(() => !!token.value && !!user.value)
  const isAdmin    = computed(() => user.value?.roles?.some(r => ['admin', 'super-admin'].includes(r)) ?? false)

  async function login(email: string, password: string) {
    const res = await authApi.login(email, password)
    token.value = res.data.data.token
    user.value  = res.data.data.user
    localStorage.setItem('token', token.value)
  }

  function setSession(newToken: string, newUser: User) {
    token.value = newToken
    user.value  = newUser
    localStorage.setItem('token', newToken)
  }

  async function fetchMe() {
    try {
      const res = await authApi.me()
      user.value = res.data.data
    } catch {
      logout()
    }
  }

  function logout() {
    authApi.logout().catch(() => {})
    token.value = null
    user.value  = null
    localStorage.removeItem('token')
  }

  return { user, token, isLoggedIn, isAdmin, login, setSession, fetchMe, logout }
})
