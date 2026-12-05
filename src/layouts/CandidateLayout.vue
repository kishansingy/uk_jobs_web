<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <!-- Top nav -->
    <header class="bg-nhs-blue shadow-md sticky top-0 z-30">
      <div class="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <img src="@/assets/logo.jpeg" alt="UK Jobs Guide" class="w-9 h-9 object-contain rounded-lg bg-white p-0.5" />
          <span class="text-white font-bold text-sm leading-tight">UK Jobs Guide</span>
        </div>

        <!-- Profession badge -->
        <div v-if="professionName" class="hidden sm:flex items-center gap-2">
          <span class="bg-white/15 text-white text-xs font-medium px-3 py-1 rounded-full">
            {{ professionName }}
            <span v-if="specialtyName" class="opacity-75"> · {{ specialtyName }}</span>
          </span>
        </div>

        <!-- User menu -->
        <div class="flex items-center gap-3">
          <span class="text-blue-100 text-sm hidden sm:block">{{ auth.user?.name }}</span>
          <button
            class="text-blue-200 hover:text-white text-xs border border-blue-400 hover:border-white px-2 py-1 rounded transition-colors"
            @click="handleLogout"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>

    <!-- Page content -->
    <main class="flex-1">
      <RouterView />
    </main>

    <!-- Footer -->
    <footer class="border-t border-gray-200 bg-white py-4 mt-8">
      <p class="text-center text-xs text-gray-400">
        UK Medical Jobs · Demo candidate portal
      </p>
    </footer>

    <AppToast />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AppToast from '@/components/AppToast.vue'

const auth   = useAuthStore()
const router = useRouter()

const professionName = computed(() => auth.user?.candidate_profile?.profession?.name ?? null)
const specialtyName  = computed(() => auth.user?.candidate_profile?.specialty?.name  ?? null)

async function handleLogout() {
  auth.logout()
  router.push({ name: 'student-login' })
}
</script>
