declare const __DQM_SITE_ORIGIN__: string

export const siteOrigin = __DQM_SITE_ORIGIN__
export const gameTitle = 'ドラゴンクエストモンスターズ４'

export function pageSeo(path: string, title: string, description: string) {
  return {
    title,
    meta: [{ name: 'description', content: description }],
    link: [{ rel: 'canonical', href: new URL(path, siteOrigin).href }],
  }
}
