import { ref, watchEffect } from 'vue';

/** Light/dark theme persisted in localStorage.theme and mirrored on <html>. */
export function useTheme() {
  const theme = ref<string>(
    localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  );

  watchEffect(() => {
    const isDark = theme.value === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.theme = isDark ? 'dark' : 'light';
  });

  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
  };

  return { theme, toggleTheme };
}
