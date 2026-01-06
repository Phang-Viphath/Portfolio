<template>
  <div
    class="relative flex min-h-screen w-full flex-col mx-auto max-w-md shadow-2xl overflow-hidden bg-background-light dark:bg-background-dark">
    <!-- Background Gradient Effect -->
    <div
      class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/10 blur-[100px] rounded-full pointer-events-none z-0"
    ></div>

    <!-- Top App Bar -->
    <!-- <header class="relative z-10 flex items-center justify-between p-5 pb-2">
      <div
        class="flex items-center justify-center size-10 rounded-lg bg-white/5 border border-white/10 text-white shadow-sm"
      >
        <span class="material-symbols-outlined text-[24px]">terminal</span>
      </div>
      <button
        class="flex items-center justify-center size-10 rounded-lg bg-transparent text-white hover:bg-white/5 transition-colors"
      >
        <span class="material-symbols-outlined text-[24px]">settings</span>
      </button>
    </header> -->

    <!-- Main Content -->
    <main class="items-center overflow-y-auto no-scrollbar">
      <RouterView />
    </main>

    <!-- Bottom Navigation -->
    <nav
      class="fixed bottom-0 left-0 right-0 z-50 bg-[#111318]/90 backdrop-blur-md border-t border-white/10 pb-safe mx-auto max-w-md"
    >
      <div class="flex justify-around items-center h-16 px-2">
        <RouterLink
          v-for="item in navItems"
          :key="item.name"
          :to="item.to"
          class="flex flex-col items-center justify-center w-full h-full gap-1 transition-colors"
          :class="isActiveRoute(item.to) ? 'text-primary' : 'text-slate-500 hover:text-slate-300'"
        >
          <span class="material-symbols-outlined text-[24px]" :class="{ 'filled': isActiveRoute(item.to) }">
            {{ item.icon }}
          </span>
          <span class="text-[10px] font-medium">{{ item.name }}</span>
        </RouterLink>
      </div>
    </nav>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
const route = useRoute();

const navItems = [
  { name: 'Home', to: '/home', icon: 'home' },
  { name: 'About', to: '/about', icon: 'person' },
  { name: 'Skills', to: '/skills', icon: 'bolt' },
  { name: 'Projects', to: '/projects', icon: 'layers' },
  { name: 'Contact', to: '/contact', icon: 'mail' },
];

const isActiveRoute = (path) => route.path === path;
</script>