import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

function resolveBasePath(mode: string): string {
  const explicit = (process.env.VITE_BASE_PATH ?? '').trim();
  if (explicit) {
    if (explicit === '/' || explicit === './' || explicit === '.') {
      return explicit === '.' ? './' : explicit;
    }
    const withLeading = explicit.startsWith('/') ? explicit : `/${explicit}`;
    return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
  }

  if (mode === 'android' || process.env.CAPACITOR_PLATFORM === 'android') {
    return '/';
  }

  const ghRepo = (process.env.GITHUB_REPOSITORY ?? '').trim();
  if (ghRepo.includes('/')) {
    const repoName = ghRepo.split('/')[1] ?? '';
    if (repoName && !repoName.endsWith('.github.io')) {
      return `/${repoName}/`;
    }
  }

  return '/';
}

export default defineConfig(({command, mode}) => {
  return {
    base: command === 'build' ? resolveBasePath(mode) : '/',
    plugins: [react(), tailwindcss()],
    worker: {
      format: 'es',
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
