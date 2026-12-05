<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="user" class="fixed inset-0 z-40 flex justify-end">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/30" @click="$emit('close')" />

        <!-- Panel -->
        <div class="relative w-full max-w-md bg-white h-full overflow-y-auto shadow-2xl flex flex-col">
          <!-- Header -->
          <div class="bg-nhs-blue px-6 py-5 flex items-center gap-4 flex-shrink-0">
            <div class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-lg">
              {{ initials }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-white font-bold text-lg truncate">{{ user.name }}</p>
              <p class="text-blue-200 text-sm truncate">{{ user.email }}</p>
            </div>
            <button class="text-white/70 hover:text-white text-2xl" @click="$emit('close')">✕</button>
          </div>

          <div class="p-6 space-y-6 flex-1">
            <!-- Basic info grid -->
            <div>
              <p class="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-3">Account Details</p>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <p class="text-xs text-gray-400 mb-1">Status</p>
                  <span :class="user.active ? 'badge-green' : 'badge-red'">{{ user.active ? 'Active' : 'Inactive' }}</span>
                </div>
                <div>
                  <p class="text-xs text-gray-400 mb-1">Role</p>
                  <span :class="user.roles?.some(r => ['admin','super-admin'].includes(r)) ? 'badge-blue' : 'badge-gray'">
                    {{ user.roles?.[0] ?? 'candidate' }}
                  </span>
                </div>
                <div>
                  <p class="text-xs text-gray-400 mb-1">Phone</p>
                  <p class="text-sm font-medium text-gray-800">{{ user.phone ?? '—' }}</p>
                </div>
                <div>
                  <p class="text-xs text-gray-400 mb-1">Country of Origin</p>
                  <p class="text-sm font-medium text-gray-800">{{ user.country ?? '—' }}</p>
                </div>
                <div>
                  <p class="text-xs text-gray-400 mb-1">Registered</p>
                  <p class="text-sm font-medium text-gray-800">{{ formatDateTime(user.created_at) }}</p>
                </div>
                <div>
                  <p class="text-xs text-gray-400 mb-1">Email Verified</p>
                  <span :class="user.email_verified ? 'badge-green' : 'badge-amber'">
                    {{ user.email_verified ? 'Verified' : 'Unverified' }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Professional profile -->
            <div>
              <p class="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-3">Professional Profile</p>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <p class="text-xs text-gray-400 mb-1">Profession</p>
                  <p class="text-sm font-semibold text-nhs-blue">
                    {{ user.candidate_profile?.profession?.name ?? '—' }}
                  </p>
                </div>
                <div>
                  <p class="text-xs text-gray-400 mb-1">Specialty</p>
                  <p class="text-sm font-medium text-gray-800">
                    {{ user.candidate_profile?.specialty?.name ?? '—' }}
                  </p>
                </div>
                <div>
                  <p class="text-xs text-gray-400 mb-1">Job Location Preference</p>
                  <p class="text-sm font-medium text-gray-800">
                    {{ user.candidate_profile?.job_location_preference ?? '—' }}
                  </p>
                </div>
                <div>
                  <p class="text-xs text-gray-400 mb-1">Band Preference</p>
                  <p class="text-sm font-medium text-gray-800">
                    {{ user.candidate_profile?.nhs_band_preference ?? '—' }}
                  </p>
                </div>
                <div>
                  <p class="text-xs text-gray-400 mb-1">Experience</p>
                  <p class="text-sm font-medium text-gray-800">
                    {{ user.candidate_profile?.experience_years ?? '—' }}
                  </p>
                </div>
                <div>
                  <p class="text-xs text-gray-400 mb-1">Sponsorship Needed</p>
                  <span v-if="user.candidate_profile?.sponsorship_required != null"
                    :class="user.candidate_profile.sponsorship_required ? 'badge-amber' : 'badge-green'">
                    {{ user.candidate_profile.sponsorship_required ? 'Yes' : 'No' }}
                  </span>
                  <span v-else class="text-sm text-gray-400">—</span>
                </div>
              </div>
            </div>

            <!-- Registration metadata -->
            <div v-if="user.candidate_profile?.registration_ip">
              <p class="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-3">Registration Metadata</p>
              <div class="bg-gray-50 rounded-xl px-4 py-3">
                <p class="text-xs text-gray-400 mb-1">Registration IP</p>
                <p class="text-sm font-mono text-gray-700">{{ user.candidate_profile.registration_ip }}</p>
              </div>
            </div>

            <!-- Subscription -->
            <div v-if="loading" class="text-center py-4 text-gray-400 text-sm">Loading subscription…</div>
            <div v-else>
              <p class="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-3">Subscription</p>
              <div v-if="subscription" class="card !p-4 space-y-2">
                <div class="flex justify-between items-center">
                  <p class="font-semibold text-gray-900">{{ subscription.plan_name }}</p>
                  <span :class="subscription.status === 'active' ? 'badge-green' : 'badge-gray'">
                    {{ subscription.status }}
                  </span>
                </div>
                <p class="text-sm text-gray-500 capitalize">{{ subscription.billing_period }} · {{ subscription.provider }}</p>
                <p class="text-xs text-gray-400">Started {{ formatDateTime(subscription.starts_at) }}</p>
              </div>
              <div v-else class="card !p-4 text-center text-sm text-gray-400">Free plan — no active subscription</div>
            </div>

            <!-- Actions -->
            <div class="space-y-2">
              <p class="text-xs text-gray-500 uppercase tracking-wide font-semibold">Actions</p>
              <div class="flex gap-2 flex-wrap">
                <button class="btn-secondary text-xs !w-auto px-4" @click="$emit('toggle-active', user)">
                  {{ user.active ? 'Deactivate User' : 'Activate User' }}
                </button>
                <button
                  v-if="!user.roles?.includes('admin')"
                  class="btn-secondary text-xs !w-auto px-4"
                  @click="$emit('assign-role', user, 'admin')"
                >Make Admin</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import api from '@/api/client'
import type { User } from '@/types'

const props = defineProps<{ user: User | null }>()
defineEmits<{
  (e: 'close'): void
  (e: 'toggle-active', user: User): void
  (e: 'assign-role', user: User, role: string): void
}>()

interface SubInfo { plan_name: string; status: string; billing_period: string; provider: string; starts_at: string }

const subscription = ref<SubInfo | null>(null)
const loading      = ref(false)

const initials = computed(() =>
  props.user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() ?? '??',
)

const formatDateTime = (d: string) =>
  new Date(d).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })

watch(() => props.user, async (u) => {
  subscription.value = null
  if (!u) return
  loading.value = true
  try {
    const res        = await api.get(`/admin/users/${u.id}`)
    subscription.value = res.data.data?.active_subscription ?? null
  } catch { /* ignore */ }
  finally { loading.value = false }
})
</script>

<style scoped>
.drawer-enter-active, .drawer-leave-active { transition: all 0.3s ease; }
.drawer-enter-from .relative, .drawer-leave-to .relative { transform: translateX(100%); }
.drawer-enter-from .absolute, .drawer-leave-to .absolute { opacity: 0; }
</style>
