<template>
  <div
    class="group flex flex-col p-4 rounded-xl border border-border shadow-sm hover:border-primary/50 transition-all duration-300"
  >
    <div class="flex justify-between items-start mb-3">
      <div
        class="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold"
        :class="colorClass"
      >
        {{ displayName }}
      </div>
      <span v-if="verified" class="material-symbols-outlined text-text-muted text-[18px]">verified</span>
    </div>
    <p class="text-white text-base font-medium leading-normal">{{ name }}</p>
    <p class="text-text-muted text-xs mt-1">{{ level }}</p>
    <div class="w-full bg-surface-muted h-1 rounded-full mt-3 overflow-hidden">
      <div class="bg-primary h-full rounded-full" :style="{ width: `${progress}%` }"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: String,
  level: String,
  progress: Number,
  color: String,
  verified: Boolean,
})

const displayName = computed(() => {
  if (props.name === 'Python') return 'PY'
  return props.name.toUpperCase() // or keep as-is
})

const colorClass = computed(() => {
  const map = {
    blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    red: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
    yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
  }
  return map[props.color] || 'bg-surface-muted text-text-muted'
})
</script>