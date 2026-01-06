<template>
  <div class="min-h-screen pb-10 px-5 bg-background-light dark:bg-background-dark">

    <!-- Main Content -->
    <main class="flex flex-col max-w-md mx-auto w-full pt-6 gap-6">
      <!-- Profile Stats / Counter -->
      <section>
        <div
          class="relative overflow-hidden rounded-xl bg-gradient-to-br from-card-dark to-[#151b26] border border-gray-800 p-5 shadow-lg"
        >
          <!-- Glow -->
          <div class="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>
          <div class="relative z-10 flex items-center justify-between">
            <div class="flex flex-col gap-1">
              <span class="text-white text-sm font-medium">Total Projects</span>
              <div class="flex items-baseline gap-2">
                <h2 class="text-4xl font-bold text-white tracking-tight">5</h2>
                <span
                  class="text-primary text-sm font-bold bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20"
                >
                  Active
                </span>
              </div>
            </div>
            <div
              class="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 text-primary"
            >
              <span class="material-symbols-outlined text-2xl">deployed_code</span>
            </div>
          </div>
          <div class="mt-4 w-full bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div
              class="bg-primary h-full rounded-full w-full shadow-[0_0_10px_rgba(13,89,242,0.5)]"
            ></div>
          </div>
          <p class="text-xs text-white mt-2 text-right">100% Completion Rate</p>
        </div>
      </section>

      <!-- Projects Showcase -->
      <section class="flex flex-col gap-6">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-bold text-white">Showcase</h3>
          <span class="text-xs text-white">Scroll for more</span>
        </div>

        <ProjectCard
          v-for="project in projects"
          :key="project.title"
          :title="project.title"
          :description="project.description"
          :image="project.image"
          :tags="project.tags"
          :buttonText="project.buttonText"
          :buttonIcon="project.buttonIcon"
          :isPrimary="project.isPrimary"
        />
      </section>

      <!-- Spacer for bottom nav -->
      <div class="h-10"></div>
    </main>

    <!-- Bottom Navigation -->
    <nav
      class="fixed bottom-0 left-0 w-full bg-background-light/90 pb-safe-area-inset-bottom z-50"
    >
      <div class="flex items-center justify-around max-w-md mx-auto h-16 px-2">
        <a
          href="#"
          class="flex flex-col items-center justify-center gap-1 w-16 h-full text-text-secondary hover:text-white transition-colors"
        >
          <span class="material-symbols-outlined text-2xl">home</span>
          <span class="text-[10px] font-medium">Home</span>
        </a>
        <a
          href="#"
          class="flex flex-col items-center justify-center gap-1 w-16 h-full text-primary relative"
        >
          <span class="material-symbols-outlined text-2xl">layers</span>
          <span class="text-[10px] font-medium">Projects</span>
          <div class="absolute top-1 w-8 h-1 bg-primary blur-[8px] rounded-full opacity-60"></div>
        </a>
        <a
          href="#"
          class="flex flex-col items-center justify-center gap-1 w-16 h-full text-text-secondary hover:text-white transition-colors"
        >
          <span class="material-symbols-outlined text-2xl">mail</span>
          <span class="text-[10px] font-medium">Contact</span>
        </a>
      </div>
    </nav>
  </div>
</template>

<script setup>
import ProjectCard from '../components/ProjectCard.vue'

