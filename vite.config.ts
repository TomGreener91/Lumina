import { readFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import checker from 'vite-plugin-checker';
import vueDevTools from 'vite-plugin-vue-devtools';
import csp from '@greener-games/vite-csp';
import screenSize from '@greener-games/vite-screen-size';
import branding, { scale, type Options } from '@greener-games/vite-branding';

const pkg = JSON.parse(readFileSync(path.resolve(__dirname, 'package.json'), 'utf8')) as {
  version: string;
};

/** Lumina's own wording, and the theme variables each brand colour replaces. */
const brandingOptions: Options = {
  defaults: {
    name: 'Lumina',
    title: '{name} Docs',
    tagline: 'Sign in to view and edit documentation',
    description:
      'The central knowledge base for technical processes, architecture, and coding standards. Everything you need to build at {name}.',
  },
  targets: {
    primary: scale('brand', [50, 100, 500, 600, 700, 900]),
    secondary: scale('secondary', [50, 200, 400, 500, 600, 700]),
    accent: [...scale('purple'), ...scale('indigo')],
    success: [...scale('emerald'), ...scale('green')],
    warning: [...scale('amber'), ...scale('yellow')],
    danger: [...scale('red'), ...scale('rose')],
    info: scale('blue'),
    neutral: [...scale('slate'), ...scale('gray')],
    background: [
      ['color-page', 600],
      ['color-page-alt', 600],
    ],
    text: [['color-heading', 600]],
    textMuted: [['color-muted', 600]],
  },
};

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [
    branding(brandingOptions),
    vue(),
    tailwindcss(),
    {
      ...csp({
        policy: {
          'default-src': ["'self'"],
          'script-src': ["'self'"],
          'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          'font-src': ["'self'", 'data:', 'https://fonts.gstatic.com'],
          // Docs embed remote images and video
          'img-src': ["'self'", 'data:', 'blob:', 'https:'],
          'media-src': ["'self'", 'blob:', 'https:'],
          // Firebase Auth, Firestore, callable Functions and the GitHub release check
          'connect-src': [
            "'self'",
            'https://*.googleapis.com',
            'https://*.cloudfunctions.net',
            'https://*.run.app',
            'https://api.github.com',
          ],
          'frame-src': ["'self'", 'https://*.firebaseapp.com'],
        },
      }),
      apply: 'build',
    },
    checker({
      enableBuild: false,
      typescript: true,
      vueTsc: true,
      eslint: {
        useFlatConfig: true,
        lintCommand: 'eslint src',
      },
      stylelint: { lintCommand: 'stylelint "src/**/*.{css,vue}"' },
    }),
    vueDevTools(),
    screenSize(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@data': path.resolve(__dirname, './data'),
    },
  },
});
