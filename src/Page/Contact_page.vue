<template>
    <!-- Main Content -->
    <main class="flex-1 flex flex-col px-5 py-6 gap-6 bg-background-light dark:bg-background-dark">
      <!-- Headline -->
      <div class="space-y-2">
        <h1 class="text-slate-900 dark:text-white text-[32px] font-bold leading-tight tracking-tight">
          Let's Connect
        </h1>
        <p class="text-slate-500 dark:text-gray-400 text-base font-normal leading-relaxed">
          I'm open for new opportunities and collaborations. Feel free to drop me a line.
        </p>
      </div>

      <!-- Contact Form -->
      <form class="flex flex-col gap-5 mt-2" @submit.prevent="handleSubmit">
        <!-- Email -->
        <div class="flex flex-col gap-2">
          <label class="text-slate-700 dark:text-gray-300 text-xs font-bold uppercase tracking-wider" for="email">
            Your Email
          </label>
          <div class="relative group">
            <input
              id="email"
              v-model="form.email"
              type="email"
              placeholder="your@email.com"
              required
              class="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white bg-white dark:bg-[#1b1f27] border border-gray-300 dark:border-[#3b4354] focus:border-primary focus:ring-1 focus:ring-primary h-14 placeholder:text-gray-400 dark:placeholder:text-[#9ca6ba] p-[15px] text-base font-normal leading-normal transition-all"
            />
            <span
              class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none group-focus-within:text-primary transition-colors"
            >
              mail
            </span>
          </div>
        </div>

        <!-- Subject -->
        <div class="flex flex-col gap-2">
          <label class="text-slate-700 dark:text-gray-300 text-xs font-bold uppercase tracking-wider" for="subject">
            Subject
          </label>
          <div class="relative group">
            <input
              id="subject"
              v-model="form.subject"
              type="text"
              placeholder="Project Inquiry"
              required
              class="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white bg-white dark:bg-[#1b1f27] border border-gray-300 dark:border-[#3b4354] focus:border-primary focus:ring-1 focus:ring-primary h-14 placeholder:text-gray-400 dark:placeholder:text-[#9ca6ba] p-[15px] text-base font-normal leading-normal transition-all"
            />
            <span
              class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none group-focus-within:text-primary transition-colors"
            >
              tag
            </span>
          </div>
        </div>

        <!-- Message -->
        <div class="flex flex-col gap-2">
          <label class="text-slate-700 dark:text-gray-300 text-xs font-bold uppercase tracking-wider" for="message">
            Message
          </label>
          <textarea
            id="message"
            v-model="form.message"
            placeholder="Tell me about your project..."
            rows="4"
            required
            class="form-textarea flex w-full min-w-0 resize-none rounded-lg text-slate-900 dark:text-white bg-white dark:bg-[#1b1f27] border border-gray-300 dark:border-[#3b4354] focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-gray-400 dark:placeholder:text-[#9ca6ba] p-[15px] text-base font-normal leading-normal transition-all"
          ></textarea>
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 px-4 text-base font-bold text-white shadow-lg shadow-primary/25 hover:bg-blue-600 hover:shadow-primary/40 active:scale-[0.98] transition-all duration-200"
        >
          <span>Send Message</span>
          <span class="material-symbols-outlined text-xl">send</span>
        </button>
      </form>

      <!-- Divider -->
      <div class="relative flex items-center py-4 mt-2">
        <div class="flex-grow border-t border-gray-300 dark:border-gray-800"></div>
        <span class="flex-shrink-0 mx-4 text-gray-500 dark:text-gray-400 text-sm">or find me on</span>
        <div class="flex-grow border-t border-gray-300 dark:border-gray-800"></div>
      </div>

      <!-- Social Links -->
      <div class="flex justify-center gap-6 pb-20">
        <!-- GitHub -->
        <a
          href="https://github.com/Phang-Viphath"
          class="group flex items-center justify-center size-14 rounded-full bg-white dark:bg-[#1b1f27] border border-gray-200 dark:border-[#3b4354] hover:border-primary dark:hover:border-primary hover:bg-gray-50 dark:hover:bg-[#252a35] transition-all duration-300 shadow-sm"
        >
          <svg
            class="size-6 fill-slate-700 dark:fill-white group-hover:fill-primary transition-colors"
            viewBox="0 0 24 24"
            xmlns="https://github.com/Phang-Viphath"
          >
            <path
              d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
            ></path>
          </svg>
        </a>

        <!-- Telegram -->
        <a
          href="https://t.me/PHANG_VIPHATH"
          class="group flex items-center justify-center size-14 rounded-full bg-white dark:bg-[#1b1f27] border border-gray-200 dark:border-[#3b4354] hover:border-primary dark:hover:border-primary hover:bg-gray-50 dark:hover:bg-[#252a35] transition-all duration-300 shadow-sm"
        >
          <svg
            class="size-6 fill-slate-700 dark:fill-white group-hover:fill-primary transition-colors"
            viewBox="0 0 24 24"
            xmlns="https://t.me/PHANG_VIPHATH"
          >
            <path
              d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 11.944 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
            ></path>
          </svg>
        </a>

        <!-- Facebook -->
        <a
          href="https://web.facebook.com/profile.php?id=61582448492256"
          class="group flex items-center justify-center size-14 rounded-full bg-white dark:bg-[#1b1f27] border border-gray-200 dark:border-[#3b4354] hover:border-primary dark:hover:border-primary hover:bg-gray-50 dark:hover:bg-[#252a35] transition-all duration-300 shadow-sm"
        >
          <svg
            class="size-6 fill-slate-700 dark:fill-white group-hover:fill-primary transition-colors"
            viewBox="0 0 24 24"
            xmlns="https://web.facebook.com/profile.php?id=61582448492256"
          >
            <path
              d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.797 1.603-2.797 2.87v1.101h3.741v3.667h-3.741v7.98h-5.018z"
            ></path>
          </svg>
        </a>
      </div>
    </main>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  email: '',
  subject: '',
  message: '',
})

const handleSubmit = () => {
  // For now just log – you can integrate with Formspree, EmailJS, backend API, etc.
  console.log('Form submitted:', form)
  alert('Message sent! (Demo – add real backend integration)')
  // Reset form
  form.email = ''
  form.subject = ''
  form.message = ''
}
</script>

<style scoped>
/* Optional: extra form focus styles if needed */
input:focus,
textarea:focus {
  outline: none;
}
</style>