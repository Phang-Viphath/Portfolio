<template>
  <div class="flex flex-col items-center gap-2 pb-2 group">
    <div class="w-14 h-14 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:scale-110 transition-all duration-300 shadow-sm">
      <span v-if="icon" class="material-symbols-outlined text-[28px]" :class="color">{{ icon }}</span>
      <div v-else class="font-bold text-xs" :class="color">{{ text }}</div>
    </div>
    <p class="text-text-muted text-[11px] font-medium text-center">{{ name }}</p>
  </div>
</template>

<script setup>
defineProps({
  name: String,
  icon: String,
  text: String,
  color: String,
})
</script>