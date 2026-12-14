import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.mjs',
  outputDir: '.void/playwright-results',
  use: {
    baseURL,
    reducedMotion: 'no-preference',
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
  },
  webServer: {
    command: 'vite preview --config tests/preview.config.mjs --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
  },
})
