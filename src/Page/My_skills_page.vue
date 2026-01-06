<template>
  <div class="relative flex min-h-screen w-full flex-col mx-auto max-w-md shadow-2xlborder-x border-border bg-background-light dark:bg-background-dark">

    <!-- Headline -->
    <div class="px-4 pt-5 pb-2">
      <h1 class="text-white tracking-tight text-[32px] font-bold leading-tight text-left">My Skills</h1>
      <p class="text-white text-base font-normal leading-normal pt-2">Tech Stack & Tools</p>
    </div>

    <!-- Programming Languages -->
    <section class="flex flex-col px-4 pt-6 pb-2">
      <div class="flex items-center justify-between pb-4">
        <h3 class="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Programming Languages</h3>
        <span class="material-symbols-outlined text-primary text-[20px]">code</span>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <SkillCard
          v-for="skill in programmingLanguages"
          :key="skill.name"
          :name="skill.name"
          :level="skill.level"
          :progress="skill.progress"
          :color="skill.color"
          :verified="skill.verified"
        />
      </div>
    </section>

    <!-- Frontend -->
    <section class="flex flex-col px-4 pt-6 pb-2">
      <div class="flex items-center justify-between pb-4">
        <h3 class="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Frontend</h3>
        <span class="material-symbols-outlined text-primary text-[20px]">web</span>
      </div>
      <div class="grid grid-cols-4 gap-3">
        <FrontendIcon
          v-for="item in frontendItems"
          :key="item.name"
          :name="item.name"
          :icon="item.icon"
          :text="item.text"
          :color="item.color"
        />
      </div>
    </section>

    <!-- Backend & Database -->
    <section class="flex flex-col px-4 pt-6 pb-2">
      <div class="flex items-center justify-between pb-4">
        <h3 class="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Backend & Database</h3>
        <span class="material-symbols-outlined text-primary text-[20px]">database</span>
      </div>
      <div class="flex flex-col gap-3">
        <BackendItem
          v-for="item in backendItems"
          :key="item.name"
          :name="item.name"
          :type="item.type"
          :desc="item.desc"
          :icon="item.icon"
          :color="item.color"
        />
      </div>
    </section>

    <!-- Spacer for bottom nav -->
    <div class="h-20 bg-transparent"></div>

    <!-- Bottom Navigation -->
    <nav
      class="fixed bottom-0 w-full max-w-md mx-auto bg-nav-bg border-t border-border p-4 pb-6 flex justify-around backdrop-blur-lg bg-opacity-95"
    >
      <div class="flex flex-col items-center gap-1 text-white">
        <span class="material-symbols-outlined">home</span>
      </div>
      <div class="flex flex-col items-center gap-1 text-primary">
        <span class="material-symbols-outlined fill">code</span>
      </div>
      <div class="flex flex-col items-center gap-1 text-white">
        <span class="material-symbols-outlined">folder</span>
      </div>
      <div class="flex flex-col items-center gap-1 text-white">
        <span class="material-symbols-outlined">person</span>
      </div>
    </nav>
  </div>
</template>

<script setup>
import SkillCard from '../components/SkillCard.vue'
import FrontendIcon from '../components/FrontendIcon.vue'
import BackendItem from '../components/BackendItem.vue'

// Data - Programming Languages
const programmingLanguages = [
  { name: 'C++', level: 'Advanced', progress: 90, color: 'blue', verified: true },
  { name: 'C#',  level: 'Intermediate', progress: 60, color: 'purple', verified: true },
  { name: 'Java', level: 'Advanced', progress: 85, color: 'red', verified: true },
  { name: 'Python', level: 'Intermediate', progress: 65, color: 'yellow', verified: true },
]

// Data - Frontend icons
const frontendItems = [
  { name: 'HTML5', icon: 'html', color: 'text-orange-500' },
  { name: 'CSS3', icon: 'css', color: 'text-blue-500' },
  { name: 'Bootstrap', icon: null, text: 'B', color: 'text-purple-600' },
  { name: 'Tailwind', icon: 'waves', color: 'text-teal-400' },
  { name: 'Vite', icon: 'bolt', color: 'text-yellow-400' },
  { name: 'Vue', icon: null, text: 'VUE', color: 'text-green-500' },
  { name: 'JS', icon: 'javascript', color: 'text-yellow-500' },
  { name: 'React', icon: 'science', color: 'text-cyan-400' },
]

// Backend items
const backendItems = [
  { name: 'Laravel', type: 'Framework', desc: 'PHP Web Application Framework', icon: 'api', color: 'red-600 dark:text-red-400' },
  { name: 'MySQL', type: 'Database', desc: 'Relational Database Management', icon: 'table_chart', color: 'blue-600 dark:text-blue-400' },
]
</script>