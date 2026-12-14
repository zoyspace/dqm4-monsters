export function resolveSiteOrigin(env: NodeJS.ProcessEnv = process.env) {
  const value = env.SITE_ORIGIN
  if (!value && env.WORKERS_CI) {
    throw new Error('Set SITE_ORIGIN to the production Cloudflare Worker URL.')
  }
  const url = new URL(value || 'http://localhost:3000')
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password
    || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_ORIGIN must be an HTTP(S) origin without a path, query, or fragment.')
  }
  return url.origin
}
