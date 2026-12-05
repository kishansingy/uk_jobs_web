<template>
  <div class="font-sans text-gray-900 overflow-x-hidden">

    <!-- ═══════════════════════════════════════════════════════════════════════
         NAV
    ═══════════════════════════════════════════════════════════════════════ -->
    <header class="fixed top-0 inset-x-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/15">
      <div class="max-w-7xl mx-auto px-4 sm:px-5 h-16 flex items-center justify-between gap-3">

        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2 flex-shrink-0">
          <img src="@/assets/logo.jpeg" alt="UK Jobs Guide" class="w-9 h-9 object-contain rounded-lg bg-white p-0.5" />
          <div class="leading-tight">
            <div class="text-xs font-extrabold text-white">UK Jobs Guide</div>
            <div class="text-[10px] font-semibold text-white/70 hidden sm:block">NHS &amp; Healthcare Careers</div>
          </div>
        </RouterLink>

        <!-- Desktop nav links — white bordered pills -->
        <nav class="hidden lg:flex items-center gap-1.5">
          <a
            v-for="link in navLinks" :key="link.href"
            :href="link.href"
            class="text-white text-xs font-bold px-3.5 py-1.5 rounded-full border border-white/40 bg-white/10 hover:bg-white/25 hover:border-white transition-all"
          >{{ link.label }}</a>
        </nav>

        <!-- CTA buttons -->
        <div class="flex items-center gap-2 flex-shrink-0">
          <RouterLink
            to="/student/login"
            class="inline-flex items-center text-xs sm:text-sm font-bold px-3 sm:px-4 py-2 rounded-xl border-2 border-white text-white hover:bg-white hover:text-nhs-blue transition-all whitespace-nowrap"
          >Sign In</RouterLink>

          <RouterLink
            to="/student/login"
            class="inline-flex items-center text-xs sm:text-sm font-bold px-3 sm:px-4 py-2 rounded-xl bg-white text-nhs-blue hover:bg-blue-50 transition-all shadow-lg whitespace-nowrap"
          ><span class="hidden sm:inline">Register Free </span><span>✨</span></RouterLink>

          <!-- Hamburger -->
          <button
            class="lg:hidden flex flex-col justify-center items-center w-9 h-9 rounded-xl gap-1.5 hover:bg-white/15 transition-colors flex-shrink-0"
            @click="mobileMenuOpen = !mobileMenuOpen"
            aria-label="Menu"
          >
            <span class="block w-5 h-0.5 bg-white transition-all duration-300" :class="mobileMenuOpen ? 'rotate-45 translate-y-2' : ''" />
            <span class="block w-5 h-0.5 bg-white transition-all duration-300" :class="mobileMenuOpen ? 'opacity-0' : ''" />
            <span class="block w-5 h-0.5 bg-white transition-all duration-300" :class="mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''" />
          </button>
        </div>
      </div>

      <!-- Mobile dropdown -->
      <Transition name="mobile-menu">
        <div v-if="mobileMenuOpen" class="lg:hidden bg-white/15 backdrop-blur-md border-t border-white/20">
          <div class="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1.5">
            <a
              v-for="link in navLinks" :key="link.href"
              :href="link.href"
              class="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-white hover:bg-white/15 transition-all border border-white/20"
              @click="mobileMenuOpen = false"
            >
              <span class="w-2 h-2 rounded-full bg-white/60" />
              {{ link.label }}
            </a>
            <div class="border-t border-white/20 mt-2 pt-3 flex gap-2">
              <RouterLink to="/student/login" @click="mobileMenuOpen = false"
                class="flex-1 text-center text-sm font-bold text-white border-2 border-white py-2.5 rounded-xl hover:bg-white/15 transition-colors"
              >Sign In</RouterLink>
              <RouterLink to="/student/login" @click="mobileMenuOpen = false"
                class="flex-1 text-center text-sm font-bold text-nhs-blue bg-white py-2.5 rounded-xl hover:bg-blue-50 transition-colors"
              >Register Free ✨</RouterLink>
            </div>
          </div>
        </div>
      </Transition>
    </header>

    <!-- ═══════════════════════════════════════════════════════════════════════
         HERO — animated gradient + floating shapes
    ═══════════════════════════════════════════════════════════════════════ -->
    <section class="relative min-h-screen flex items-center pt-16 overflow-hidden hero-gradient">

      <!-- Animated floating blobs -->
      <div class="blob blob-1" />
      <div class="blob blob-2" />
      <div class="blob blob-3" />

      <!-- Floating emoji pills — desktop only -->
      <div class="float-pill float-pill-1 hidden lg:block">🩺 NHS Jobs</div>
      <div class="float-pill float-pill-2 hidden lg:block">✈️ Visa Support</div>
      <div class="float-pill float-pill-3 hidden lg:block">🎤 Interview Prep</div>
      <div class="float-pill float-pill-4 hidden xl:block">📄 CV Builder</div>

      <!-- Grid overlay -->
      <div class="absolute inset-0 hero-grid opacity-10" />

      <div class="relative z-10 max-w-7xl mx-auto px-5 py-28 lg:py-32">
        <div class="grid lg:grid-cols-2 gap-16 items-center">

          <!-- Left -->
          <div>
            <div class="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-full mb-8 animate-fade-in">
              <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Trusted by 10,000+ healthcare professionals worldwide
            </div>

            <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-7 animate-slide-up">
              Your <span class="text-gradient-yellow">Dream</span><br/>
              NHS Career<br/>
              <span class="text-gradient-cyan">Starts Here.</span>
            </h1>

            <p class="text-blue-100 text-lg leading-relaxed mb-10 max-w-lg animate-slide-up delay-100">
              10 years of expertise · <strong class="text-white">4,000+ visa approvals</strong> · Thousands of live NHS vacancies matched to <em>your</em> profession.
            </p>

            <!-- Animated counters -->
            <div class="grid grid-cols-2 sm:flex sm:flex-wrap gap-4 sm:gap-8 mb-10 animate-slide-up delay-200">
              <div v-for="stat in heroStats" :key="stat.label" class="text-center sm:text-left">
                <div class="text-2xl sm:text-3xl font-black text-white">{{ stat.value }}</div>
                <div class="text-blue-300 text-xs mt-0.5 font-medium">{{ stat.label }}</div>
              </div>
            </div>

            <div class="flex flex-wrap gap-4 animate-slide-up delay-300">
              <RouterLink to="/student/login"
                class="group inline-flex items-center gap-2 bg-white text-nhs-blue font-black px-8 py-4 rounded-2xl hover:bg-blue-50 transition-all shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-0.5 text-sm"
              >
                Browse Jobs Now
                <span class="group-hover:translate-x-1 transition-transform text-base">→</span>
              </RouterLink>
              <a href="#services"
                class="inline-flex items-center gap-2 border-2 border-white/30 text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/10 transition-all backdrop-blur-sm text-sm"
              >
                How It Works
              </a>
            </div>
          </div>

          <!-- Right: animated cards -->
          <div class="hidden lg:block relative h-[480px]">
            <!-- Central circle -->
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-white border-4 border-white/30 flex items-center justify-center shadow-2xl pulse-ring">
              <img src="@/assets/logo.jpeg" alt="UK Jobs Guide" class="w-36 h-36 object-contain" />
            </div>

            <!-- Orbiting feature cards -->
            <div
              v-for="(card, i) in orbitCards"
              :key="card.title"
              class="orbit-card"
              :style="`${orbitStyle(i, orbitCards.length)}; background: linear-gradient(135deg, ${card.bg}, ${card.dark}); border-color: ${card.bg}40;`"
            >
              <div class="text-2xl mb-1">{{ card.icon }}</div>
              <div class="text-xs font-bold text-white">{{ card.title }}</div>
              <div class="text-xs text-white/70 mt-0.5">{{ card.sub }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom wave -->
      <div class="absolute bottom-0 inset-x-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" class="w-full h-24">
          <path d="M0 100 L0 50 Q360 0 720 50 Q1080 100 1440 50 L1440 100 Z" fill="white"/>
        </svg>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════
         TRUST LOGOS BAR
    ═══════════════════════════════════════════════════════════════════════ -->
    <section class="bg-gradient-to-r from-gray-50 via-white to-gray-50 py-12 border-b border-gray-200">
      <div class="max-w-6xl mx-auto px-5">
        <p class="text-center text-xs font-black text-gray-400 uppercase tracking-widest mb-8">Our professionals work at</p>
        <div class="trust-scroll-track">
          <div class="trust-scroll-inner">
            <div v-for="(org, i) in [...trustOrgs, ...trustOrgs]" :key="i"
              class="trust-badge"
              :style="`--badge-color: ${trustColors[i % trustColors.length]}`"
            >{{ org }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════
         STATS — colourful gradient cards
    ═══════════════════════════════════════════════════════════════════════ -->
    <section id="stats" class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-5">
        <div class="text-center mb-16">
          <span class="inline-block text-xs font-black text-nhs-blue uppercase tracking-widest bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full mb-4">Our Track Record</span>
          <h2 class="text-4xl sm:text-5xl font-black text-gray-900">10 Years. <span class="text-gradient-blue">Real Results.</span></h2>
          <p class="text-gray-500 mt-4 max-w-xl mx-auto text-sm">We've helped thousands of healthcare professionals build successful NHS careers across the UK.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="s in bigStats" :key="s.label"
            class="stat-card-v2 group"
            :style="`--c: ${s.color}; --clight: ${s.light}`"
          >
            <div class="stat-icon-ring">{{ s.icon }}</div>
            <div class="text-4xl sm:text-5xl font-black mt-5 mb-2 text-gradient-custom" :style="`--g1: ${s.color}; --g2: ${s.color2}`">{{ s.value }}</div>
            <div class="text-sm font-black text-gray-800">{{ s.label }}</div>
            <div class="text-xs text-gray-400 mt-1">{{ s.sub }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════
         SERVICES — colourful solid cards on white bg
    ═══════════════════════════════════════════════════════════════════════ -->
    <section id="services" class="py-24 bg-white relative overflow-hidden">
      <!-- Subtle background decoration -->
      <div class="absolute top-0 right-0 w-96 h-96 rounded-full bg-blue-50 -translate-y-1/2 translate-x-1/2 blur-3xl opacity-60" />
      <div class="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-purple-50 translate-y-1/2 -translate-x-1/2 blur-3xl opacity-60" />

      <div class="relative z-10 max-w-7xl mx-auto px-5">
        <div class="text-center mb-16">
          <span class="inline-block text-xs font-black text-nhs-blue uppercase tracking-widest bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full mb-4">What We Offer</span>
          <h2 class="text-4xl sm:text-5xl font-black text-gray-900">Everything You Need<br/>to <span class="text-gradient-blue">Succeed</span></h2>
          <p class="text-gray-500 mt-4 max-w-xl mx-auto text-sm">From your first job search to visa approval and interview prep — we support every step of your NHS journey.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="svc in services" :key="svc.title"
            class="svc-card group"
            :style="`--svc-bg: ${svc.bg}; --svc-dark: ${svc.dark}`"
          >
            <!-- Icon block -->
            <div class="svc-icon-block" :style="`background: ${svc.bg}`">
              <span class="text-3xl">{{ svc.icon }}</span>
            </div>
            <!-- Content -->
            <h3 class="text-base font-black text-white mt-5 mb-2">{{ svc.title }}</h3>
            <p class="text-sm text-white/80 leading-relaxed flex-1">{{ svc.desc }}</p>
            <div class="mt-5 inline-flex items-center gap-1.5 text-xs font-black text-white/70 group-hover:text-white transition-colors">
              Learn more <span class="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════
         PROFESSIONS — rich colourful cards
    ═══════════════════════════════════════════════════════════════════════ -->
    <section id="professions" class="py-24 bg-gray-50">
      <div class="max-w-7xl mx-auto px-5">
        <div class="text-center mb-16">
          <span class="inline-block text-xs font-black text-nhs-blue uppercase tracking-widest bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full mb-4">Who We Help</span>
          <h2 class="text-4xl sm:text-5xl font-black text-gray-900">All Healthcare <span class="text-gradient-blue">Professions</span></h2>
          <p class="text-gray-500 mt-4 max-w-xl mx-auto text-sm">Live vacancies and specialist advisors for every NHS-registered profession.</p>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          <RouterLink
            v-for="prof in professions" :key="prof.name"
            to="/student/login"
            class="prof-card-v2 group"
            :style="`--pc: ${prof.color}; --pl: ${prof.light}`"
          >
            <div class="prof-card-bg" />
            <div class="relative z-10 flex flex-col items-center text-center p-5 sm:p-6">
              <div class="prof-emoji-wrap group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">{{ prof.icon }}</div>
              <div class="text-sm font-black text-gray-900 mt-3 group-hover:text-white transition-colors leading-tight">{{ prof.name }}</div>
              <div class="mt-2 inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full transition-colors"
                :style="`background: color-mix(in srgb, var(--pc) 12%, transparent); color: var(--pc)`"
                style="transition: background .25s, color .25s"
              >
                <span class="w-1.5 h-1.5 rounded-full" :style="`background: var(--pc)`" />
                {{ prof.jobs }}
              </div>
            </div>
          </RouterLink>
        </div>
        <div class="text-center mt-14">
          <RouterLink to="/student/login"
            class="inline-flex items-center gap-3 bg-gradient-to-r from-nhs-blue to-purple-600 text-white font-black px-10 py-4 rounded-2xl hover:opacity-90 transition-all shadow-2xl hover:shadow-blue-500/40 hover:-translate-y-1 text-sm"
          >
            🔍 Browse All 3,599+ Live Jobs →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════
         HOW IT WORKS — numbered timeline
    ═══════════════════════════════════════════════════════════════════════ -->
    <section class="py-24 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden">
      <div class="blob blob-2 !w-96 !h-96 opacity-20" />
      <div class="relative z-10 max-w-6xl mx-auto px-5">
        <div class="text-center mb-16">
          <span class="text-xs font-black text-blue-300 uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full">Simple Process</span>
          <h2 class="text-4xl sm:text-5xl font-black text-white mt-4">Get Your NHS Job in <span class="text-gradient-yellow">4 Steps</span></h2>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="(step, i) in steps" :key="i" class="step-card group">
            <div class="step-num" :style="`--step-color: ${step.color}`">{{ i + 1 }}</div>
            <div class="text-3xl my-4">{{ step.icon }}</div>
            <h3 class="font-black text-white mb-2 text-sm">{{ step.title }}</h3>
            <p class="text-xs text-blue-300 leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════
         TESTIMONIALS
    ═══════════════════════════════════════════════════════════════════════ -->
    <section id="testimonials" class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-5">
        <div class="text-center mb-16">
          <span class="inline-block text-xs font-black text-nhs-blue uppercase tracking-widest bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full mb-4">Success Stories</span>
          <h2 class="text-4xl sm:text-5xl font-black text-gray-900">Real People. <span class="text-gradient-blue">Real Careers.</span></h2>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="t in testimonials" :key="t.name"
            class="testimonial-card-v2 group"
            :style="`--tc: ${t.color}`"
          >
            <!-- Top accent -->
            <div class="h-1.5 w-full rounded-t-2xl mb-6" :style="`background: linear-gradient(to right, ${t.color}, ${t.color}99)`" />
            <!-- Stars -->
            <div class="flex gap-0.5 mb-4 px-6">
              <span v-for="n in 5" :key="n" class="text-yellow-400 text-base">★</span>
            </div>
            <!-- Quote -->
            <div class="relative px-6 mb-6">
              <span class="absolute -top-2 -left-1 text-6xl font-black opacity-10 leading-none" :style="`color: ${t.color}`">"</span>
              <p class="text-sm text-gray-700 leading-relaxed relative z-10 italic">"{{ t.quote }}"</p>
            </div>
            <!-- Author -->
            <div class="flex items-center gap-3 px-6 pb-6">
              <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-base font-black flex-shrink-0 shadow-lg" :style="`background: linear-gradient(135deg, ${t.color}, ${t.color}99)`">
                {{ t.name[0] }}
              </div>
              <div>
                <div class="text-sm font-black text-gray-900">{{ t.name }}</div>
                <div class="text-xs text-gray-400 mt-0.5">{{ t.role }}</div>
                <div class="text-xs font-bold mt-0.5" :style="`color: ${t.color}`">{{ t.flag }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════
         VISA BANNER — animated
    ═══════════════════════════════════════════════════════════════════════ -->
    <section class="py-20 visa-gradient relative overflow-hidden">
      <div class="blob blob-1 !bg-white/5 !w-[600px] !h-[600px]" />
      <div class="relative z-10 max-w-5xl mx-auto px-5 text-center">
        <div class="plane-animate text-6xl mb-6">✈️</div>
        <h2 class="text-4xl sm:text-5xl font-black text-white mb-5">Coming from Outside the UK?</h2>
        <p class="text-purple-100 text-lg mb-10 max-w-2xl mx-auto">
          We've helped over <strong class="text-white text-xl">4,000 international healthcare professionals</strong> secure Skilled Worker visas and start NHS careers.
        </p>
        <div class="flex flex-wrap justify-center gap-4 mb-10">
          <div v-for="v in visaPoints" :key="v"
            class="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-bold px-4 py-2.5 rounded-full"
          >
            <span class="text-green-400 text-base">✓</span> {{ v }}
          </div>
        </div>
        <RouterLink to="/student/login"
          class="inline-flex items-center gap-2 bg-white text-purple-700 font-black px-10 py-4 rounded-2xl hover:bg-purple-50 transition-all shadow-2xl hover:-translate-y-0.5"
        >
          Find Visa-Sponsored Jobs →
        </RouterLink>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════
         FAQ
    ═══════════════════════════════════════════════════════════════════════ -->
    <section id="faq" class="py-24 bg-nhs-warm">
      <div class="max-w-3xl mx-auto px-5">
        <div class="text-center mb-14">
          <span class="text-xs font-black text-nhs-blue uppercase tracking-widest bg-blue-100 px-3 py-1 rounded-full">FAQ</span>
          <h2 class="text-4xl sm:text-5xl font-black text-gray-900 mt-4">Common <span class="text-gradient-blue">Questions</span></h2>
        </div>
        <div class="space-y-3">
          <div v-for="(faq, i) in faqs" :key="i"
            class="faq-item"
            :class="openFaq === i ? 'faq-open' : ''"
          >
            <button
              class="w-full flex items-center justify-between px-6 py-4 text-left font-bold text-gray-900 text-sm"
              @click="openFaq = openFaq === i ? null : i"
            >
              <span>{{ faq.q }}</span>
              <span class="text-nhs-blue text-xl ml-4 flex-shrink-0 transition-transform duration-300 font-black" :class="openFaq === i ? 'rotate-45' : ''">+</span>
            </button>
            <Transition name="faq">
              <div v-if="openFaq === i" class="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                {{ faq.a }}
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════
         CTA — dark + colourful
    ═══════════════════════════════════════════════════════════════════════ -->
    <section class="py-24 cta-gradient relative overflow-hidden">
      <div class="blob blob-2 opacity-30" />
      <div class="blob blob-3 opacity-20" />
      <div class="relative z-10 max-w-4xl mx-auto px-5 text-center">
        <div class="text-6xl mb-6 bounce-anim">🚀</div>
        <h2 class="text-4xl sm:text-5xl font-black text-white mb-5">Start Your NHS Career <span class="text-gradient-yellow">Today</span></h2>
        <p class="text-gray-300 text-lg mb-10 max-w-xl mx-auto">
          Free account · Instant job matching · 3,599+ live vacancies · No credit card needed
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <RouterLink to="/student/login"
            class="inline-flex items-center justify-center gap-2 bg-white text-gray-900 font-black px-9 py-4 rounded-2xl hover:bg-gray-100 transition-all shadow-2xl hover:-translate-y-1 text-sm"
          >
            🔍 Browse Jobs — Sign In
          </RouterLink>
          <RouterLink to="/student/login"
            class="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-black px-9 py-4 rounded-2xl hover:opacity-90 transition-all shadow-2xl hover:-translate-y-1 text-sm"
          >
            ✨ Create Free Account
          </RouterLink>
        </div>
        <p class="text-gray-500 text-xs mt-7">Free forever for job seekers · Trusted by 10,000+ NHS professionals</p>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════
         FOOTER
    ═══════════════════════════════════════════════════════════════════════ -->
    <footer class="bg-gray-950 text-gray-400 py-14">
      <div class="max-w-7xl mx-auto px-5">
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <div class="flex items-center gap-2 mb-5">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-nhs-blue to-purple-600 flex items-center justify-center text-white">🏥</div>
              <span class="text-white font-black">UK Medical Jobs</span>
            </div>
            <p class="text-xs leading-relaxed">The UK's leading NHS &amp; healthcare careers platform. 10 years · 4,000+ visas · 50,000+ placements.</p>
            <div class="flex gap-3 mt-5">
              <div v-for="s in socials" :key="s" class="w-8 h-8 rounded-lg bg-white/10 hover:bg-nhs-blue transition-colors flex items-center justify-center text-sm cursor-pointer">{{ s }}</div>
            </div>
          </div>
          <div>
            <h4 class="text-white font-black text-sm mb-5">For Professionals</h4>
            <ul class="space-y-2 text-xs">
              <li v-for="l in footerLinks.professionals" :key="l.label">
                <RouterLink :to="l.to" class="hover:text-white transition-colors">{{ l.label }}</RouterLink>
              </li>
            </ul>
          </div>
          <div>
            <h4 class="text-white font-black text-sm mb-5">Professions</h4>
            <ul class="space-y-2 text-xs">
              <li v-for="p in ['Doctors','Nurses','Physiotherapists','Pharmacists','Radiographers','Midwives']" :key="p">
                <RouterLink to="/student/login" class="hover:text-white transition-colors">{{ p }}</RouterLink>
              </li>
            </ul>
          </div>
          <div>
            <h4 class="text-white font-black text-sm mb-5">Company</h4>
            <ul class="space-y-2 text-xs">
              <li v-for="l in footerLinks.company" :key="l.label">
                <a :href="l.href" class="hover:text-white transition-colors">{{ l.label }}</a>
              </li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {{ new Date().getFullYear() }} UK Medical Jobs Ltd. All rights reserved.</p>
          <p class="flex items-center gap-1">Helping healthcare professionals since 2014 · 🇬🇧</p>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

const openFaq  = ref<number | null>(null)
const mobileMenuOpen = ref(false)

const navLinks = [
  { href: '#services',     label: 'Services'    },
  { href: '#stats',        label: 'Why Us'      },
  { href: '#professions',  label: 'Professions' },
  { href: '#testimonials', label: 'Stories'     },
  { href: '#faq',          label: 'FAQ'         },
]

const heroStats = [
  { value: '10+',    label: 'Years Experience', raw: 10  },
  { value: '4,000+', label: 'Visas Approved',   raw: 4000 },
  { value: '50K+',   label: 'Placements',        raw: 50000 },
  { value: '99%',    label: 'Satisfaction',      raw: 99 },
]

const orbitCards = [
  { icon: '🩺', title: 'NHS Jobs',     sub: '3,599 live',   bg: '#059669', dark: '#065F46' },
  { icon: '📄', title: 'CV Builder',   sub: 'NHS-ready',    bg: '#7C3AED', dark: '#5B21B6' },
  { icon: '🎤', title: 'Interview',    sub: 'AI feedback',  bg: '#EA580C', dark: '#9A3412' },
  { icon: '✈️', title: 'Visa Help',    sub: '4,000+ done',  bg: '#DB2777', dark: '#9D174D' },
  { icon: '🎓', title: 'Registration', sub: 'GMC/NMC/HCPC', bg: '#D97706', dark: '#92400E' },
  { icon: '🤝', title: 'Advisors',     sub: '1-on-1 calls', bg: '#0891B2', dark: '#0E7490' },
]

function orbitStyle(i: number, total: number) {
  const angle   = (i / total) * 360
  const rad     = angle * (Math.PI / 180)
  const r       = 190 // orbit radius
  const cx      = 50, cy = 50 // center %
  const x       = cx + r / 4.5 * Math.cos(rad)
  const y       = cy + r / 4.5 * Math.sin(rad)
  return `left: calc(${x}% - 56px); top: calc(${y}% - 40px); animation-delay: ${i * 0.5}s`
}

const trustOrgs = [
  'NHS England 🏥', 'Bupa Healthcare 💙', 'Spire Health ✨', 'Nuffield Health 🌿',
  'HCA Healthcare 🏨', 'Practice Plus Group 🩺', 'Ramsay Health 💊', 'Circle Health ⭕',
]

const trustColors = ['#005EB8','#7C3AED','#059669','#D97706','#DC2626','#0891B2','#9333EA','#16A34A']

const bigStats = [
  { icon: '💼', value: '50,000+', label: 'Successful Placements',  sub: 'NHS & private sector',     color: '#005EB8', color2: '#1D4ED8', light: '#EFF6FF' },
  { icon: '✈️', value: '4,000+',  label: 'Visa Approvals',          sub: 'Skilled Worker & H&C',     color: '#7C3AED', color2: '#9333EA', light: '#F5F3FF' },
  { icon: '🏥', value: '500+',    label: 'NHS Trust Partners',       sub: 'England, Scotland, Wales', color: '#059669', color2: '#16A34A', light: '#ECFDF5' },
  { icon: '⭐', value: '4.9/5',   label: 'Avg Review Score',         sub: 'From 12,000+ reviews',     color: '#D97706', color2: '#F59E0B', light: '#FFFBEB' },
]

const services = [
  { icon: '🔍', title: 'Job Matching',          desc: 'Tell us your profession and we surface the most relevant NHS vacancies from across the UK, matched to your profile.',      bg: '#005EB8', dark: '#003D78' },
  { icon: '📄', title: 'CV & Resume Builder',   desc: 'NHS-ready CV templates reviewed by our specialists to pass ATS systems used by NHS trusts and healthcare employers.',     bg: '#059669', dark: '#065F46' },
  { icon: '🎤', title: 'Interview Preparation', desc: 'Practice NHS competency-based questions with AI-powered feedback. Walk into interviews confident and prepared.',            bg: '#7C3AED', dark: '#5B21B6' },
  { icon: '✈️', title: 'Visa & Sponsorship',    desc: 'Expert Skilled Worker and Health & Care visa guidance. We\'ve helped 4,000+ professionals relocate to the UK.',           bg: '#EA580C', dark: '#9A3412' },
  { icon: '🎓', title: 'Registration Guidance', desc: 'GMC, NMC, HCPC and GPhC registration support. IELTS, OET, OSCE and PLAB preparation resources included.',               bg: '#DB2777', dark: '#9D174D' },
  { icon: '🤝', title: 'Career Advisor',         desc: 'One-to-one sessions with specialist healthcare recruiters who know the NHS inside out. Book your free first call.',       bg: '#0F766E', dark: '#134E4A' },
]

const professions = [
  { icon: '👨‍⚕️', name: 'Doctors',               jobs: '1,400+ jobs', color: '#005EB8', light: '#EFF6FF' },
  { icon: '🩺',  name: 'Nurses',                 jobs: '2,100+ jobs', color: '#7C3AED', light: '#F5F3FF' },
  { icon: '💊',  name: 'Pharmacists',             jobs: '300+ jobs',   color: '#059669', light: '#ECFDF5' },
  { icon: '🦵',  name: 'Physiotherapists',         jobs: '465+ jobs',   color: '#D97706', light: '#FFFBEB' },
  { icon: '🩻',  name: 'Radiographers',            jobs: '280+ jobs',   color: '#DC2626', light: '#FEF2F2' },
  { icon: '🧠',  name: 'Occupational Therapists',  jobs: '340+ jobs',   color: '#0891B2', light: '#ECFEFF' },
  { icon: '🗣️', name: 'Speech Therapists',         jobs: '190+ jobs',   color: '#9333EA', light: '#FAF5FF' },
  { icon: '🏥',  name: 'Healthcare Assistants',    jobs: '800+ jobs',   color: '#16A34A', light: '#F0FDF4' },
  { icon: '👶',  name: 'Midwives',                 jobs: '220+ jobs',   color: '#DB2777', light: '#FDF2F8' },
  { icon: '🔬',  name: 'Biomedical Scientists',    jobs: '160+ jobs',   color: '#1D4ED8', light: '#EFF6FF' },
  { icon: '🚑',  name: 'Paramedics',               jobs: '180+ jobs',   color: '#B45309', light: '#FFFBEB' },
  { icon: '🦷',  name: 'Dental Professionals',     jobs: '400+ jobs',   color: '#0F766E', light: '#F0FDFA' },
]

const steps = [
  { icon: '👤', title: 'Create Free Account',   desc: 'Register in 2 minutes. Set your profession, specialty and location preference.',                    color: '#005EB8' },
  { icon: '🎯', title: 'Get Matched Instantly', desc: 'Our system surfaces the most relevant NHS vacancies matching your unique profile.',                  color: '#7C3AED' },
  { icon: '📝', title: 'Prepare & Apply',       desc: 'Use CV builder and interview prep tools before you apply. Our advisors review your applications.',   color: '#059669' },
  { icon: '🎉', title: 'Start Your Career',     desc: 'Receive your offer, complete registration, and begin your NHS journey with our ongoing support.',   color: '#D97706' },
]

const testimonials = [
  { quote: 'Found my Band 6 nursing position in London within 3 weeks. The visa team handled everything — absolutely outstanding service.', name: 'Priya Sharma',   role: 'Staff Nurse, NHS London',  flag: '🇮🇳', color: '#005EB8' },
  { quote: 'As a GP looking to relocate, UK Medical Jobs matched me with 5 practices in my preferred area. I started within 2 months.',    name: 'Dr. James Osei', role: 'GP Partner, Manchester',   flag: '🇬🇭', color: '#7C3AED' },
  { quote: 'The interview prep module is outstanding. It helped me practice NHS values questions and I landed my Physiotherapist role.',    name: 'Maria Santos',   role: 'Band 6 Physiotherapist',   flag: '🇵🇭', color: '#059669' },
  { quote: 'I was nervous about HCPC registration from Nigeria. The step-by-step guidance made the whole process straightforward.',         name: 'Chidi Eze',      role: 'Radiographer, Birmingham', flag: '🇳🇬', color: '#D97706' },
  { quote: 'Found a Band 7 pharmacist role with sponsorship in under a month. The job matching accuracy is genuinely impressive.',          name: 'Fatima Al-Rashid',role: 'Clinical Pharmacist',     flag: '🇸🇦', color: '#DC2626' },
  { quote: 'The CV review service transformed my application. Got shortlisted for every job I applied to after their rewrite.',             name: 'Aoife Murphy',   role: 'Midwife, Dublin → Bristol', flag: '🇮🇪', color: '#0891B2' },
]

const visaPoints = [
  'Skilled Worker Visa', 'Health & Care Visa', 'CoS Support',
  'OSCE / IELTS Prep', 'GMC / NMC Help', 'Relocation Support',
]

const faqs = [
  { q: 'Is UK Medical Jobs free for job seekers?',          a: 'Yes — creating an account, browsing jobs and getting matched is completely free. Premium CV, interview prep and advisor sessions are on paid plans.' },
  { q: 'Do you help with Skilled Worker visa sponsorship?', a: 'Absolutely. We\'ve supported 4,000+ international professionals through the UK visa process. Many roles include sponsorship and our immigration team guides every step.' },
  { q: 'What professions do you cover?',                    a: 'All NHS-registered professions — Doctors, Nurses, Physiotherapists, Pharmacists, Radiographers, OTs, SLTs, Midwives, Healthcare Assistants, Biomedical Scientists, Paramedics and Dental.' },
  { q: 'How current are the job listings?',                 a: 'We pull directly from NHS Jobs and partner sources daily. Closed or expired roles are automatically removed so you only ever see live vacancies.' },
  { q: 'I\'m an international candidate — where do I start?', a: 'Create a free account, select your profession, and we\'ll surface roles with visa sponsorship. Book a free call with our international advisors for personalised guidance.' },
  { q: 'Can I get help with OSCE, PLAB or IELTS?',          a: 'Yes. Premium subscribers get access to practice questions, preparation guides and one-to-one tuition for GMC PLAB, NMC OSCE, IELTS and OET.' },
]

const socials = ['𝕏', 'in', 'f', '📸']

const footerLinks = {
  professionals: [
    { label: 'Browse Jobs',       to: '/student/login' },
    { label: 'CV Builder',        to: '/student/login' },
    { label: 'Interview Prep',    to: '/student/login' },
    { label: 'Visa Support',      to: '/student/login' },
    { label: 'Career Advisor',    to: '/student/login' },
  ],
  company: [
    { label: 'About Us',      href: '#stats' },
    { label: 'FAQ',           href: '#faq' },
    { label: 'Admin Portal',  href: '/login' },
  ],
}
</script>

<style scoped>
/* ── Nav link pills ───────────────────────────────────────────────────────── */
.nav-link-pill {
  position: relative;
  padding: 6px 14px;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 700;
  border: 1.5px solid transparent;
  transition: all .2s;
  text-decoration: none;
}
/* On dark/transparent hero */
.nav-link-transparent {
  color: white;
  border-color: rgba(255,255,255,0.3);
  background: rgba(255,255,255,0.08);
}
.nav-link-transparent:hover {
  background: rgba(255,255,255,0.18);
  border-color: rgba(255,255,255,0.6);
  color: white;
}
/* On scrolled white header — each link gets its own colour */
.nav-link-scrolled {
  color: var(--link-color);
  border-color: var(--link-color);
  background: color-mix(in srgb, var(--link-color) 8%, transparent);
}
.nav-link-scrolled:hover {
  background: color-mix(in srgb, var(--link-color) 15%, transparent);
}

/* ── Mobile menu transition ───────────────────────────────────────────────── */
.mobile-menu-enter-active, .mobile-menu-leave-active {
  transition: all .25s ease;
  overflow: hidden;
}
.mobile-menu-enter-from, .mobile-menu-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateY(-8px);
}
.mobile-menu-enter-to, .mobile-menu-leave-from {
  opacity: 1;
  max-height: 400px;
}

/* ── Gradients ─────────────────────────────────────────────────────────────── */
.hero-gradient {
  background: linear-gradient(135deg, #003D78 0%, #005EB8 35%, #1D4ED8 65%, #4F46E5 100%);
}
.services-gradient {
  background: linear-gradient(135deg, #1E1B4B 0%, #312E81 40%, #1E40AF 100%);
}
.visa-gradient {
  background: linear-gradient(135deg, #4C1D95 0%, #7C3AED 50%, #A855F7 100%);
}
.cta-gradient {
  background: linear-gradient(135deg, #0F172A 0%, #1E1B4B 50%, #0F172A 100%);
}

/* ── Text gradients ────────────────────────────────────────────────────────── */
.text-gradient-yellow {
  background: linear-gradient(to right, #FCD34D, #F59E0B);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.text-gradient-cyan {
  background: linear-gradient(to right, #67E8F9, #22D3EE);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.text-gradient-blue {
  background: linear-gradient(to right, #005EB8, #7C3AED);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}

/* ── Blobs ─────────────────────────────────────────────────────────────────── */
.blob {
  position: absolute;
  border-radius: 9999px;
  filter: blur(60px);
  pointer-events: none;
  animation: blobMove 12s ease-in-out infinite;
}
.blob-1 { width: 500px; height: 500px; background: rgba(99,102,241,0.3); top: -100px; right: -100px; animation-delay: 0s; }
.blob-2 { width: 400px; height: 400px; background: rgba(167,139,250,0.2); bottom: -50px; left: -100px; animation-delay: 4s; }
.blob-3 { width: 300px; height: 300px; background: rgba(34,211,238,0.15); top: 40%; right: 10%; animation-delay: 8s; }

@keyframes blobMove {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%       { transform: translate(30px, -30px) scale(1.05); }
  66%       { transform: translate(-20px, 20px) scale(0.95); }
}

/* ── Float pills ──────────────────────────────────────────────────────────── */
.float-pill {
  position: absolute;
  background: rgba(255,255,255,0.12);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.2);
  color: white;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 9999px;
  pointer-events: none;
  animation: floatUpDown 4s ease-in-out infinite;
}
.float-pill-1 { top: 25%; right: 5%;  animation-delay: 0s; }
.float-pill-2 { top: 55%; right: 8%;  animation-delay: 1s; }
.float-pill-3 { bottom: 25%; right: 3%; animation-delay: 2s; }
.float-pill-4 { top: 15%; right: 18%; animation-delay: 0.5s; }

@keyframes floatUpDown {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-12px); }
}

/* ── Hero grid overlay ────────────────────────────────────────────────────── */
.hero-grid {
  background-image: linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);
  background-size: 50px 50px;
}

/* ── Orbit cards ──────────────────────────────────────────────────────────── */
.orbit-card {
  position: absolute;
  width: 112px;
  border: 1px solid;
  border-radius: 18px;
  padding: 14px 10px;
  text-align: center;
  animation: orbitFloat 3s ease-in-out infinite;
  box-shadow: 0 8px 24px rgba(0,0,0,0.25);
  backdrop-filter: blur(4px);
}
@keyframes orbitFloat {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-10px); }
}

/* ── Pulse ring ───────────────────────────────────────────────────────────── */
.pulse-ring {
  animation: pulseRing 2s ease-in-out infinite;
}
@keyframes pulseRing {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,0.3); }
  50%       { box-shadow: 0 0 0 20px rgba(255,255,255,0); }
}

/* ── Trust scroll ─────────────────────────────────────────────────────────── */
.trust-scroll-track { overflow: hidden; mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent); }
.trust-scroll-inner {
  display: flex;
  gap: 12px;
  animation: scrollLeft 25s linear infinite;
  width: max-content;
}
.trust-badge {
  flex-shrink: 0;
  background: white;
  border: 2px solid var(--badge-color, #E2E8F0);
  color: #374151;
  font-size: 0.75rem;
  font-weight: 800;
  padding: 10px 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px color-mix(in srgb, var(--badge-color, #ccc) 20%, transparent);
  transition: transform .2s;
}
.trust-badge:hover { transform: scale(1.05); }
@keyframes scrollLeft {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

/* ── Stat cards v2 ────────────────────────────────────────────────────────── */
.stat-card-v2 {
  position: relative;
  background: white;
  border: 2px solid #F1F5F9;
  border-radius: 24px;
  padding: 36px 28px;
  text-align: center;
  overflow: hidden;
  transition: all .3s;
}
.stat-card-v2::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--clight, #EFF6FF), white);
  opacity: 0;
  transition: opacity .3s;
}
.stat-card-v2:hover {
  border-color: var(--c);
  transform: translateY(-6px);
  box-shadow: 0 20px 50px color-mix(in srgb, var(--c) 20%, transparent);
}
.stat-card-v2:hover::before { opacity: 1; }
.stat-icon-ring {
  position: relative;
  z-index: 1;
  width: 72px; height: 72px;
  border-radius: 20px;
  background: linear-gradient(135deg, var(--clight, #EFF6FF), white);
  border: 2px solid color-mix(in srgb, var(--c) 20%, transparent);
  display: flex; align-items: center; justify-content: center;
  font-size: 2rem;
  margin: 0 auto;
  transition: transform .3s;
}
.stat-card-v2:hover .stat-icon-ring { transform: scale(1.1) rotate(-5deg); }
.text-gradient-custom {
  position: relative; z-index: 1;
  background: linear-gradient(to right, var(--g1), var(--g2));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}

/* ── Profession cards v2 ──────────────────────────────────────────────────── */
.prof-card-v2 {
  position: relative;
  background: white;
  border: 2px solid #F1F5F9;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: all .3s;
  text-decoration: none;
}
.prof-card-v2:hover {
  border-color: var(--pc);
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 20px 40px color-mix(in srgb, var(--pc) 25%, transparent);
}
.prof-card-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--pl, #EFF6FF), white);
  opacity: 0;
  transition: opacity .3s;
}
.prof-card-v2:hover .prof-card-bg { opacity: 1; }
.prof-card-v2:hover .prof-card-bg {
  background: linear-gradient(135deg, var(--pc), color-mix(in srgb, var(--pc) 70%, black));
  opacity: 1;
}
.prof-emoji-wrap {
  font-size: 2.5rem;
  line-height: 1;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
}

/* ── Testimonials v2 ──────────────────────────────────────────────────────── */
.testimonial-card-v2 {
  background: white;
  border: 2px solid #F1F5F9;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all .3s;
}
.testimonial-card-v2:hover {
  border-color: color-mix(in srgb, var(--tc) 40%, transparent);
  box-shadow: 0 20px 50px color-mix(in srgb, var(--tc) 15%, transparent);
  transform: translateY(-4px);
}

/* ── Service cards — solid colour, white text ─────────────────────────────── */
.svc-card {
  position: relative;
  background: linear-gradient(135deg, var(--svc-bg) 0%, var(--svc-dark) 100%);
  border-radius: 24px;
  padding: 32px 28px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform .25s, box-shadow .25s;
  cursor: pointer;
}
.svc-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 28px 56px color-mix(in srgb, var(--svc-bg) 50%, transparent);
}
.svc-card > * { position: relative; z-index: 1; }

/* Large decorative circle in corner */
.svc-card::before {
  content: '';
  position: absolute;
  width: 180px; height: 180px;
  border-radius: 50%;
  background: rgba(255,255,255,0.08);
  top: -50px; right: -50px;
  pointer-events: none;
}
/* Small circle bottom-left */
.svc-card::after {
  content: '';
  position: absolute;
  width: 80px; height: 80px;
  border-radius: 50%;
  background: rgba(255,255,255,0.05);
  bottom: -20px; left: -20px;
  pointer-events: none;
}
.svc-icon-block {
  width: 64px; height: 64px;
  border-radius: 18px;
  background: rgba(255,255,255,0.2);
  border: 2px solid rgba(255,255,255,0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  transition: transform .25s;
  box-shadow: 0 4px 16px rgba(0,0,0,0.15);
}
.svc-card:hover .svc-icon-block { transform: scale(1.12) rotate(-6deg); }

/* ── Profession cards ─────────────────────────────────────────────────────── */
.prof-card {
  position: relative;
  background: var(--prof-light);
  border: 2px solid transparent;
  border-radius: 20px;
  padding: 24px 16px;
  text-align: center;
  overflow: hidden;
  transition: all .25s;
  display: flex; flex-direction: column; align-items: center;
}
.prof-card:hover {
  background: var(--prof-color);
  border-color: var(--prof-color);
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 20px 40px color-mix(in srgb, var(--prof-color) 30%, transparent);
}
.prof-icon {
  font-size: 2.5rem;
  margin-bottom: 10px;
  transition: transform .25s;
}
.prof-card:hover .prof-icon { transform: scale(1.2) rotate(-5deg); }

/* ── Step cards ───────────────────────────────────────────────────────────── */
.step-card {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px;
  padding: 28px;
  text-align: center;
  transition: all .25s;
}
.step-card:hover {
  background: rgba(255,255,255,0.1);
  transform: translateY(-4px);
}
.step-num {
  width: 56px; height: 56px;
  border-radius: 50%;
  background: var(--step-color);
  color: white;
  font-weight: 900;
  font-size: 1.25rem;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto;
  box-shadow: 0 8px 24px color-mix(in srgb, var(--step-color) 40%, transparent);
}

/* ── Testimonial cards ────────────────────────────────────────────────────── */
.testimonial-card {
  background: white;
  border: 1px solid #E2E8F0;
  border-radius: 20px;
  padding: 28px;
  display: flex; flex-direction: column;
  position: relative; overflow: hidden;
  transition: all .25s;
}
.testimonial-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.08); }
.testimonial-bar {
  position: absolute; top: 0; left: 0;
  width: 100%; height: 4px;
}

/* ── FAQ ──────────────────────────────────────────────────────────────────── */
.faq-item {
  background: white;
  border: 2px solid #E2E8F0;
  border-radius: 16px;
  overflow: hidden;
  transition: border-color .2s;
}
.faq-item:hover, .faq-open { border-color: #005EB8; }

.faq-enter-active, .faq-leave-active { transition: all .25s ease; }
.faq-enter-from, .faq-leave-to { opacity: 0; transform: translateY(-8px); }

/* ── Animations ───────────────────────────────────────────────────────────── */
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes planeAnim {
  0%, 100% { transform: translateX(0) rotate(0deg); }
  25%       { transform: translateX(10px) rotate(5deg); }
  75%       { transform: translateX(-10px) rotate(-5deg); }
}
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-16px); }
}

.animate-fade-in  { animation: fadeIn  .8s ease both; }
.animate-slide-up { animation: slideUp .8s ease both; }
.delay-100 { animation-delay: .1s; }
.delay-200 { animation-delay: .2s; }
.delay-300 { animation-delay: .3s; }
.plane-animate { display: inline-block; animation: planeAnim 3s ease-in-out infinite; }
.bounce-anim   { display: inline-block; animation: bounce 2s ease-in-out infinite; }
</style>
