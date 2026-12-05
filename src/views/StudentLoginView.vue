<template>
  <div class="min-h-screen bg-gradient-to-br from-nhs-blue via-blue-700 to-blue-900 flex items-center justify-center px-4 py-10">
    <div class="w-full max-w-md">

      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-2xl overflow-hidden">

        <!-- Logo + title -->
        <div class="text-center pt-8 pb-6 px-8">
          <img src="@/assets/logo.jpeg" alt="UK Jobs Guide" class="w-20 h-20 object-contain mx-auto mb-3" />
          <h1 class="text-2xl font-bold text-gray-900">UK Jobs Guide</h1>
          <p class="text-gray-500 text-sm mt-1">NHS &amp; Healthcare Career Platform</p>
        </div>

        <!-- Tab switcher -->
        <div class="flex border-b border-gray-200 mx-6">
          <button
            class="flex-1 py-3 text-sm font-bold transition-colors border-b-2"
            :class="tab === 'login'
              ? 'border-nhs-blue text-nhs-blue'
              : 'border-transparent text-gray-400 hover:text-gray-600'"
            @click="tab = 'login'; error = ''"
          >Sign In</button>
          <button
            class="flex-1 py-3 text-sm font-bold transition-colors border-b-2"
            :class="tab === 'register'
              ? 'border-nhs-blue text-nhs-blue'
              : 'border-transparent text-gray-400 hover:text-gray-600'"
            @click="tab = 'register'; error = ''"
          >Create Account</button>
        </div>

        <!-- ── SIGN IN ── -->
        <div v-if="tab === 'login'" class="px-8 py-7">
          <form @submit.prevent="handleLogin" class="space-y-4">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Email address</label>
              <input
                v-model="loginForm.email"
                type="email"
                required
                autocomplete="username"
                class="input"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <input
                v-model="loginForm.password"
                type="password"
                required
                autocomplete="current-password"
                class="input"
                placeholder="••••••••"
              />
            </div>

            <p v-if="error" class="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {{ error }}
            </p>

            <button type="submit" class="btn-primary w-full py-3 mt-1" :disabled="loading">
              <span v-if="loading" class="flex items-center justify-center gap-2">
                <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Signing in…
              </span>
              <span v-else>Sign In</span>
            </button>
          </form>

          <p class="text-center text-sm text-gray-500 mt-5">
            Don't have an account?
            <button class="text-nhs-blue font-bold hover:underline" @click="tab = 'register'; error = ''">
              Register free →
            </button>
          </p>
        </div>

        <!-- ── CREATE ACCOUNT ── -->
        <div v-else class="px-8 py-7">
          <form @submit.prevent="handleRegister" class="space-y-4">

            <!-- Full name -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Full name <span class="text-red-500">*</span></label>
              <input
                v-model="regForm.name"
                type="text"
                required
                autocomplete="name"
                class="input"
                placeholder="Dr Jane Smith"
              />
            </div>

            <!-- Email -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Email address <span class="text-red-500">*</span></label>
              <input
                v-model="regForm.email"
                type="email"
                required
                autocomplete="email"
                class="input"
                placeholder="you@example.com"
              />
            </div>

            <!-- UK Location Preference (since we serve UK jobs only) -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Preferred job location in UK</label>
              <select v-model="regForm.job_location_preference" class="input">
                <option value="">Any location in UK</option>
                <option v-for="loc in ukLocations" :key="loc" :value="loc">{{ loc }}</option>
              </select>
            </div>

            <!-- Phone -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Phone number <span class="text-gray-400 font-normal">(optional)</span></label>
              <input
                v-model="regForm.phone"
                type="tel"
                autocomplete="tel"
                class="input"
                placeholder="+44 7700 900000"
              />
            </div>

            <!-- Password -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Password <span class="text-red-500">*</span></label>
              <input
                v-model="regForm.password"
                type="password"
                required
                autocomplete="new-password"
                class="input"
                placeholder="Min. 8 characters"
              />
            </div>

            <!-- Confirm password -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Confirm password <span class="text-red-500">*</span></label>
              <input
                v-model="regForm.password_confirmation"
                type="password"
                required
                autocomplete="new-password"
                class="input"
                placeholder="Repeat password"
              />
              <p v-if="regForm.password && regForm.password_confirmation && regForm.password !== regForm.password_confirmation"
                class="text-xs text-red-500 mt-1">Passwords do not match</p>
            </div>

            <!-- Terms -->
            <div class="flex items-start gap-2 pt-1">
              <input v-model="agreeTerms" type="checkbox" id="terms" class="mt-0.5 w-4 h-4 accent-nhs-blue" required />
              <label for="terms" class="text-xs text-gray-500 leading-relaxed">
                I agree to the <a href="#" class="text-nhs-blue underline">Terms of Service</a> and
                <a href="#" class="text-nhs-blue underline">Privacy Policy</a>. I understand this platform helps match me to NHS healthcare roles.
              </label>
            </div>

            <p v-if="error" class="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {{ error }}
            </p>
            <p v-if="success" class="text-green-700 text-sm bg-green-50 border border-green-200 rounded-lg px-3 py-2">
              {{ success }}
            </p>

            <button
              type="submit"
              class="btn-primary w-full py-3 mt-1"
              :disabled="loading || !agreeTerms || (regForm.password !== regForm.password_confirmation)"
            >
              <span v-if="loading" class="flex items-center justify-center gap-2">
                <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Creating account…
              </span>
              <span v-else>Create Free Account</span>
            </button>
          </form>

          <p class="text-center text-sm text-gray-500 mt-5">
            Already have an account?
            <button class="text-nhs-blue font-bold hover:underline" @click="tab = 'login'; error = ''">
              Sign in →
            </button>
          </p>
        </div>

      </div>

      <!-- Footer link -->
      <p class="text-center text-blue-200 text-xs mt-6">
        <RouterLink to="/" class="hover:text-white transition-colors">← Back to home</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { authApi } from '@/api/auth'

