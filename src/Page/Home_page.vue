<template>
    <main class="relative z-10 flex-1 flex flex-col items-center pt-6 pb-24 overflow-y-auto no-scrollbar bg-background-light dark:bg-background-dark">
      <!-- Profile Header -->
      <div class="flex w-full flex-col gap-6 items-center px-6">
        <div class="relative group">
          <div
            class="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-purple-500 blur-md opacity-40 group-hover:opacity-60 transition-opacity"
          ></div>
            <div
            class="relative bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 border-4 border-background-dark shadow-xl"
            :style="{ backgroundImage: `url(${profileImage})` }"
            ></div>
          <div
            class="absolute bottom-1 right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-background-dark"
          ></div>
        </div>

        <div class="flex flex-col items-center justify-center gap-2 max-w-[280px]">
          <h1
            class="text-3xl font-bold leading-tight tracking-tight text-center text-slate-900 dark:text-white"
          >
            Phang Viphath
          </h1>
          <div
            class="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium tracking-wide"
          >
            Software Developer
          </div>
          <p
            class="text-slate-500 dark:text-slate-400 text-base font-normal leading-relaxed text-center mt-2"
          >
            Crafting high-quality software solutions and constantly evolving through code.
          </p>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-3 gap-4 w-full px-6 mt-8 mb-2">
        <div
          class="flex flex-col items-center p-3 bg-white/5 border border-white/5 rounded-xl backdrop-blur-sm"
        >
          <span class="text-primary font-bold text-lg">3+</span>
          <span class="text-xs text-slate-400">Years Exp.</span>
        </div>
        <div
          class="flex flex-col items-center p-3 bg-white/5 border border-white/5 rounded-xl backdrop-blur-sm"
        >
          <span class="text-primary font-bold text-lg">24</span>
          <span class="text-xs text-slate-400">Projects</span>
        </div>
        <div
          class="flex flex-col items-center p-3 bg-white/5 border border-white/5 rounded-xl backdrop-blur-sm"
        >
          <span class="text-primary font-bold text-lg">100%</span>
          <span class="text-xs text-slate-400">Commitment</span>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="w-full flex flex-col gap-3 px-6 py-6">
        <button
          class="group flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary hover:bg-blue-600 transition-all text-white gap-3 shadow-lg shadow-primary/25 active:scale-[0.98]"
        >
          <span class="material-symbols-outlined text-[24px] group-hover:scale-110 transition-transform"
            >folder_open</span
          >
          <span class="text-base font-bold tracking-wide">View Projects</span>
        </button>

        <button
          class="group flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-[#1e293b] hover:bg-[#283549] border border-white/5 transition-all text-white gap-3 active:scale-[0.98]"
        >
          <span
            class="material-symbols-outlined text-[24px] text-slate-400 group-hover:text-white transition-colors"
            >download</span
          >
          <span class="text-base font-bold tracking-wide">Download CV</span>
        </button>

        <button
          class="group flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-transparent hover:bg-white/5 transition-all text-slate-300 hover:text-white gap-3 border border-dashed border-slate-700 active:scale-[0.98]"
        >
          <span class="material-symbols-outlined text-[24px]">code</span>
          <span class="text-base font-bold tracking-wide">GitHub Profile</span>
        </button>
      </div>
    </main>
</template>

<script setup>
import profileImage from '../assets/profile.jpg';
</script>