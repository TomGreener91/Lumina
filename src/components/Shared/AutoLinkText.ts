import { computed, defineComponent, h } from 'vue';
import { RouterLink } from 'vue-router';
import { glossaryTerms } from '@data/glossary';
import { useDocsStore } from '@/stores/docs.store';
import GlossaryTooltip from './GlossaryTooltip.vue';

type Target =
  { type: 'glossary'; description: string; path: string } | { type: 'link'; docId: string };

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Text with glossary terms and page titles turned into links. A render function keeps spacing exact. */
export default defineComponent({
  name: 'AutoLinkText',
  props: {
    text: { type: String, required: true },
    currentDocId: { type: String, required: true },
  },
  setup(props) {
    const docs = useDocsStore();

    const terms = computed(() => {
      const map = new Map<string, Target>();

      glossaryTerms.forEach((item) => {
        if (!item.term) return;
        map.set(item.term.toLowerCase(), {
          type: 'glossary',
          description: item.description,
          path: item.path,
        });
      });

      docs.manifest.forEach((doc) => {
        if (!doc.title) return;
        // Only add page link if it's not already a glossary term
        if (!map.has(doc.title.toLowerCase())) {
          map.set(doc.title.toLowerCase(), { type: 'link', docId: doc.id });
        }
        const cleanedTitle = doc.title.replace(/ Standards| Guidelines/i, '').toLowerCase();
        if (doc.id !== doc.title.toLowerCase() && !map.has(cleanedTitle)) {
          map.set(cleanedTitle, { type: 'link', docId: doc.id });
        }
      });

      const sorted = Array.from(map.keys()).sort((a, b) => b.length - a.length);
      const pattern = map.size
        ? new RegExp(`\\b(${sorted.map(escapeRegExp).join('|')})\\b`, 'gi')
        : null;

      return { pattern, map };
    });

    return () => {
      const { pattern, map } = terms.value;
      if (!props.text || !pattern) return props.text;

      return props.text.split(pattern).map((part, index) => {
        const target = map.get(part.toLowerCase());
        if (!target) return h('span', { key: index }, part);

        if (target.type === 'glossary') {
          return h(
            GlossaryTooltip,
            { key: index, description: target.description, path: target.path },
            { default: () => part },
          );
        }

        // Don't link to the current page
        if (target.docId === props.currentDocId) {
          return h(
            'strong',
            { key: index, class: 'font-semibold text-slate-800 dark:text-white' },
            part,
          );
        }

        return h(
          RouterLink,
          {
            key: index,
            to: `/docs/${target.docId}`,
            class:
              'text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 hover:underline font-semibold decoration-primary-300/50 dark:decoration-primary-500/50 underline-offset-2 transition-all duration-200 bg-primary-50 dark:bg-primary-500/15 px-1 rounded mx-0.5 border border-transparent dark:border-primary-500/10',
            title: `Go to ${part} documentation`,
          },
          { default: () => part },
        );
      });
    };
  },
});
