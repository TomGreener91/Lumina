<template>
  <footer
    class="flex-none border-t border-slate-200 bg-white text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
  >
    <div
      class="mx-auto flex max-w-[1920px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8"
    >
      <span class="font-mono">Lumina v{{ currentVersion }}</span>

      <button
        v-if="updateAvailable && latestRelease"
        type="button"
        class="text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-500/10 inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium transition-colors"
        @click="isModalOpen = true"
      >
        <ArrowUpCircle class="h-3.5 w-3.5" />
        <span>Update available: v{{ latestRelease.version }}</span>
      </button>
    </div>

    <div
      v-if="isModalOpen && latestRelease"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lumina-update-title"
    >
      <div
        class="w-full max-w-md space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <h2
              id="lumina-update-title"
              class="text-base font-semibold text-slate-900 dark:text-white"
            >
              New version available
            </h2>
            <p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              v{{ latestRelease.version }} is out (running v{{ currentVersion }})
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            class="rounded-md p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            @click="isModalOpen = false"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <p class="text-sm text-slate-600 dark:text-slate-300">
          A newer release of Lumina is available. Contact your repository owner or administrator if
          you would like this instance updated.
        </p>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          <a
            :href="latestRelease.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ExternalLink class="h-3.5 w-3.5" />
            <span>View release notes</span>
          </a>

          <button
            type="button"
            class="bg-brand-600 hover:bg-brand-700 rounded-md px-3 py-1.5 text-sm font-medium text-white"
            @click="dismiss"
          >
            Dismiss for v{{ latestRelease.version }}
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { ArrowUpCircle, ExternalLink, X } from 'lucide-vue-next';
  import { useLatestRelease } from '@/composables/useLatestRelease';

  const { currentVersion, latestRelease, updateAvailable, dismissUpdate } = useLatestRelease();
  const isModalOpen = ref(false);

  const dismiss = () => {
    dismissUpdate();
    isModalOpen.value = false;
  };
</script>
