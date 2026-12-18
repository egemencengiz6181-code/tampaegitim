// GET /api/instagram → Instagram hesabındaki son 9 gönderi (footer akışı).
// Ortam değişkeni: INSTAGRAM_ACCESS_TOKEN (Instagram API with Instagram Login, uzun ömürlü token; docs/INSTAGRAM.md).
// Yanıt Cloudflare önbelleğinde 1 saat tutulur; Instagram'a saatte en fazla bir istek gider.
// Token tanımlı değilse veya Instagram hata verirse boş liste döner; footer akışı gizlenir, site etkilenmez.
import { send, handle, HttpError } from '../_lib/http.js'

const LIMIT = 9
const TTL = 3600

async function fetchPosts(token) {
  const fields = 'id,media_type,media_url,thumbnail_url,permalink,caption,timestamp'
  const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=${LIMIT + 6}&access_token=${encodeURIComponent(token)}`
  const r = await fetch(url, { signal: AbortSignal.timeout(8_000) })
  const out = await r.json().catch(() => null)
  if (!r.ok || !Array.isArray(out?.data)) {
    console.error('[instagram] API yanıtı:', r.status, out?.error?.message ?? out)
    return null
  }
  return out.data
    .map((m) => ({
      id: String(m.id),
      // Video/Reels için kapak görseli kullanılır
      image: m.media_type === 'VIDEO' ? m.thumbnail_url : m.media_url,
      url: m.permalink,
      video: m.media_type === 'VIDEO',
      caption: typeof m.caption === 'string' ? m.caption.replace(/\s+/g, ' ').trim().slice(0, 140) : '',
    }))
    .filter((p) => p.image && p.url)
    .slice(0, LIMIT)
}

export const onRequest = handle(async ({ request, env }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') throw new HttpError(405, 'Yalnızca GET.')
  const token = env.INSTAGRAM_ACCESS_TOKEN
  if (!token) return send(200, { posts: [] }, { 'Cache-Control': 'public, max-age=600' })

  const cache = typeof caches !== 'undefined' ? caches.default : null
  const key = new Request(new URL('/api/instagram?v=1', request.url))
  const hit = await cache?.match(key)
  if (hit) return hit

  const posts = await fetchPosts(token).catch((e) => {
    console.error('[instagram] hata:', e)
    return null
  })
  // Hata durumunda kısa süre önbelleğe alınır (Instagram'ı her ziyarette yormamak için)
  const res = send(200, { posts: posts ?? [] }, { 'Cache-Control': `public, max-age=${posts ? TTL : 300}` })
  if (cache) await cache.put(key, res.clone())
  return res
})
