<template>
  <div class="space-y-4">

    <!-- Filters -->
    <div class="card !p-4 flex flex-wrap gap-3 items-center">
      <input v-model="search" class="input w-56" placeholder="Search name, email or phone…" @input="loadUsers(1)" />
      <select v-model="roleFilter" class="input w-40" @change="loadUsers(1)">
        <option value="">All roles</option>
        <option value="super-admin">Super Admin</option>
        <option value="admin">Admin</option>
        <option value="free-user">Candidate</option>
      </select>
      <select v-model="activeFilter" class="input w-36" @change="loadUsers(1)">
        <option value="">All status</option>
        <option value="1">Active</option>
        <option value="0">Inactive</option>
      </select>
      <span class="text-xs text-gray-400 ml-auto">{{ total }} total users</span>
    </div>

    <!-- Table -->
    <div class="card !p-0 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="table-auto w-full min-w-[900px]">
          <thead>
            <tr>
              <th class="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</th>
              <th class="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Email</th>
              <th class="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Phone</th>
              <th class="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Profession</th>
              <th class="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Job Location</th>
              <th class="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Country</th>
              <th class="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
              <th class="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Registered</th>
              <th class="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody v-if="loading">
            <tr><td colspan="9" class="text-center py-10 text-gray-400">Loading…</td></tr>
          </tbody>
          <tbody v-else-if="rows.length === 0">
            <tr><td colspan="9" class="text-center py-10 text-gray-400">No users found.</td></tr>
          </tbody>
          <tbody v-else>
            <tr
              v-for="row in rows"
              :key="row.id"
              class="border-t border-gray-50 hover:bg-gray-50 transition-colors"
            >
              <!-- Name + avatar -->
              <td class="px-4 py-3">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-full bg-nhs-blue flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {{ initials(row.name) }}
                  </div>
                  <span class="font-semibold text-sm text-gray-900">{{ row.name }}</span>
                </div>
              </td>
              <!-- Email -->
              <td class="px-4 py-3 text-sm text-gray-600">{{ row.email }}</td>
              <!-- Phone -->
              <td class="px-4 py-3 text-sm text-gray-600">{{ row.phone ?? '—' }}</td>
              <!-- Profession -->
              <td class="px-4 py-3">
                <span v-if="row.candidate_profile?.profession" class="text-xs font-semibold text-nhs-blue bg-blue-50 px-2 py-0.5 rounded-full">
                  {{ row.candidate_profile.profession.name }}
                </span>
                <span v-else class="text-xs text-gray-400">—</span>
              </td>
              <!-- Job location preference -->
              <td class="px-4 py-3 text-sm text-gray-600">
                {{ row.candidate_profile?.job_location_preference ?? '—' }}
              </td>
              <!-- Country of origin -->
              <td class="px-4 py-3 text-sm text-gray-600">{{ row.country ?? '—' }}</td>
              <!-- Status -->
              <td class="px-4 py-3">
                <span :class="row.active ? 'badge-green' : 'badge-red'">
                  {{ row.active ? 'Active' : 'Inactive' }}
                </span>
              </td>
              <!-- Registered -->
              <td class="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                {{ formatDateTime(row.created_at) }}
              </td>
              <!-- Actions -->
              <td class="px-4 py-3 text-right">
                <button class="text-xs text-nhs-blue hover:underline mr-3 font-medium" @click="selectedUser = row">
                  View
                </button>
                <button class="text-xs text-gray-400 hover:text-gray-600 hover:underline" @click="toggleActive(row)">
                  {{ row.active ? 'Deactivate' : 'Activate' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="px-4 border-t border-gray-100">
        <AppPagination :current="page" :total="lastPage" @change="loadUsers" />
      </div>
    </div>

    <!-- Detail drawer -->
    <UserDetailDrawer
      :user="selectedUser"
      @close="selectedUser = null"
      @toggle-active="toggleActive"
      @assign-role="assignRole"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { usersApi } from '@/api/admin'
import { useToastStore } from '@/stores/toast'
import { useDebounce } from '@/composables/useDebounce'
import AppPagination from '@/components/AppPagination.vue'
import UserDetailDrawer from '@/components/UserDetailDrawer.vue'
import type { User } from '@/types'

const toast       = useToastStore()
const rows        = ref<User[]>([])
const loading     = ref(false)
const page        = ref(1)
const lastPage    = ref(1)
const total       = ref(0)
const search      = ref('')
const roleFilter  = ref('')
const activeFilter = ref('')
const selectedUser = ref<User | null>(null)

const debouncedSearch = useDebounce(search, 350)
watch(debouncedSearch, () => loadUsers(1))

function initials(name: string) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
}

function formatDateTime(d: string) {
  return new Date(d).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

async function loadUsers(p = 1) {
  loading.value = true
  page.value    = p
  try {
    const res  = await usersApi.list({
      page:   p,
      search: search.value       || undefined,
      role:   roleFilter.value   || undefined,
      active: activeFilter.value !== '' ? activeFilter.value : undefined,
    })

    // Backend returns: { success, data: User[], meta: { total, last_page, ... } }
    // after the UserController update. Handle both old and new shape.
    const payload = res.data

    if (Array.isArray(payload.data)) {
      // New flat shape: data = User[]
      rows.value     = payload.data
      lastPage.value = (payload as any).meta?.last_page ?? 1
      total.value    = (payload as any).meta?.total      ?? payload.data.length
    } else if (payload.data && Array.isArray((payload.data as any).data)) {
      // Old Paginated shape: data = { data: User[], last_page, total }
      const paged    = (payload.data as any)
      rows.value     = paged.data     ?? []
      lastPage.value = paged.last_page ?? 1
      total.value    = paged.total     ?? 0
    } else {
      rows.value = []
    }
  } catch (e) {
    console.error('loadUsers error', e)
    toast.error('Failed to load users')
  } finally {
    loading.value = false
  }
}

async function toggleActive(u: User) {
  try {
    await usersApi.toggleActive(u.id)
    u.active = !u.active
    toast.success(`User ${u.active ? 'activated' : 'deactivated'}`)
  } catch { toast.error('Failed to update user') }
}

async function assignRole(u: User, role: string) {
  try {
    await usersApi.assignRole(u.id, role)
    toast.success(`Role updated to ${role}`)
    await loadUsers(page.value)
    selectedUser.value = null
  } catch { toast.error('Failed to assign role') }
}

onMounted(() => loadUsers())
</script>
