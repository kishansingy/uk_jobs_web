<template>
  <div class="max-w-6xl mx-auto px-4 py-6 space-y-5">

    <!-- ── Welcome banner ───────────────────────────────────────────────────── -->
    <div class="bg-nhs-blue text-white rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-xl font-bold">Welcome back, {{ firstName }} 👋</h1>
        <p class="text-blue-100 text-sm mt-1">
          <span v-if="myProfession">
            Showing jobs for <strong class="text-white">{{ myProfession }}</strong>
            <span v-if="mySpecialty"> · {{ mySpecialty }}</span>
          </span>
          <span v-else>Browse all available NHS &amp; healthcare jobs</span>
        </p>
      </div>
      <div class="text-right flex-shrink-0">
        <div class="text-3xl font-bold leading-none">{{ meta.total ?? '—' }}</div>
        <div class="text-blue-200 text-xs mt-1">jobs found</div>
      </div>
    </div>

    <!-- ── Filters panel ────────────────────────────────────────────────────── -->
    <div class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

      <!-- Profession row -->
      <div class="px-5 pt-4 pb-3 border-b border-gray-100">
        <p class="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2.5">Profession</p>
        <div class="flex flex-wrap gap-2">
          <button
            class="cpill"
            :class="selectedProfessionId === null ? 'cpill--on' : 'cpill--off'"
            @click="selectProfession(null)"
          >All</button>
          <button
            v-for="p in professions"
            :key="p.id"
            class="cpill"
            :class="selectedProfessionId === p.id ? 'cpill--on' : 'cpill--off'"
            @click="selectProfession(p.id)"
          >{{ p.name }}</button>
        </div>
      </div>

      <!-- Specialty row — only shown when a profession with specialties is selected -->
      <div v-if="selectedProfession && selectedProfession.specialties.length" class="px-5 pt-3 pb-3 border-b border-gray-100">
        <p class="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2.5">Specialty</p>
        <div class="flex flex-wrap gap-1.5">
          <button
            class="cpill cpill--sm"
            :class="selectedSpecialtyId === null ? 'cpill--on' : 'cpill--off'"
            @click="selectSpecialty(null)"
          >All specialties</button>
          <button
            v-for="s in selectedProfession.specialties"
            :key="s.id"
            class="cpill cpill--sm"
            :class="selectedSpecialtyId === s.id ? 'cpill--on' : 'cpill--off'"
            @click="selectSpecialty(s.id)"
          >{{ s.name }}</button>
        </div>
      </div>

      <!-- Search / sort row -->
      <div class="px-5 py-3 flex flex-wrap gap-2 items-center bg-gray-50/60">
        <input
          v-model="keyword"
          class="input flex-1 min-w-52 text-sm"
          placeholder="Search title, organisation or location…"
          @keyup.enter="search(1)"
        />
        <input
          v-model="locationFilter"
          class="input w-36 text-sm"
          placeholder="City / postcode"
          @keyup.enter="search(1)"
        />
        <select v-model="sort" class="input w-40 text-sm" @change="search(1)">
          <option value="newest">Newest first</option>
          <option value="closing_soon">Closing soon</option>
          <option value="salary_high">Salary ↓</option>
          <option value="salary_low">Salary ↑</option>
        </select>
        <button class="btn-primary px-5 py-2 text-sm" @click="search(1)">Search</button>
        <button
          v-if="hasTextFilters"
          class="text-xs text-gray-400 hover:text-gray-600 underline"
          @click="clearTextFilters"
        >Clear</button>
      </div>
    </div>

    <!-- Fallback notice: shown when profession filter returned 0 (jobs not yet classified) -->
    <div
      v-if="fellBackToAll && !loading"
      class="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm"
    >
      <span class="text-base mt-0.5">⚠️</span>
      <div>
        <span class="font-semibold text-amber-800">No classified jobs found for your profession yet. </span>
        <span class="text-amber-700">Showing all available jobs while classification runs in the background. Jobs will be tagged to your profession automatically.</span>
      </div>
    </div>

    <!-- ── Job list ──────────────────────────────────────────────────────────── -->
    <div v-if="loading" class="space-y-3">
      <div v-for="n in 6" :key="n" class="bg-white rounded-xl border border-gray-100 h-24 animate-pulse" />
    </div>

    <div v-else-if="jobs.length" class="space-y-3">
      <div
        v-for="job in jobs"
        :key="job.id"
        class="bg-white rounded-xl border border-gray-200 hover:border-nhs-blue hover:shadow-md transition-all p-4 sm:p-5 cursor-pointer group"
        @click="openModal(job)"
      >
        <div class="flex flex-col sm:flex-row sm:items-start gap-3">

          <!-- Left: main info -->
          <div class="flex-1 min-w-0">
            <!-- Badge row -->
            <div class="flex items-center gap-2 flex-wrap mb-1.5">
              <span :class="statusBadge(job.status)" class="text-xs font-semibold px-2 py-0.5 rounded-full">
                {{ statusLabel(job.status) }}
              </span>
              <span v-if="job.band" class="text-xs bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-full">
                {{ job.band }}
              </span>
              <span v-if="job.contract_type" class="text-xs text-gray-400 font-medium">
                {{ job.contract_type }}
              </span>
            </div>

            <!-- Title -->
            <h3 class="font-semibold text-gray-900 text-[15px] group-hover:text-nhs-blue line-clamp-1 leading-snug">
              {{ job.title }}
            </h3>

            <!-- Org · Location -->
            <p class="text-sm text-gray-500 mt-0.5 line-clamp-1">
              {{ job.organisation }}
              <span class="text-gray-300 mx-1">·</span>
              {{ job.location }}
            </p>

            <!-- Meta chips -->
            <div class="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-xs text-gray-500">
              <span v-if="job.specialty">📌 {{ job.specialty.name }}</span>
              <span v-else-if="job.profession">🏷 {{ job.profession.name }}</span>
              <span v-if="job.salary_text">💷 {{ job.salary_text }}</span>
              <span v-else-if="job.salary_min || job.salary_max">
                💷 £{{ formatSalary(job.salary_min) }}–£{{ formatSalary(job.salary_max) }}
              </span>
            </div>
          </div>

          <!-- Right: closing date + actions -->
          <div class="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start flex-shrink-0 gap-2 sm:gap-2.5 pt-1 sm:pt-0">
            <div v-if="job.closing_date" class="text-xs text-gray-400 text-right whitespace-nowrap">
              Closes <span class="font-medium text-gray-600">{{ formatDate(job.closing_date) }}</span>
            </div>
            <div class="flex items-center gap-2">
              <!-- View details -->
              <span class="text-xs font-medium text-gray-500 group-hover:text-nhs-blue group-hover:underline whitespace-nowrap">
                Details →
              </span>
              <!-- Apply (stops card click, goes direct) -->
              <a
                v-if="job.source_url"
                :href="job.source_url"
                target="_blank"
                rel="noopener"
                class="text-xs font-semibold bg-nhs-blue text-white px-3 py-1.5 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
                @click.stop
              >
                Apply ↗
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div v-else class="bg-white rounded-xl border border-dashed border-gray-300 py-16 text-center">
      <div class="text-5xl mb-3">🔍</div>
      <p class="text-gray-600 font-medium">No jobs found for the selected filters.</p>
      <p class="text-gray-400 text-sm mt-1">Try a different profession category or clear the search.</p>
      <button class="mt-5 btn-primary px-5 py-2 text-sm" @click="resetAll">Show all jobs</button>
    </div>

    <!-- Pagination -->
    <div v-if="meta.last_page > 1" class="flex items-center justify-center gap-2 pt-1">
      <button
        class="px-3 py-1.5 rounded-lg border text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
        :disabled="page <= 1"
        @click="search(page - 1)"
      >← Prev</button>
      <span class="text-sm text-gray-500">Page {{ page }} of {{ meta.last_page }}</span>
      <button
        class="px-3 py-1.5 rounded-lg border text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
        :disabled="page >= meta.last_page"
        @click="search(page + 1)"
      >Next →</button>
    </div>

  </div>

  <!-- ── Job Detail Modal ──────────────────────────────────────────────────── -->
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="activeJob"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="closeModal" />

        <!-- Panel -->
        <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col z-10">

          <!-- Header -->
          <div class="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-gray-100 flex-shrink-0">
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span :class="statusBadge(activeJob.status)" class="text-xs font-semibold px-2 py-0.5 rounded-full">
                  {{ statusLabel(activeJob.status) }}
                </span>
                <span v-if="activeJob.band" class="text-xs bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-full">
                  {{ activeJob.band }}
                </span>
                <span v-if="activeJob.contract_type" class="text-xs text-gray-400">{{ activeJob.contract_type }}</span>
                <span v-if="activeJob.employment_type" class="text-xs text-gray-400">· {{ activeJob.employment_type }}</span>
              </div>
              <h2 class="text-lg font-bold text-gray-900 leading-snug">{{ activeJob.title }}</h2>
              <p class="text-sm text-gray-500 mt-0.5">
                {{ activeJob.organisation }}
                <span class="text-gray-300 mx-1">·</span>
                {{ activeJob.location }}<span v-if="activeJob.postcode">, {{ activeJob.postcode }}</span>
              </p>
            </div>
            <button
              class="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors text-sm"
              aria-label="Close"
              @click="closeModal"
            >✕</button>
          </div>

          <!-- Scrollable body -->
          <div class="overflow-y-auto px-6 py-5 space-y-5 flex-1">

            <!-- Loading shimmer while detail is being fetched from NHS Jobs -->
            <div v-if="detailLoading" class="space-y-3 animate-pulse">
              <div class="grid grid-cols-3 gap-3">
                <div v-for="n in 3" :key="n" class="bg-gray-100 rounded-xl h-14" />
              </div>
              <div class="bg-gray-100 rounded h-4 w-1/3" />
              <div class="space-y-2">
                <div class="bg-gray-100 rounded h-3 w-full" />
                <div class="bg-gray-100 rounded h-3 w-5/6" />
                <div class="bg-gray-100 rounded h-3 w-4/6" />
                <div class="bg-gray-100 rounded h-3 w-full" />
                <div class="bg-gray-100 rounded h-3 w-3/4" />
              </div>
            </div>

            <!-- Key facts grid -->
            <div v-show="!detailLoading" class="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div v-if="activeJob.salary_text || activeJob.salary_min" class="fact-card">
                <span class="fact-label">Salary</span>
                <span class="fact-value">{{ activeJob.salary_text ?? `£${formatSalary(activeJob.salary_min)} – £${formatSalary(activeJob.salary_max)}` }}</span>
              </div>
              <div v-if="activeJob.closing_date" class="fact-card">
                <span class="fact-label">Closing date</span>
                <span class="fact-value">{{ formatDate(activeJob.closing_date) }}</span>
              </div>
              <div v-if="activeJob.published_date" class="fact-card">
                <span class="fact-label">Published</span>
                <span class="fact-value">{{ formatDate(activeJob.published_date) }}</span>
              </div>
              <div v-if="activeJob.profession" class="fact-card">
                <span class="fact-label">Profession</span>
                <span class="fact-value">{{ activeJob.profession.name }}</span>
              </div>
              <div v-if="activeJob.specialty" class="fact-card">
                <span class="fact-label">Specialty</span>
                <span class="fact-value">{{ activeJob.specialty.name }}</span>
              </div>
              <div v-if="activeJob.experience_required" class="fact-card">
                <span class="fact-label">Experience</span>
                <span class="fact-value">{{ activeJob.experience_required }}</span>
              </div>
            </div>

            <!-- Description — only show when it's genuinely richer than the title -->
            <div v-if="activeJob.description && activeJob.description.length > (activeJob.title?.length ?? 0) + 20 && !detailLoading">
              <h3 class="section-heading">About this role</h3>
              <div class="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{{ activeJob.description }}</div>
            </div>

            <!-- Full details prompt — shown when description is unavailable (JS-rendered source) -->
            <div v-else-if="!detailLoading && activeJob.source_url" class="bg-blue-50 border border-blue-200 rounded-xl px-5 py-4 flex items-start gap-3">
              <span class="text-2xl flex-shrink-0">📋</span>
              <div>
                <p class="text-sm font-semibold text-blue-900 mb-1">Full job description on NHS Jobs</p>
                <p class="text-sm text-blue-700 mb-3">The complete role details, responsibilities and person specification are available on the official NHS Jobs listing.</p>
                <a
                  :href="activeJob.source_url"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-nhs-blue hover:bg-blue-800 px-4 py-2 rounded-lg transition-colors"
                >
                  View full job description on NHS Jobs ↗
                </a>
              </div>
            </div>

            <!-- Requirements -->
            <div v-if="activeJob.requirements && !detailLoading">
              <h3 class="section-heading">Requirements</h3>
              <p class="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{{ activeJob.requirements }}</p>
            </div>

            <!-- Qualifications -->
            <div v-if="activeJob.qualifications && !detailLoading">
              <h3 class="section-heading">Qualifications</h3>
              <p class="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{{ activeJob.qualifications }}</p>
            </div>

            <!-- Sponsorship -->
            <div v-if="activeJob.sponsorship_information && !detailLoading" class="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
              <h3 class="text-xs font-bold text-amber-800 uppercase tracking-wide mb-1">Sponsorship information</h3>
              <p class="text-sm text-amber-900 leading-relaxed">{{ activeJob.sponsorship_information }}</p>
            </div>

            <!-- Disclaimer -->
            <div v-if="activeJob.disclaimer && !detailLoading" class="bg-gray-50 rounded-xl px-4 py-3">
              <p class="text-xs text-gray-400 leading-relaxed">{{ activeJob.disclaimer }}</p>
            </div>

          </div>

          <!-- Footer actions -->
          <div class="flex items-center justify-between gap-3 px-6 py-4 border-t border-gray-100 flex-shrink-0 bg-white rounded-b-2xl">
            <button
              class="text-sm text-gray-500 hover:text-gray-700 border border-gray-300 hover:border-gray-400 px-4 py-2 rounded-lg transition-colors"
              @click="closeModal"
            >Close</button>
            <div class="flex items-center gap-2" v-if="activeJob.source_url">
              <a
                :href="activeJob.source_url"
                target="_blank"
                rel="noopener"
                class="text-sm font-medium text-nhs-blue hover:underline border border-nhs-blue px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors"
              >
                View details ↗
              </a>
              <a
                :href="activeJob.source_url"
                target="_blank"
                rel="noopener"
                class="btn-primary px-6 py-2 text-sm font-semibold flex items-center gap-2"
              >
                Apply on NHS Jobs ↗
              </a>
            </div>
            <span v-else class="text-sm text-gray-400 italic">No application link available</span>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { jobsApi, professionsApi } from '@/api/jobs'