const auth    = useAuthStore()
const router  = useRouter()
const loading = ref(false)
const error   = ref('')
const success = ref('')
const tab     = ref<'login' | 'register'>('login')
const agreeTerms = ref(false)

const loginForm = ref({ email: '', password: '' })

const regForm = ref({
  name:                    '',
  email:                   '',
  password:                '',
  password_confirmation:   '',
  phone:                   '',
  job_location_preference: '',
})

const ukLocations = [
  'London', 'Birmingham', 'Manchester', 'Leeds', 'Sheffield',
  'Liverpool', 'Bristol', 'Newcastle', 'Nottingham', 'Leicester',
  'Edinburgh', 'Glasgow', 'Cardiff', 'Belfast',
  'Oxford', 'Cambridge', 'Brighton', 'Southampton', 'Reading',
  'Any location in UK',
]

// ── Sign In ───────────────────────────────────────────────────────────────────
async function handleLogin() {
  loading.value = true
  error.value   = ''
  try {
    await auth.login(loginForm.value.email, loginForm.value.password)
    router.push({ name: 'candidate-jobs' })
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } }
    error.value = err.response?.data?.message ?? 'Invalid email or password.'
  } finally {
    loading.value = false
  }
}

// ── Register ──────────────────────────────────────────────────────────────────
async function handleRegister() {
  if (regForm.value.password !== regForm.value.password_confirmation) return
  loading.value = true
  error.value   = ''
  success.value = ''
  try {
    const res = await authApi.register({
      name:                    regForm.value.name,
      email:                   regForm.value.email,
      password:                regForm.value.password,
      password_confirmation:   regForm.value.password_confirmation,
      phone:                   regForm.value.phone                   || undefined,
      job_location_preference: regForm.value.job_location_preference || undefined,
    })
    // Store token and user then redirect to jobs
    auth.setSession(res.data.data.token, res.data.data.user)
    router.push({ name: 'candidate-jobs' })
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string; errors?: Record<string, string[]> } } }
    const errors = err.response?.data?.errors
    if (errors) {
      // Show first validation error
      error.value = Object.values(errors)[0]?.[0] ?? 'Registration failed. Please check your details.'
    } else {
      error.value = err.response?.data?.message ?? 'Registration failed. Please try again.'
    }
  } finally {
    loading.value = false
  }
}
</script>
