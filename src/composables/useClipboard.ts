import { ref } from 'vue';

/** Copy-to-clipboard with a short-lived "copied" marker per field. */
export function useCopyField(onError: () => void) {
  const copiedField = ref<string | null>(null);

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      copiedField.value = field;
      setTimeout(() => (copiedField.value = null), 2000);
    } catch {
      onError();
    }
  };

  return { copiedField, copyToClipboard };
}
