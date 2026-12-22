import { defineComponent, h, onBeforeUnmount, type PropType, type VNodeChild } from 'vue';
import { RouterLink } from 'vue-router';
import type { StagedAsset } from '@/types';
import { headingId } from '@/utils/markdown';
import AutoLinkText from './AutoLinkText';
import CalloutBlock from './markdown/CalloutBlock.vue';
import CodeBlock from './markdown/CodeBlock.vue';
import FolderStructure from './markdown/FolderStructure.vue';
import InlineCallout from './markdown/InlineCallout.vue';
import MermaidDiagram from './markdown/MermaidDiagram.vue';
import PropsTable from './markdown/PropsTable.vue';
import TabContainer from './markdown/TabContainer.vue';
import MediaRenderer from './MediaRenderer.vue';

const LINK_CLASS =
  'text-brand-600 dark:text-brand-400 hover:underline decoration-brand-400/30 underline-offset-4';

/** Lumina's markdown dialect, rendered to VNodes. */
export default defineComponent({
  name: 'MarkdownRenderer',
  props: {
    content: { type: String, required: true },
    currentDocId: { type: String, required: true },
    stagedAssets: { type: Array as PropType<StagedAsset[]>, default: undefined },
  },
  setup(props) {
    const assetUrls = new Map<File, string>();
    onBeforeUnmount(() => assetUrls.forEach((url) => URL.revokeObjectURL(url)));

    const assetUrl = (file: File) => {
      const url = assetUrls.get(file) ?? URL.createObjectURL(file);
      assetUrls.set(file, url);
      return url;
    };

    const autoLink = (text: string, key: string | number) =>
      h(AutoLinkText, { key, text, currentDocId: props.currentDocId });

    const parseInlineStyles = (text: string): VNodeChild => {
      if (!text) return '';
      let lastIndex = 0;
      const parts: VNodeChild[] = [];

      const pattern =
        /\[([^\]]+)\]\{!(NOTE|TIP|IMPORTANT|WARNING|CAUTION):\s*([^}]+)\}|\[([^\]]+)\]\(([^)]+)\)|(~~[\s\S]+?~~|`[^`]+`|\*\*\*[\s\S]+?\*\*\*|\*\*[\s\S]+?\*\*|[*_][\s\S]+?[*_])/g;
      let match: RegExpExecArray | null;

      while ((match = pattern.exec(text)) !== null) {
        const fullMatch = match[0];
        const start = match.index;

        if (start > lastIndex) {
          parts.push(autoLink(text.substring(lastIndex, start), `text-${lastIndex}`));
        }

        if (fullMatch.startsWith('[') && fullMatch.includes('{!')) {
          const visibleText = match[1];
          const type = match[2];
          const message = match[3];
          parts.push(
            h(
              InlineCallout,
              { key: start, type: type, message: message },
              { default: () => visibleText },
            ),
          );
        } else if (fullMatch.startsWith('[') && fullMatch.includes('](')) {
          const linkText = match[4];
          let linkUrl = match[5];
          const isExternal = linkUrl.startsWith('http');

          if (isExternal) {
            parts.push(
              h(
                'a',
                {
                  key: start,
                  href: linkUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  class: LINK_CLASS,
                },
                linkText,
              ),
            );
          } else {
            if (!linkUrl.startsWith('#')) {
              linkUrl = linkUrl.replace(/\.md(#.*)?$/, '$1');
              if (!linkUrl.startsWith('/')) {
                linkUrl = `/docs/${linkUrl}`;
              }
            }
            parts.push(
              h(
                RouterLink,
                { key: start, to: linkUrl, class: LINK_CLASS },
                { default: () => linkText },
              ),
            );
          }
        } else if (match[6]) {
          const innerMatch = match[6];
          if (innerMatch.startsWith('~~')) {
            parts.push(
              h('del', { key: start, class: 'opacity-60 decoration-slate-400/50' }, [
                parseInlineStyles(innerMatch.slice(2, -2)),
              ]),
            );
          } else if (innerMatch.startsWith('`')) {
            parts.push(
              h(
                'code',
                {
                  key: start,
                  class:
                    'px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400 font-mono text-[0.9em]',
                },
                [innerMatch.slice(1, -1)],
              ),
            );
          } else if (innerMatch.startsWith('***')) {
            parts.push(
              h(
                'strong',
                { key: start, class: 'font-bold italic text-slate-900 dark:text-white' },
                [parseInlineStyles(innerMatch.slice(3, -3))],
              ),
            );
          } else if (innerMatch.startsWith('**')) {
            parts.push(
              h('strong', { key: start, class: 'font-bold text-slate-900 dark:text-white' }, [
                parseInlineStyles(innerMatch.slice(2, -2)),
              ]),
            );
          } else if (innerMatch.startsWith('*') || innerMatch.startsWith('_')) {
            parts.push(
              h('em', { key: start, class: 'italic text-slate-700 dark:text-slate-200' }, [
                parseInlineStyles(innerMatch.slice(1, -1)),
              ]),
            );
          }
        }

        lastIndex = pattern.lastIndex;
      }

      if (lastIndex < text.length) {
        parts.push(autoLink(text.substring(lastIndex), `text-${lastIndex}`));
      }

      return parts.length > 0 ? parts : autoLink(text, 0);
    };

    const renderContent = (content: string): VNodeChild[] => {
      const lines = content.split('\n');
      const elements: VNodeChild[] = [];
      let listItems: { text: string; depth: number }[] = [];
      let isOrderedList = false;
      let isCodeBlock = false,
        isFolderBlock = false,
        isTabsBlock = false,
        isMermaidBlock = false,
        isPropsBlock = false;
      let innerCodeBlockOpen = false;
      let codeLanguage = '';
      let codeContent: string[] = [],
        blockquoteContent: string[] = [],
        tableRows: string[] = [];

      const flushList = (key: number) => {
        if (listItems.length === 0) return;
        const ListTag = isOrderedList ? 'ol' : 'ul';
        elements.push(
          h(
            ListTag,
            { key: `list-${key}`, class: 'mb-6 space-y-2 list-none ps-0' },
            listItems.map((item, idx) =>
              h(
                'li',
                {
                  key: idx,
                  style: {
                    marginInlineStart: `${item.depth * 2}rem`,
                    paddingInlineStart: '1.5rem',
                  },
                  class: 'text-slate-600 dark:text-slate-300 text-lg leading-relaxed relative',
                },
                [
                  h(
                    'span',
                    {
                      class:
                        'absolute start-0 w-[1.5rem] text-center opacity-40 font-mono text-sm select-none',
                    },
                    isOrderedList ? `${idx + 1}.` : '•',
                  ),
                  h('span', { class: 'ps-1' }, [parseInlineStyles(item.text)]),
                ],
              ),
            ),
          ),
        );
        listItems = [];
      };

      const flushCode = (key: number) => {
        if (!isCodeBlock && !isFolderBlock && !isTabsBlock && !isMermaidBlock && !isPropsBlock)
          return;
        if (isFolderBlock)
          elements.push(
            h(FolderStructure, { key: `folder-${key}`, content: codeContent.join('\n') }),
          );
        else if (isTabsBlock)
          elements.push(
            h(
              TabContainer,
              { key: `tabs-${key}`, content: codeContent.join('\n') },
              { default: (slot: { content: string }) => renderContent(slot.content) },
            ),
          );
        else if (isMermaidBlock)
          elements.push(
            h(MermaidDiagram, { key: `mermaid-${key}`, content: codeContent.join('\n') }),
          );
        else if (isPropsBlock)
          elements.push(h(PropsTable, { key: `props-${key}`, content: codeContent.join('\n') }));
        else
          elements.push(
            h(CodeBlock, {
              key: `code-${key}`,
              content: codeContent.join('\n'),
              language: codeLanguage,
            }),
          );
        codeContent = [];
        codeLanguage = '';
        isCodeBlock =
          isFolderBlock =
          isTabsBlock =
          isMermaidBlock =
          isPropsBlock =
          innerCodeBlockOpen =
            false;
      };

      const flushBlockquote = (key: number) => {
        if (blockquoteContent.length === 0) return;
        const firstLine = blockquoteContent[0].trim();
        const calloutMatch = firstLine.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]$/i);
        if (calloutMatch) {
          const inner = blockquoteContent.slice(1).join('\n');
          elements.push(
            h(
              CalloutBlock,
              { key: `callout-${key}`, type: calloutMatch[1].toUpperCase() },
              { default: () => renderContent(inner) },
            ),
          );
        } else {
          elements.push(
            h(
              'blockquote',
              {
                key: `quote-${key}`,
                class:
                  'border-s-4 border-brand-500 ps-6 py-2 my-6 italic text-slate-500 text-xl font-light',
              },
              blockquoteContent.map((line, idx) =>
                h('p', { key: idx, class: 'mb-2 last:mb-0' }, [parseInlineStyles(line)]),
              ),
            ),
          );
        }
        blockquoteContent = [];
      };

      const flushTable = (key: number) => {
        if (tableRows.length < 2) return;
        const rows = tableRows
          .map((r) =>
            r
              .split('|')
              .filter((c) => c.trim() !== '')
              .map((c) => c.trim()),
          )
          .filter((r) => r.length > 0);
        const headers = rows[0],
          data = rows.slice(2);
        elements.push(
          h(
            'div',
            {
              key: `table-${key}`,
              class:
                'overflow-x-auto my-8 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm',
            },
            [
              h('table', { class: 'w-full text-start border-collapse' }, [
                h('thead', { class: 'bg-slate-50 dark:bg-slate-900/50' }, [
                  h(
                    'tr',
                    headers.map((cell, i) =>
                      h(
                        'th',
                        {
                          key: i,
                          class:
                            'px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800',
                        },
                        cell,
                      ),
                    ),
                  ),
                ]),
                h(
                  'tbody',
                  { class: 'divide-y divide-slate-100 dark:divide-slate-800' },
                  data.map((row, ri) =>
                    h(
                      'tr',
                      {
                        key: ri,
                        class: 'hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors',
                      },
                      row.map((cell, ci) =>
                        h(
                          'td',
                          {
                            key: ci,
                            class: 'px-6 py-4 text-sm text-slate-600 dark:text-slate-300',
                          },
                          [parseInlineStyles(cell)],
                        ),
                      ),
                    ),
                  ),
                ),
              ]),
            ],
          ),
        );
        tableRows = [];
      };

      lines.forEach((lineRaw, idx) => {
        const line = lineRaw.replace(/\r$/, '');
        const trimmed = line.trim();
        if (trimmed.startsWith('```')) {
          if (isTabsBlock) {
            if (trimmed === '```') {
              if (innerCodeBlockOpen) {
                innerCodeBlockOpen = false;
                codeContent.push(line);
              } else {
                flushCode(idx);
              }
            } else {
              innerCodeBlockOpen = true;
              codeContent.push(line);
            }
          } else {
            if (isCodeBlock || isFolderBlock || isMermaidBlock || isPropsBlock) flushCode(idx);
            else {
              if (trimmed === '```folder') isFolderBlock = true;
              else if (trimmed === '```tabs') isTabsBlock = true;
              else if (trimmed === '```mermaid') isMermaidBlock = true;
              else if (trimmed === '```props') isPropsBlock = true;
              else {
                isCodeBlock = true;
                codeLanguage = trimmed.slice(3).trim();
              }
            }
          }
          return;
        }
        if (isCodeBlock || isFolderBlock || isTabsBlock || isMermaidBlock || isPropsBlock) {
          codeContent.push(line);
          return;
        }
        const h1Match = line.match(/^#\s+(.+)$/);
        if (h1Match) {
          flushList(idx);
          flushBlockquote(idx);
          flushTable(idx);
          elements.push(
            h(
              'h1',
              {
                key: idx,
                id: headingId(h1Match[1]),
                class:
                  'text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-12 mb-6 scroll-mt-24',
              },
              h1Match[1].trim(),
            ),
          );
          return;
        }
        const h2Match = line.match(/^##\s+(.+)$/);
        if (h2Match) {
          flushList(idx);
          flushBlockquote(idx);
          flushTable(idx);
          elements.push(
            h(
              'h2',
              {
                key: idx,
                id: headingId(h2Match[1]),
                class:
                  'text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-12 mb-6 border-b dark:border-slate-800 pb-4 scroll-mt-24',
              },
              h2Match[1].trim(),
            ),
          );
          return;
        }
        const h3Match = line.match(/^###\s+(.+)$/);
        if (h3Match) {
          flushList(idx);
          flushBlockquote(idx);
          flushTable(idx);
          elements.push(
            h(
              'h3',
              {
                key: idx,
                id: headingId(h3Match[1]),
                class: 'text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-6 scroll-mt-24',
              },
              h3Match[1].trim(),
            ),
          );
          return;
        }
        const h4Match = line.match(/^####\s+(.+)$/);
        if (h4Match) {
          flushList(idx);
          flushBlockquote(idx);
          flushTable(idx);
          elements.push(
            h(
              'h4',
              { key: idx, class: 'text-lg font-bold text-slate-700 dark:text-slate-200 mt-8 mb-4' },
              h4Match[1].trim(),
            ),
          );
          return;
        }
        const mediaMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/);
        if (mediaMatch) {
          flushList(idx);
          flushBlockquote(idx);
          flushTable(idx);
          let src = mediaMatch[2];
          if (props.stagedAssets && src.startsWith('/images/uploads/')) {
            const name = src.replace('/images/uploads/', '');
            const staged = props.stagedAssets.find((a) => a.safeName === name);
            if (staged) {
              src = assetUrl(staged.file);
            }
          }
          elements.push(h(MediaRenderer, { key: idx, alt: mediaMatch[1], src }));
          return;
        }
        if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
          flushList(idx);
          flushBlockquote(idx);
          tableRows.push(line);
          return;
        } else {
          flushTable(idx);
        }
        if (/^(?:-\s*){3,}$|^(?:\*\s*){3,}$|^(?:_\s*){3,}$/.test(trimmed)) {
          flushList(idx);
          flushBlockquote(idx);
          elements.push(
            h('hr', {
              key: idx,
              class: 'my-8 border-0 border-t border-slate-200 dark:border-slate-800',
            }),
          );
          return;
        }
        const listMatch = line.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
        if (listMatch) {
          flushBlockquote(idx);
          const type = /[-*]/.test(listMatch[2]) ? 'ul' : 'ol';
          if (isOrderedList !== (type === 'ol') && listItems.length > 0) flushList(idx);
          isOrderedList = type === 'ol';
          listItems.push({ text: listMatch[3], depth: Math.floor(listMatch[1].length / 2) });
          return;
        }
        const bqMatch = line.match(/^>\s*(.*)$/);
        if (bqMatch) {
          flushList(idx);
          blockquoteContent.push(bqMatch[1]);
          return;
        }
        if (line.trim()) {
          flushList(idx);
          flushBlockquote(idx);
          elements.push(
            h(
              'p',
              {
                key: idx,
                class: 'mb-4 last:mb-0 leading-relaxed text-slate-600 dark:text-slate-300 text-lg',
              },
              [parseInlineStyles(line)],
            ),
          );
        } else {
          flushList(idx);
          flushBlockquote(idx);
        }
      });

      flushList(9999);
      flushBlockquote(9999);
      flushTable(9999);
      flushCode(9999);
      return elements;
    };

    return () => renderContent(props.content);
  },
});
