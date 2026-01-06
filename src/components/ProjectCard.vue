<template>
  <article
    class="group relative flex flex-col overflow-hidden rounded-xl bg-card-dark border border-gray-800 shadow-md hover:shadow-xl hover:border-primary/50 transition-all duration-300"
  >
    <div
      class="h-48 w-[385px] bg-cover bg-center relative"
      :style="{ backgroundImage: `url(${image})` }"
    >
      <div class="absolute inset-0 bg-gradient-to-tr from-card-dark to-transparent opacity-90"></div>
      <div class="absolute bottom-4 left-4 right-4">
        <h3
          class="text-white text-xl font-bold leading-tight mb-1 group-hover:text-primary transition-colors"
        >
          {{ title }}
        </h3>
        <p class="text-text-secondary text-sm line-clamp-2">{{ description }}</p>
      </div>
    </div>
    <div class="p-4 pt-2 flex flex-col gap-4">
      <!-- Tags -->
      <div class="flex flex-wrap gap-2">
        <span
          v-for="tag in tags"
          :key="tag"
          class="flex items-center justify-center px-2.5 py-1 rounded bg-gray-800 border border-gray-700 text-xs font-medium text-gray-300"
        >
          {{ tag }}
        </span>
      </div>
      <!-- Button -->
      <button
        class="w-full mt-auto cursor-pointer flex items-center justify-center gap-2 rounded-lg h-10 text-sm font-bold transition-colors"
        :class="{
          'bg-primary hover:bg-blue-600 text-white shadow-[0_4px_12px_rgba(13,89,242,0.3)]': isPrimary,
          'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700': !isPrimary,
        }"
      >
        <span class="material-symbols-outlined text-[18px]">{{ buttonIcon }}</span>
        <span>{{ buttonText }}</span>
      </button>
    </div>
  </article>
</template>

<script setup>
defineProps({
  title: String,
  description: String,
  image: String,
  tags: Array,
  buttonText: String,
  buttonIcon: String,
  isPrimary: Boolean,
})
</script>