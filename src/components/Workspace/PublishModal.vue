<template>
  <div
    v-if="isOpen"
    class="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm duration-200"
  >
    <div
      class="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
    >
      <div
        class="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/30"
      >
        <div class="flex items-center gap-2">
          <GitPullRequest class="text-brand-600 h-5 w-5" />
          <h3 class="font-bold text-slate-800 dark:text-white">Workspace Staging Area</h3>
        </div>
        <button
          type="button"
          aria-label="Close"
          :disabled="workspace.isPublishing"
          class="text-slate-400 hover:text-slate-600 disabled:opacity-50"
          @click="emit('close')"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <div class="flex flex-1 flex-col gap-6 overflow-y-auto p-6">
        <div
          v-if="publishError"
          class="rounded-lg border border-red-100 bg-red-50 p-4 text-sm text-red-600"
        >
          {{ publishError }}
        </div>
        <div
          v-if="isDemoMode && !publishSuccess"
          class="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-300"
        >
          <Info class="mt-0.5 h-4 w-4 shrink-0" />
          <span
            >Demo Mode is active. You can edit and stage changes, but publishing is simulated and
            will not create a GitHub pull request.</span
          >
        </div>
        <div
          v-if="publishSuccess"
          class="flex flex-col items-center justify-center space-y-4 py-8 text-center"
        >
          <div
            class="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600"
          >
            <CheckCircle2 class="h-8 w-8" />
          </div>
          <h2 class="text-xl font-bold text-slate-800 dark:text-white">
            {{ isSimulated ? 'Demo Mode — Publish Simulated' : 'Publish Successful!' }}
          </h2>
          <p class="text-slate-600 dark:text-slate-400">
            {{
              isSimulated
                ? 'In live production, this would submit a pull request to GitHub with your staged changes.'
                : 'Your combined pull request has been created on GitHub.'
            }}
          </p>
          <a
            v-if="!isSimulated && prUrl"
            :href="prUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="text-brand-600 mt-2 inline-block font-semibold hover:underline"
          >
            View Pull Request on GitHub
          </a>
        </div>
        <template v-else>
          <div>
            <h4
              class="mb-3 flex items-center justify-between text-sm font-bold text-slate-800 dark:text-white"
            >
              <span>Pending Changes ({{ workspace.stagedChanges.length }})</span>
              <button
                type="button"
                class="text-xs font-normal text-red-500 hover:underline"
                @click="workspace.clearStaging()"
              >
                Clear All
              </button>
            </h4>
            <div
              v-if="workspace.stagedChanges.length === 0"
              class="rounded-lg bg-slate-50 p-4 text-center text-sm text-slate-500 dark:bg-slate-800/50"
            >
              No pending changes.
            </div>
            <ul
              v-else
              class="max-h-64 divide-y divide-slate-100 overflow-y-auto rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-800"
            >
              <li
                v-for="change in workspace.stagedChanges"
                :key="change.id"
                class="group flex items-center justify-between p-3 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <div class="flex flex-col">
                  <span class="font-semibold text-slate-800 dark:text-slate-200">
                    {{ change.type.replace('_', ' ') }}
                  </span>
                  <span class="mt-0.5 font-mono text-xs text-slate-500">
                    {{ change.path }} {{ change.newPath ? ` ➔ ${change.newPath}` : '' }}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Remove change"
                  class="text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 hover:text-red-500"
                  @click="workspace.removeStagedChange(change.id)"
                >
                  <X class="h-4 w-4" />
                </button>
              </li>
            </ul>
          </div>

          <div
            v-if="workspace.stagedChanges.length > 0"
            class="space-y-4 border-t border-slate-200 pt-4 dark:border-slate-800"
          >
            <div>
              <label
                :for="messageId"
                class="mb-1.5 block text-xs font-bold tracking-widest text-slate-500 uppercase"
                >Commit Message</label
              >
              <textarea
                :id="messageId"
                v-model="commitMessage"
                :disabled="workspace.isPublishing"
                placeholder="Briefly describe your bulk changes..."
                class="focus:border-brand-500 h-20 w-full resize-none rounded-lg border px-4 py-2 text-sm outline-none disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>
        </template>
      </div>

      <div
        v-if="!publishSuccess"
        class="flex justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/30"
      >
        <button
          type="button"
          :disabled="workspace.isPublishing"
          class="px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 disabled:opacity-50"
          @click="emit('close')"
        >
          Continue Editing
        </button>
        <button
          type="button"
          :disabled="workspace.isPublishing || workspace.stagedChanges.length === 0"
          class="bg-brand-600 hover:bg-brand-700 flex items-center gap-2 rounded-lg px-6 py-2 text-sm font-bold text-white shadow-sm transition-all disabled:opacity-50"
          @click="handlePublish"
        >
          <Loader2 v-if="workspace.isPublishing" class="h-4 w-4 animate-spin" />
          Publish to GitHub
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, useId } from 'vue';
  import { CheckCircle2, GitPullRequest, Info, Loader2, X } from 'lucide-vue-next';
  import { useAuthStore } from '@/stores/auth.store';
  import { useWorkspaceStore } from '@/stores/workspace.store';
  import { errorMessage } from '@/utils/errors';
  import { logger } from '@/utils/logger';

  defineProps<{ isOpen: boolean }>();
  const emit = defineEmits<{ close: [] }>();

  const auth = useAuthStore();
  const workspace = useWorkspaceStore();
  const messageId = useId();
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

  const commitMessage = ref('Workspace structure update');
  const publishError = ref('');
  const publishSuccess = ref(false);
  const isSimulated = ref(false);
  const prUrl = ref('');

  const handlePublish = async () => {
    publishError.value = '';
    try {
      const res = await workspace.publishAll(
        commitMessage.value,
        auth.user?.email || 'Authenticated User',
      );
      if (res?.simulated) isSimulated.value = true;
      else if (res?.prUrl) prUrl.value = res.prUrl;
      publishSuccess.value = true;
    } catch (e) {
      logger.error('Publish failed', e);
      publishError.value = errorMessage(e, 'Failed to publish changes');
    }
  };
</script>
