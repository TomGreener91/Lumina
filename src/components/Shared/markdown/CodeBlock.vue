<template>
  <div
    class="group relative my-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-lg"
  >
    <div
      class="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/60 px-4 py-2"
    >
      <span
        class="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase select-none"
      >
        {{ language || 'code' }}
      </span>
      <button
        type="button"
        :aria-label="copied ? 'Copied to clipboard' : 'Copy code to clipboard'"
        class="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all"
        :class="
          copied
            ? 'border border-emerald-500/30 bg-emerald-500/15 text-emerald-400'
            : 'border border-slate-700/70 bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
        "
        @click="handleCopy"
      >
        <Check v-if="copied" class="h-3.5 w-3.5" />
        <Copy v-else class="h-3.5 w-3.5" />
        <span>{{ copied ? 'Copied' : 'Copy' }}</span>
      </button>
    </div>
    <pre
      class="custom-scrollbar overflow-x-auto p-5"
    ><code class="block font-mono text-sm leading-relaxed text-slate-300">{{ content }}</code></pre>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { Check, Copy } from 'lucide-vue-next';

  const props = defineProps<{ content: string; language?: string }>();

  const copied = ref(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(props.content);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = props.content;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    copied.value = true;
    window.setTimeout(() => (copied.value = false), 2000);
  };
</script>
