// Cloudflare Workers giriş noktası: /api/* isteklerini functions/ altındaki işleyicilere yönlendirir,
// diğer tüm istekleri statik varlıklara (dist) bırakır. Pages Functions ile aynı işleyicileri paylaşır.
// Not: _redirects ve _headers yalnızca Pages'te işlenir; Workers dağıtımında 301 yönlendirmeleri,
// /admin proxy'si ve özel başlıklar burada uygulanır. 301 listesi src/data/redirects.ts ile tektir.
import { send } from '../functions/_lib/http.js'
import * as lead from '../functions/api/lead.js'
import * as config from '../functions/api/config.js'
import * as challenge from '../functions/api/challenge.js'
import * as instagram from '../functions/api/instagram.js'
import * as login from '../functions/api/admin/login.js'
import * as logout from '../functions/api/admin/logout.js'
import * as me from '../functions/api/admin/me.js'
import * as posts from '../functions/api/admin/posts.js'
import * as status from '../functions/api/admin/status.js'
import { redirects } from '../src/data/redirects.ts'

const ROUTES = new Map([
  ['/api/lead', lead.onRequest],
  ['/api/config', config.onRequest],
  ['/api/challenge', challenge.onRequest],
  ['/api/instagram', instagram.onRequest],
  ['/api/admin/login', login.onRequest],
  ['/api/admin/logout', logout.onRequest],
  ['/api/admin/me', me.onRequest],
  ['/api/admin/posts', posts.onRequest],
  ['/api/admin/status', status.onRequest],
])

const ADMIN_HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow',
  'Cache-Control': 'no-store',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'same-origin',
}

const HOST = 'www.tampaegitim.com.tr'
const HOSTS = new Set([HOST, 'tampaegitim.com.tr'])

// İçerik Güvenlik Politikası. Yeni bir dış servis (ör. Meta Pixel, canlı destek) eklenirse alan adı buraya yazılmalı,
// yoksa tarayıcı o servisi engeller. Google satırları GA4, Google Ads ve etiket önizlemesi içindir.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://*.googletagmanager.com https://tagmanager.google.com https://*.google-analytics.com https://www.googleadservices.com https://*.doubleclick.net https://www.google.com https://www.gstatic.com https://static.cloudflareinsights.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline' https://*.googletagmanager.com https://tagmanager.google.com https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.doubleclick.net https://*.google.com https://www.google.com.tr https://www.googleadservices.com https://*.googlesyndication.com https://cloudflareinsights.com",
  "frame-src 'self' https://challenges.cloudflare.com https://*.google.com https://*.googletagmanager.com https://*.doubleclick.net",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  'upgrade-insecure-requests',
].join('; ')

const SECURITY_HEADERS = {
  // 1 hafta ile başlar; sorun çıkmazsa 31536000 (1 yıl) yapılabilir
  'Strict-Transport-Security': 'max-age=604800',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Content-Security-Policy': CSP,
}

const withHeaders = (res, headers) => {
  const out = new Response(res.body, res)
  for (const [k, v] of Object.entries(headers)) out.headers.set(k, v)
  return out
}

/** Statik dosya: görsellerde tarayıcı destekliyorsa <dosya>.jpg.webp (scripts/optimize-images.mjs üretir) döner. */
async function asset(request, env, url) {
  const { pathname } = url
  if (/^\/img\/.+\.(jpg|png)$/.test(pathname)) {
    const headers = { 'Cache-Control': 'public, max-age=604800', Vary: 'Accept' }
    if ((request.headers.get('Accept') ?? '').includes('image/webp')) {
      const webp = await env.ASSETS.fetch(new Request(new URL(`${pathname}.webp`, url), request))
      if (webp.ok || webp.status === 304) return withHeaders(webp, headers)
    }
    const res = await env.ASSETS.fetch(request)
    return res.ok || res.status === 304 ? withHeaders(res, headers) : res
  }
  const res = await env.ASSETS.fetch(request)
  // Vite çıktısının adında içerik özeti vardır; kalıcı önbelleğe alınabilir (404 yanıtı hariç)
  if (pathname.startsWith('/assets/') && (res.ok || res.status === 304)) return withHeaders(res, { 'Cache-Control': 'public, max-age=31536000, immutable' })
  if (pathname === '/rss.xml') return withHeaders(res, { 'Content-Type': 'application/rss+xml; charset=utf-8' })
  return res
}

async function handle(request, env) {
  const url = new URL(request.url)
  const { pathname } = url

  // Kalıcı yönlendirmeler tek adımda: http → https, çıplak alan adı → www, eski adres → yeni adres,
  // sonda eğik çizgi (/x/ → /x). Sorgu dizesi korunur. Önizleme ve yerel adreslerde alan adı değişmez.
  const origin = HOSTS.has(url.hostname) ? `https://${HOST}` : url.origin
  const bare = pathname.replace(/\/+$/, '') || '/'
  const path = redirects[pathname] ?? redirects[bare] ?? bare
  if (origin !== url.origin || path !== pathname) {
    const safe = request.method === 'GET' || request.method === 'HEAD'
    return Response.redirect(origin + path + url.search, safe ? 301 : 308)
  }

  // /api/* → functions/ işleyicileri
  const handler = ROUTES.get(pathname)
  if (handler) return handler({ request, env })
  if (pathname.startsWith('/api/')) return send(404, { error: 'Bulunamadı.' })

  // /admin alt yolları → admin.html (istemci tarafı yönlendirme), arama motorlarına kapalı
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    const res = await env.ASSETS.fetch(new URL('/admin.html', url))
    return withHeaders(res, ADMIN_HEADERS)
  }

  // Diğer her şey statik varlıklardan (bilinmeyen adresler 404.html ile karşılanır)
  return asset(request, env, url)
}

export default {
  async fetch(request, env) {
    const res = await handle(request, env)
    // Yanıtın kendi başlığı (ör. /admin için X-Frame-Options: DENY) önceliklidir
    return withHeaders(res, Object.fromEntries(Object.entries(SECURITY_HEADERS).filter(([k]) => !res.headers.has(k))))
  },
}
