import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import { voidReact } from '@void/react/plugin'
import tailwindcss from '@tailwindcss/vite'
import { voidPlugin } from 'void'
import { resolveSiteOrigin } from './scripts/site-origin'

const previewHosts = process.env.DQM_PREVIEW_HOST ? [process.env.DQM_PREVIEW_HOST] : []

export default defineConfig({
  plugins: [voidPlugin(), voidReact(), tailwindcss()],
  define: {
    __DQM_STATIC_DATA__: readFileSync('.void/dqm-data.json', 'utf8'),
    __DQM_SITE_ORIGIN__: JSON.stringify(resolveSiteOrigin()),
  },
  server: { allowedHosts: previewHosts },
  preview: { allowedHosts: previewHosts },
})
