<template>
  <!-- Main Content -->
  <main class="flex-1 w-full max-w-md mx-auto flex flex-col px-6 pb-32 pt-6 gap-8 bg-background-light dark:bg-background-dark">
    <div class="pb-2">
      <h1 class="text-white tracking-tight text-[32px] font-bold leading-tight text-left">About Me</h1>
    </div>
    <!-- Bio Card -->
    <div
      class="bg-surface-muted border border-border backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
    >
      <h2
        class="text-2xl font-bold leading-tight mb-4 bg-clip-text text-transparent bg-gradient-to-tr from-text to-text-muted dark:from-white dark:to-surface-muted"
      >
        Building the Future, One System at a Time.
      </h2>
      <p class="text-text-muted text-base leading-relaxed">
        I'm a developer driven by the intersection of complex problems and elegant solutions. My philosophy,
        <span class="text-primary font-semibold">PhathTech</span>, is about turning abstract concepts into
        robust, real-world systems through quality code and persistent innovation.
      </p>
    </div>

    <!-- Core Values -->
    <div>
      <h3 class="text-sm font-bold uppercase tracking-wider text-text-muted mb-3 px-1">
        Core Values
      </h3>
      <div class="grid grid-cols-2 gap-4">
        <CoreValueCard
          icon="school"
          title="Quality Learning"
          desc="Continuous growth"
        />
        <CoreValueCard
          icon="architecture"
          title="Real Systems"
          desc="Robust architecture"
        />
        <CoreValueCard
          icon="lightbulb"
          title="Innovation"
          desc="Forward thinking"
        />
        <CoreValueCard
          icon="favorite"
          title="Passion"
          desc="Driven by code"
        />
      </div>
    </div>

    <!-- Technologies (horizontal scroll) -->
    <div>
      <h3 class="text-sm font-bold uppercase tracking-wider text-text-muted mb-3 px-1">
        Technologies
      </h3>
      <div class="flex gap-3 overflow-x-auto hide-scrollbar py-1">
        <span
          v-for="tech in technologies"
          :key="tech"
          class="px-4 py-2 rounded-lg border border-border text-text-muted text-sm font-medium whitespace-nowrap hover:bg-primary hover:text-white transition-colors duration-300 cursor-pointer"
        >
          {{ tech }}
        </span>
      </div>
    </div>
  </main>
</template>

<script setup>
import CoreValueCard from '../components/CoreValueCard.vue'

const technologies = [
  'Swift',
  'React Native',
  'Python',
  'TypeScript',
  'Node.js',
  'Docker',
  'Vue.js',
  'Tailwind CSS',
]
</script>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}
</style>
