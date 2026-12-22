<template>
  <div class="space-y-4">
    <div class="custom-scrollbar max-h-[400px] space-y-4 overflow-y-auto pe-2">
      <div
        v-for="(p, idx) in rows"
        :key="idx"
        class="group relative space-y-3 rounded-xl border border-slate-100 p-4 dark:border-slate-800"
      >
        <button
          type="button"
          aria-label="Remove property"
          class="absolute end-2 top-2 p-1 text-rose-500 opacity-0 transition-opacity group-hover:opacity-100"
          @click="rows.splice(idx, 1)"
        >
          <Trash2 class="h-4 w-4" />
        </button>
        <div class="mt-3 grid grid-cols-2 gap-3">
          <div>
            <label
              :for="`${formId}-${idx}-name`"
              class="mb-1 block text-[10px] font-bold tracking-widest text-slate-400 uppercase"
              >Name</label
            >
            <input
              :id="`${formId}-${idx}-name`"
              v-model="p.name"
              class="w-full rounded border px-3 py-1.5 text-xs dark:bg-slate-900"
            />
          </div>
          <div>
            <label
              :for="`${formId}-${idx}-type`"
              class="mb-1 block text-[10px] font-bold tracking-widest text-slate-400 uppercase"
              >Type</label
            >
            <select
              :id="`${formId}-${idx}-type`"
              v-model="p.type"
              class="w-full rounded border px-3 py-1.5 text-xs dark:bg-slate-900"
            >
              <option v-for="t in TYPES" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label
              :for="`${formId}-${idx}-default`"
              class="mb-1 block text-[10px] font-bold tracking-widest text-slate-400 uppercase"
              >Default</label
            >
            <input
              :id="`${formId}-${idx}-default`"
              v-model="p.default"
              class="w-full rounded border px-3 py-1.5 text-xs dark:bg-slate-900"
            />
          </div>
          <div class="flex items-end pb-1.5">
            <label
              :for="`${formId}-${idx}-required`"
              class="flex cursor-pointer items-center gap-2"
            >
              <input
                :id="`${formId}-${idx}-required`"
                v-model="p.required"
                type="checkbox"
                class="text-primary-600 focus:ring-primary-500 rounded border-slate-300"
              />
              <span class="text-xs font-medium text-slate-600 dark:text-slate-400">Required</span>
            </label>
          </div>
        </div>
        <div>
          <label
            :for="`${formId}-${idx}-description`"
            class="mb-1 block text-[10px] font-bold tracking-widest text-slate-400 uppercase"
            >Description</label
          >
          <textarea
            :id="`${formId}-${idx}-description`"
            v-model="p.description"
            class="h-16 w-full rounded border px-3 py-1.5 text-xs dark:bg-slate-900"
          />
        </div>
      </div>
    </div>
    <button
      type="button"
      class="text-primary-600 bg-primary-50 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold"
      @click="addProp"
    >
      <Plus class="h-3 w-3" /> Add Property
    </button>
    <WizardActions
      label="Insert Table"
      @confirm="emit('insert', `\n\`\`\`props\n${JSON.stringify(rows, null, 2)}\n\`\`\`\n`)"
      @cancel="emit('cancel')"
    />
  </div>
</template>

<script setup lang="ts">
  import { ref, useId } from 'vue';
  import { Plus, Trash2 } from 'lucide-vue-next';
  import WizardActions from './WizardActions.vue';

  const emit = defineEmits<{ insert: [markdown: string]; cancel: [] }>();

  const TYPES = ['string', 'number', 'boolean', 'object', 'array', 'function'];

  const formId = useId();
  const rows = ref([
    {
      name: 'propName',
      type: 'string',
      default: "''",
      description: 'A description',
      required: false,
    },
  ]);

  const addProp = () => {
    rows.value.push({
      name: 'newProp',
      type: 'string',
      default: "''",
      description: '',
      required: false,
    });
  };
</script>
