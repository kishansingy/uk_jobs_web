import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [

    // ── Public landing page ──────────────────────────────────────────────────
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/LandingView.vue'),
      meta: { public: true },
    },

    // ── Admin login ──────────────────────────────────────────────────────────
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { public: true },
    },

    // ── Candidate / student login ────────────────────────────────────────────
    {
      path: '/student/login',
      name: 'student-login',
      component: () => import('@/views/StudentLoginView.vue'),
      meta: { public: true },
    },

    // ── Admin panel (moved to /admin) ────────────────────────────────────────
    {
      path: '/admin',
      component: () => import('@/layouts/AdminLayout.vue'),
      meta: { requiresAdmin: true },
      children: [
        { path: '',             name: 'dashboard',     component: () => import('@/views/DashboardView.vue') },
        { path: 'users',        name: 'users',         component: () => import('@/views/UsersView.vue') },
        { path: 'jobs',         name: 'jobs',          component: () => import('@/views/JobsView.vue') },
        { path: 'sources',      name: 'sources',       component: () => import('@/views/SourcesView.vue') },
        { path: 'videos',       name: 'videos',        component: () => import('@/views/VideosView.vue') },
        { path: 'plans',        name: 'plans',         component: () => import('@/views/PlansView.vue') },
        { path: 'reports',      name: 'reports',       component: () => import('@/views/ReportsView.vue') },
        { path: 'notifications',name: 'notifications', component: () => import('@/views/NotificationsView.vue') },
        { path: 'audit',        name: 'audit',         component: () => import('@/views/AuditLogView.vue') },
      ],
    },

    // ── Candidate / student portal ───────────────────────────────────────────
    {
      path: '/candidate',
      component: () => import('@/layouts/CandidateLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: 'jobs',
          name: 'candidate-jobs',
          component: () => import('@/views/CandidateJobsView.vue'),
        },
      ],
    },

    // ── Fallback ─────────────────────────────────────────────────────────────
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  const requiresAdmin = to.matched.some(r => r.meta.requiresAdmin)
  const requiresAuth  = to.matched.some(r => r.meta.requiresAuth)
  const isPublic      = to.matched.some(r => r.meta.public)

  // Public routes pass through immediately
  if (isPublic) return true

  // No token → send to the right login page
  if (!auth.token) {
    return requiresAdmin ? { name: 'login' } : { name: 'student-login' }
  }

  // Hydrate user if not yet loaded
  if (!auth.user) await auth.fetchMe()

  // Admin-only routes: reject non-admins
  if (requiresAdmin && !auth.isAdmin) return { name: 'login' }

  // Candidate routes: admins go to the admin panel instead
  if (requiresAuth && auth.isAdmin) return { name: 'dashboard' }

  // Candidate routes: any authenticated non-admin can access
  if (requiresAuth) return true

  return true
})

export default router
