import { onBeforeUnmount, ref } from 'vue';

const HIDE_DELAY_MS = 200;

/** Hover popover state with a grace period so the pointer can reach the popover. */
export function useHoverPopover() {
  const isVisible = ref(false);
  let timeout: number | undefined;

  const show = () => {
    window.clearTimeout(timeout);
    isVisible.value = true;
  };

  const hide = () => {
    timeout = window.setTimeout(() => (isVisible.value = false), HIDE_DELAY_MS);
  };

  onBeforeUnmount(() => window.clearTimeout(timeout));

  return { isVisible, show, hide };
}
