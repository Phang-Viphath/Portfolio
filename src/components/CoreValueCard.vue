<template>
  <div
    class="flex flex-col gap-3 rounded-xl border border-border p-4 hover:border-primary/50 transition-colors group"
  >
    <div
      class="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors"
    >
      <span class="material-symbols-outlined text-[24px]">{{ icon }}</span>
    </div>
    <div>
      <h4 class="text-sm font-bold leading-tight text-text-muted">{{ title }}</h4>
      <p class="text-xs text-text-muted mt-1">{{ desc }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  icon: String,
  title: String,
  desc: String,
})
</script>