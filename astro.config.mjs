import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, envField } from 'astro/config'
import { loadEnv } from 'vite'

const { PUBLIC_SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), 'PUBLIC_')
if (!PUBLIC_SITE_URL) {
  throw new Error('PUBLIC_SITE_URL is required. Run `cp .env.example .env`, then set it.')
}
export default defineConfig({
  build: {
    // Emits /terms as terms.html, which Amplify's static host serves for /terms.
    format: 'file',
  },
  env: {
    schema: {
      PUBLIC_SITE_URL: envField.string({ access: 'public', context: 'client', url: true }),
    },
    validateSecrets: true,
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !/\/(signup|signin|verify|forgot-password|reset-password|settings|profile|ui-demo)(\/|$)/.test(
          page,
        ),
    }),
  ],
  output: 'static',
  prefetch: {
    defaultStrategy: 'hover',
    prefetchAll: true,
  },
  redirects: {
    '/command-center': '/',
    '/profile': '/settings/profile',
    '/settings': '/settings/profile',
  },
  security: {
    csp: true,
  },
  site: PUBLIC_SITE_URL,
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      tsconfigPaths: true,
    },
  },
})
