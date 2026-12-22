import { ref, shallowRef, watch, type Ref } from 'vue';
import { DocService, parseMarkdown } from '@/services/doc.service';
import { useWorkspaceStore } from '@/stores/workspace.store';
import type { LoadedDoc, PageSettings, StagedAsset } from '@/types';
import { safeAssetName } from '@/utils/assets';
import { errorMessage } from '@/utils/errors';
import { setFrontmatterValue, splitFrontmatter } from '@/utils/frontmatter';
import { findStagedDoc, parseTags } from '@/utils/stagedDoc';

type EditableDoc = LoadedDoc & { fileName: string };

const EMPTY_FRONTMATTER = '---\ntitle: New Document\n---\n';
const quoted = (value: string) => `"${value.replace(/"/g, '\\"')}"`;

const readAsBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1] ?? '');
    reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
    reader.readAsDataURL(file);
  });

/** Loading, metadata editing and staging for one document in the editor. */
export function useDocEditor(docId: Ref<string>) {
  const workspace = useWorkspaceStore();

  const doc = shallowRef<EditableDoc | null>(null);
  const markdownContent = ref('');
  const frontmatter = ref('');
  const settings = ref<PageSettings>({
    title: '',
    summary: '',
    tags: '',
    order: '',
    icon: '',
    color: 'slate',
    pinned: false,
  });
  const stagedAssets = ref<StagedAsset[]>([]);
  const isLoading = ref(true);
  const isSaving = ref(false);
  const saveSuccess = ref(false);
  const saveError = ref('');

  const withStagedChanges = (id: string, published: LoadedDoc | null): LoadedDoc | null => {
    const staged = findStagedDoc(workspace.stagedChanges, id);
    if (!staged?.content) return published;

    const parsed = parseMarkdown(staged.content);
    const fm = parsed.frontmatter;
    const fileName = (staged.type === 'MOVE_ITEM' ? staged.newPath : staged.path) ?? staged.path;
    return {
      ...(published as LoadedDoc),
      id,
      fileName,
      title:
        fm.title ||
        published?.title ||
        fileName.split('/').pop()?.replace('.md', '') ||
        'New Document',
      icon: fm.icon || published?.icon,
      color: fm.color || published?.color,
      summary: (fm.summary || published?.summary) ?? '',
      tags: parseTags(fm.tags, published?.tags),
      order: fm.order ? Number(fm.order) : published?.order,
      pinned: fm.pinned === 'true' || published?.pinned,
      rawContent: staged.content,
      content: parsed.content || '',
    };
  };

  watch(
    [docId, () => workspace.stagedChanges],
    async ([id]) => {
      if (!id) return;
      const data = withStagedChanges(id, await DocService.getDoc(id));

      if (data) {
        doc.value = data;
        const split = splitFrontmatter(data.rawContent || data.content);
        frontmatter.value = split.frontmatter;
        markdownContent.value = split.body;
        settings.value = {
          title: data.title || '',
          summary: data.summary || '',
          tags: data.tags ? data.tags.join(', ') : '',
          order: data.order ? data.order.toString() : '',
          icon: data.icon || '',
          color: data.color || 'slate',
          pinned: !!data.pinned,
        };
      }
      isLoading.value = false;
    },
    { immediate: true, deep: true },
  );

  const addAsset = (file: File) => {
    stagedAssets.value.push({ file, safeName: safeAssetName(file.name) });
  };

  const applySettings = () => {
    const { title, summary, icon, color, order, tags } = settings.value;
    let fm = frontmatter.value || EMPTY_FRONTMATTER;

    if (title) fm = setFrontmatterValue(fm, 'title', quoted(title));
    if (summary) fm = setFrontmatterValue(fm, 'summary', quoted(summary));
    if (icon) fm = setFrontmatterValue(fm, 'icon', icon);
    if (color) fm = setFrontmatterValue(fm, 'color', color);
    if (order) fm = setFrontmatterValue(fm, 'order', order);
    const tagList = tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    if (tagList.length > 0) fm = setFrontmatterValue(fm, 'tags', tagList.join(', '));
    frontmatter.value = fm;

    // Update the header straight away so the change is visible
    if (doc.value) {
      doc.value = {
        ...doc.value,
        title: title || doc.value.title,
        summary: summary || doc.value.summary,
        icon: icon || doc.value.icon,
        color: color || doc.value.color,
        order: order ? Number(order) : doc.value.order,
      };
    }
  };

  const save = async () => {
    const current = doc.value;
    if (!current) return;
    isSaving.value = true;
    saveError.value = '';

    try {
      const today = new Date().toISOString().split('T')[0];
      frontmatter.value = setFrontmatterValue(
        frontmatter.value || EMPTY_FRONTMATTER,
        'lastUpdated',
        `'${today}'`,
      );
      const content = frontmatter.value + markdownContent.value;
      const assetsData = await Promise.all(
        stagedAssets.value.map(async (asset) => ({
          name: asset.safeName,
          content: await readAsBase64(asset.file),
        })),
      );

      workspace.stageChange({
        type: 'UPDATE_FILE',
        path: current.fileName,
        content,
        assetsData,
      });

      saveSuccess.value = true;
      setTimeout(() => (saveSuccess.value = false), 3000);
    } catch (error) {
      saveError.value = errorMessage(error, 'Failed to stage changes. Please try again.');
    } finally {
      isSaving.value = false;
    }
  };

  return {
    doc,
    markdownContent,
    settings,
    stagedAssets,
    isLoading,
    isSaving,
    saveSuccess,
    saveError,
    addAsset,
    applySettings,
    save,
  };
}
