import { computed, onMounted, ref } from 'vue';

interface ReleaseInfo {
  version: string;
  url: string;
}

const RELEASES_API = 'https://api.github.com/repos/TomGreener91/Lumina/releases/latest';
const CACHE_KEY = 'lumina:releaseCache';
const DISMISSED_KEY = 'lumina:dismissedUpdate';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

const stripV = (v: string) => v.trim().replace(/^v/i, '');

const compareSemver = (a: string, b: string): number => {
  const pa = stripV(a)
    .split('.')
    .map((n) => Number.parseInt(n, 10) || 0);
  const pb = stripV(b)
    .split('.')
    .map((n) => Number.parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
};

/** Checks GitHub for a newer Lumina release than the running build. */
export function useLatestRelease() {
  const currentVersion = stripV(__APP_VERSION__);
  const latestRelease = ref<ReleaseInfo | null>(null);
  const dismissedVersion = ref<string | null>(localStorage.getItem(DISMISSED_KEY));

  onMounted(async () => {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw) as ReleaseInfo & { checkedAt: number };
        if (Date.now() - cached.checkedAt < CACHE_TTL_MS && cached.version && cached.url) {
          latestRelease.value = { version: cached.version, url: cached.url };
          return;
        }
      }
    } catch {
      // Ignore corrupt cache.
    }

    try {
      const res = await fetch(RELEASES_API, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) return;
      const data = (await res.json()) as { tag_name?: string; html_url?: string };
      if (!data.tag_name || !data.html_url) return;
      const info: ReleaseInfo = { version: stripV(data.tag_name), url: data.html_url };
      latestRelease.value = info;
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ...info, checkedAt: Date.now() }));
    } catch {
      // Silently ignore offline, rate-limit and storage errors.
    }
  });

  const updateAvailable = computed(
    () =>
      !!latestRelease.value &&
      compareSemver(latestRelease.value.version, currentVersion) > 0 &&
      dismissedVersion.value !== latestRelease.value.version,
  );

  const dismissUpdate = () => {
    if (!latestRelease.value) return;
    dismissedVersion.value = latestRelease.value.version;
    localStorage.setItem(DISMISSED_KEY, latestRelease.value.version);
  };

  return { currentVersion, latestRelease, updateAvailable, dismissUpdate };
}