// Project data
const projects = [
  {
    title: 'Student CRUD App',
    description: 'A robust database management system focusing on efficient student record handling and data integrity.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClpgek6p9xOB-ixtguP8HtbvJjb4i-AH-gk-vys5O7J6mOoxQdwxv4xBJzn71IYg2gurfSR1GT0ZuOK8yYY4CBoQhtG75FlM1Zl-M8L0kaGyZuF2wFPrMnaVGwgec7stklNm2g74uxDrOyN8HxgrOxanO2xInxTXcZgQYKkWKJKxV_YaJD6aovf0aiKUNcwnaRtIn5seJdyjcs0CNCMDSnJY2pc730iJWjt2TtoQ1OMoxlZBocVD44yvfr_SjdUJhTngrxLxfRLok',
    tags: ['Python', 'SQLite', 'Tkinter'],
    buttonText: 'View Source',
    buttonIcon: 'code',
    isPrimary: true,
  },
  {
    title: 'Hotel Management System',
    description: 'Comprehensive logic for booking, room assignment, and guest management workflows.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGduwJ5igNo3gg4-cjCODvOI7aPzkZ73s-snxtkyojHSs5qjdATKuQ5k_p12annFIsQxqYLPnkvYCzDOwgYB8hCPjH31E4_vAgEjzAZbTSQnoqoKStKS6EbxYufSewdDiR8ZUV4O8A2jmvwDnu3ZBbTvA0-ZgssIblknXQyQnvqfU-21Eny35uoKK1y2za9wig1enzr1qrMUAH-wa5_CTcNl0vlR8JY_dzAVzBPs93SPMLQkFfZW7ChtJVjGn-qasHuO1TIq1Khgg',
    tags: ['Python', 'Backend Logic'],
    buttonText: 'View Code',
    buttonIcon: 'code',
    isPrimary: false,
  },
  {
    title: 'YouTube Downloader GUI',
    description: 'Desktop application for downloading video content with format selection and progress tracking.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAurzsdlWUGndQe9xQW4OkF9zKxDjQ1nnVWvSdrzBI1XCFDrnpgNm26TuWwuNUfHxBh9e7-5ZT9iaxPiVFRi0kJ-puyiercZ5N9VKFp0-WoHbx7bviiH5tLhz8XhNLXckU_3yJ0K9wBZllO2iUWaZa586hFyDZnD6o9c9Noi3jDLOmkYK2WxUvj8_aSxSpeUMTZ08ndkTshxhHsYzKdtWsh4ED8IjHWjJdvI45bDmWTdfxiIcdUhz8kc65STwmjrfazvaxJxakjhU',
    tags: ['Python', 'GUI Automation'],
    buttonText: 'View Demo',
    buttonIcon: 'download',
    isPrimary: false,
  },
  {
    title: 'PyQt Video Editor',
    description: 'A functional video editing suite built with Python, featuring timeline manipulation and rendering.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnilyiz_kI0cg2FLPB4AD-_W7sqiK36PNEQ41VSk4ne455u4dwR2EgjTLYomD25ff5ynfnHFBpx0PxTlEKzpO6EmklzUU9BaJKe2ItC3a5Ld-yJKBaNTHx_UeZXH3ER8XOzTFZp_C_p1Z7Tl_3iDn2LkBG2QGYiyEpqq1jA-Szu-45-eb5ugTUZpI0-m_NBDgX1877hF5jai267GIwvnQFvMueZpq3SZnmfKBvVbdAVNx0Wr0eIOnqmFFghlZDzqY8vBM9eKv6uG4',
    tags: ['PyQt5', 'Multimedia'],
    buttonText: 'View Code',
    buttonIcon: 'movie_edit',
    isPrimary: false,
  },
  {
    title: 'E-commerce Frontend',
    description: 'Dynamic store interface powered by Google Sheets API as a headless CMS for easy product management.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDojTPmQ4tO1iWjDg-hdRM6sBi6kT43GCPSmfmbqmSWbdX-D-L0pj5Jb59b6HlTGZHbfwUjjPVIjkthkDsy-URtPqdmFi_8DL3J1iSVGAmRSniUvJcNMs53oNKax1fOsiAn5jCcv6hMFidcdVjRBhk-mZEhoaUT9WKNYjg4Z8cCIrkvJoyS5rnBMNcBU0xyinztpIj8bJ8UnafV8F384lXHA0wcIhmUmjVO2v2c6iQWyFDvtFXcMXhj4cFPruYISiQkZpHIB6Y6Nt0',
    tags: ['React', 'Google Sheets API', 'Tailwind'],
    buttonText: 'Live Demo',
    buttonIcon: 'rocket_launch',
    isPrimary: true,
  },
]
</script>