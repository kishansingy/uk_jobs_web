<template>
  <div class="min-h-screen bg-gradient-to-br from-nhs-blue via-blue-700 to-blue-900 flex items-center justify-center px-4">
    <div class="w-full max-w-md">

      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-2xl p-8">
        <!-- Header -->
        <div class="text-center mb-8">
          <img src="@/assets/logo.jpeg" alt="UK Jobs Guide" class="w-24 h-24 object-contain mx-auto mb-3" />
          <h1 class="text-2xl font-bold text-gray-900">UK Jobs Guide</h1>
          <p class="text-gray-500 text-sm mt-1">Find NHS &amp; healthcare jobs matched to your profession</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              v-model="form.email"
              type="email"
              required
              autocomplete="username"
              class="input"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              v-model="form.password"
              type="password"
              required
              autocomplete="current-password"
              class="input"
              placeholder="••••••••"
            />
          </div>

          <p v-if="error" class="text-red-600 text-sm bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {{ error }}
          </p>

          <button type="submit" class="btn-primary w-full py-2.5" :disabled="loading">
            {{ loading ? 'Signing in…' : 'Sign in' }}
          </button>
        </form>

        <!-- Demo accounts hint -->
        <div class="mt-6 border-t border-gray-100 pt-5">
          <p class="text-xs text-gray-400 text-center mb-3">Demo accounts (password: Student@1234)</p>
          <div class="grid grid-cols-1 gap-1.5">
            <button
              v-for="demo in demoAccounts"
              :key="demo.email"
              class="flex items-center justify-between px-3 py-2 rounded-lg bg-gray-50 hover:bg-blue-50 hover:border-blue-200 border border-gray-100 transition-colors text-left w-full"
              @click="fillDemo(demo)"
            >
              <span class="text-xs font-medium text-gray-700">{{ demo.label }}</span>
              <span class="text-xs text-gray-400 truncate ml-2">{{ demo.email }}</span>
            </button>
          </div>
        </div>
      </div>

      <p class="text-center text-blue-200 text-xs mt-6">
        Looking for the admin panel?
        <RouterLink to="/login" class="text-white underline">Admin login</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth    = useAuthStore()
const router  = useRouter()
const loading = ref(false)
const error   = ref('')
const form    = ref({ email: '', password: '' })

const demoAccounts = [
  { label: '🩺 Nurse',               email: 'student.nurse@demo.test' },
  { label: '👨‍⚕️ Doctor',              email: 'student.doctor@demo.test' },
  { label: '🦵 Physiotherapist',      email: 'student.physio@demo.test' },
  { label: '💊 Pharmacist',           email: 'student.pharmacist@demo.test' },
  { label: '🏥 Healthcare Assistant', email: 'student.hca@demo.test' },
]

function fillDemo(demo: { email: string }) {
  form.value.email    = demo.email
  form.value.password = 'Student@1234'
}

async function handleLogin() {
  loading.value = true
  error.value   = ''
  try {
    await auth.login(form.value.email, form.value.password)
    // Students are not admins — redirect to candidate job browser
    router.push({ name: 'candidate-jobs' })
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } }
    error.value = err.response?.data?.message ?? 'Invalid credentials.'
  } finally {
    loading.value = false
  }
}
</script>
