import React, { useEffect, useState } from 'react';
import { ArrowUpCircle, ExternalLink, X } from 'lucide-react';

declare const __APP_VERSION__: string;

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
  const pa = stripV(a).split('.').map((n) => Number.parseInt(n, 10) || 0);
  const pb = stripV(b).split('.').map((n) => Number.parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
};

export const AppFooter: React.FC = () => {
  const currentVersion = stripV(__APP_VERSION__);
  const [latestRelease, setLatestRelease] = useState<ReleaseInfo | null>(null);
  const [dismissedVersion, setDismissedVersion] = useState<string | null>(() => {
    try {
      return localStorage.getItem(DISMISSED_KEY);
    } catch {
      return null;
    }
  });
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (raw) {
          const cached = JSON.parse(raw) as ReleaseInfo & { checkedAt: number };
          if (Date.now() - cached.checkedAt < CACHE_TTL_MS && cached.version && cached.url) {
            if (!cancelled) setLatestRelease({ version: cached.version, url: cached.url });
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
        if (!cancelled) setLatestRelease(info);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ ...info, checkedAt: Date.now() }));
        } catch {
          // Ignore storage errors.
        }
      } catch {
        // Silently ignore offline/rate-limit errors.
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const updateAvailable =
    !!latestRelease &&
    compareSemver(latestRelease.version, currentVersion) > 0 &&
    dismissedVersion !== latestRelease.version;

  const dismissUpdate = () => {
    if (!latestRelease) return;
    setDismissedVersion(latestRelease.version);
    try {
      localStorage.setItem(DISMISSED_KEY, latestRelease.version);
    } catch {
      // Ignore storage errors.
    }
    setModalOpen(false);
  };

  return (
    <footer className="flex-none border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-500 dark:text-slate-400">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono">Lumina v{currentVersion}</span>

        {updateAvailable && latestRelease && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md font-medium text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition-colors"
          >
            <ArrowUpCircle className="w-3.5 h-3.5" />
            <span>Update available: v{latestRelease.version}</span>
          </button>
        )}
      </div>

      {modalOpen && latestRelease && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lumina-update-title"
        >
          <div className="w-full max-w-md rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="lumina-update-title" className="text-base font-semibold text-slate-900 dark:text-white">
                  New version available
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  v{latestRelease.version} is out (running v{currentVersion})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300">
              A newer release of Lumina is available. Contact your repository owner or administrator if
              you would like this instance updated.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <a
                href={latestRelease.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View release notes</span>
              </a>

              <button
                type="button"
                onClick={dismissUpdate}
                className="px-3 py-1.5 rounded-md bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium"
              >
                Dismiss for v{latestRelease.version}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
