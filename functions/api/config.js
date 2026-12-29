// GET /api/config → tarayıcının ihtiyaç duyduğu herkese açık ayarlar (gizli değer içermez).
// Turnstile anahtarı ortam değişkeninden okunur: panelden eklenince yeniden derleme gerekmez.
import { send, handle, HttpError } from '../_lib/http.js'
import { turnstileEnabled } from '../_lib/turnstile.js'
import { humanCheckEnabled } from '../_lib/human.js'

export const onRequest = handle(async ({ request, env }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') throw new HttpError(405, 'Yalnızca GET.')
  return send(200, { turnstileSiteKey: turnstileEnabled(env) ? env.TURNSTILE_SITE_KEY : null, humanCheck: humanCheckEnabled(env) }, { 'Cache-Control': 'public, max-age=300' })
})