import type { Profession } from '@/api/jobs'
import type { Job } from '@/types'

const auth = useAuthStore()

// ── State ─────────────────────────────────────────────────────────────────────
const jobs         = ref<Job[]>([])
const professions  = ref<Profession[]>([])
const loading      = ref(false)
const page         = ref(1)
const meta         = ref({ total: 0, last_page: 1, current_page: 1, per_page: 20 })
const activeJob    = ref<Job | null>(null)
const detailLoading = ref(false)
const fellBackToAll = ref(false)

// Filters
const selectedProfessionId = ref<number | null>(null)
const selectedSpecialtyId  = ref<number | null>(null)
const keyword              = ref('')
const locationFilter       = ref('')
const sort = ref<'newest' | 'closing_soon' | 'salary_high' | 'salary_low'>('newest')

// ── Computed ──────────────────────────────────────────────────────────────────
const selectedProfession = computed(() =>
  professions.value.find(p => p.id === selectedProfessionId.value) ?? null
)
const myProfession = computed(() => auth.user?.candidate_profile?.profession?.name ?? null)
const mySpecialty  = computed(() => auth.user?.candidate_profile?.specialty?.name  ?? null)
const firstName    = computed(() => auth.user?.name?.split(' ')[0] ?? 'there')

const hasTextFilters = computed(() =>
  keyword.value.trim() !== '' || locationFilter.value.trim() !== ''
)

