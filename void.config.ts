import { defineConfig } from 'void/config'

export default defineConfig({
  name: 'dqm-monster-field-guide',
  output: 'static',
  inference: { build: 'npm run build', bindings: { kv: true } },
  head: {
    title: 'DQM モンスター図鑑',
    titleTemplate: '%s | DQM モンスター図鑑',
    htmlAttrs: { lang: 'ja' },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#21182f' },
      { name: 'description', content: 'ドラゴンクエストモンスターズ４の非公式モンスター図鑑・配合検索。' },
    ],
    link: [{ rel: 'icon', href: '/favicon.ico' }],
  },
})
