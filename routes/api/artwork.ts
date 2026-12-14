import { defineHandler } from 'void'
import { storage } from 'void/storage'

export const GET = defineHandler(async (c) => {
  const artwork = await storage.get('artwork/cover.webp').catch(() => null)
  if (!artwork) return c.redirect('/cover.webp')
  return new Response(artwork.body, { headers: {
    'Content-Type': 'image/webp',
    'Cache-Control': 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff',
    ETag: artwork.httpEtag,
  } })
})