// ── Modal ─────────────────────────────────────────────────────────────────────
async function openModal(job: Job) {
  activeJob.value = job                      // show card data instantly
  detailLoading.value = true
  document.body.style.overflow = 'hidden'
  try {
    const res = await jobsApi.show(job.id)
    if (activeJob.value?.id === job.id) {    // guard against quick open/close
      activeJob.value = res.data.data ?? job
    }
  } catch { /* keep card-level data */ }
  finally { detailLoading.value = false }
}

function closeModal() {
  activeJob.value = null
  document.body.style.overflow = ''
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeModal()
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => { window.removeEventListener('keydown', onKeydown); document.body.style.overflow = '' })

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}
function formatSalary(n?: number) {
  if (!n) return '—'
  return n >= 1000 ? `${(n / 1000).toFixed(0)}k` : String(n)
}
function statusBadge(s: string) {
  return ({
    active:       'bg-green-100 text-green-700',
    updated:      'bg-blue-100 text-blue-700',
    closing_soon: 'bg-amber-100 text-amber-700',
    expired:      'bg-gray-100 text-gray-500',
    removed:      'bg-red-100 text-red-500',
  } as Record<string, string>)[s] ?? 'bg-gray-100 text-gray-500'
}
function statusLabel(s: string) {
  return ({ active: 'Active', updated: 'Updated', closing_soon: 'Closing soon', expired: 'Expired', removed: 'Removed' } as Record<string, string>)[s] ?? s
}

