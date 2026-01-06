<template>
  <div
    class="flex items-center gap-4 p-4 rounded-xl border border-border shadow-sm"
  >
    <div class="w-12 h-12 bg-surface-muted rounded-lg flex items-center justify-center">
      <span class="material-symbols-outlined text-[24px]" :class="color">{{ icon }}</span>
    </div>
    <div class="flex-1">
      <div class="flex justify-between">
        <h4 class="text-white font-medium">{{ name }}</h4>
        <span class="text-xs text-text-muted bg-surface-muted px-2 py-1 rounded">{{ type }}</span>
      </div>
      <p class="text-text-muted text-sm mt-1">{{ desc }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  name: String,
  type: String,
  desc: String,
  icon: String,
  color: String,
})
</script>