// ── Filter actions ────────────────────────────────────────────────────────────
function selectProfession(id: number | null) {
  selectedProfessionId.value = id
  selectedSpecialtyId.value  = null
  fellBackToAll.value        = false
  search(1)
}

function selectSpecialty(id: number | null) {
  selectedSpecialtyId.value = id
  search(1)
}

function clearTextFilters() {
  keyword.value       = ''
  locationFilter.value = ''
  search(1)
}

function resetAll() {
  selectedProfessionId.value = null
  selectedSpecialtyId.value  = null
  fellBackToAll.value        = false
  keyword.value              = ''
  locationFilter.value       = ''
  sort.value                 = 'newest'
  search(1)
}

// ── Data ──────────────────────────────────────────────────────────────────────
async function loadProfessions() {
  try {
    const res = await professionsApi.list()
    professions.value = res.data.data ?? []
  } catch { /* non-critical */ }
}

async function search(p = 1) {
  loading.value = true
  page.value    = p
  try {
    const res = await jobsApi.list({
      page:          p,
      per_page:      20,
      profession_id: selectedProfessionId.value ?? undefined,
      // Only pass specialty_id when the user has explicitly picked one via the pills —
      // NOT pre-selected from their profile, because most jobs are classified at
      // profession level only and pre-selecting a specialty returns 0 results.
      specialty_id:  selectedSpecialtyId.value  ?? undefined,
      keyword:       keyword.value.trim()       || undefined,
      location:      locationFilter.value.trim() || undefined,
      sort:          sort.value,
    })
    jobs.value = res.data.data ?? []
    meta.value = res.data.meta ?? { total: 0, last_page: 1, current_page: p, per_page: 20 }

    // If a profession filter returned 0 results (jobs not yet classified by the AI),
    // automatically widen to all jobs so the user always sees something.
    if (jobs.value.length === 0 && selectedProfessionId.value !== null && !keyword.value && !locationFilter.value) {
      fellBackToAll.value = true
      const fallback = await jobsApi.list({ page: 1, per_page: 20, sort: sort.value })
      jobs.value = fallback.data.data ?? []
      meta.value = fallback.data.meta ?? { total: 0, last_page: 1, current_page: 1, per_page: 20 }
    }
  } catch {
    jobs.value = []
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await loadProfessions()

  // Pre-select the user's profession so they immediately see relevant jobs.
  // Do NOT pre-select specialty — most jobs only have profession_id, so
  // applying a specialty filter would show 0 results on first load.
  const profileProfId = auth.user?.candidate_profile?.profession_id
  if (profileProfId) {
    selectedProfessionId.value = profileProfId
    // selectedSpecialtyId intentionally left null
  }

  search(1)
})
</script>

<style scoped>
/* Profession / specialty pills */
.cpill {
  @apply inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border transition-colors cursor-pointer select-none;
}
.cpill--sm {
  @apply text-xs px-2.5 py-1;
}
.cpill--on  { @apply bg-nhs-blue text-white border-nhs-blue; }
.cpill--off { @apply bg-white text-gray-700 border-gray-200 hover:border-nhs-blue hover:text-nhs-blue; }

/* Modal fact cards */
.fact-card  { @apply bg-gray-50 rounded-xl px-3 py-2.5 flex flex-col gap-0.5; }
.fact-label { @apply text-xs text-gray-400 font-semibold uppercase tracking-wide; }
.fact-value { @apply text-sm font-semibold text-gray-800 leading-snug; }

.section-heading { @apply text-xs font-bold text-gray-500 uppercase tracking-widest mb-2; }

/* Modal transition */
.modal-enter-active, .modal-leave-active { transition: opacity 0.15s ease; }
.modal-enter-from,  .modal-leave-to      { opacity: 0; }
</style>
