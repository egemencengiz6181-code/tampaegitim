// Cloudflare Turnstile (reCAPTCHA benzeri insan doğrulaması) sunucu kontrolü.
// Ortam değişkenleri: TURNSTILE_SITE_KEY (herkese açık, /api/config ile tarayıcıya verilir),
// TURNSTILE_SECRET_KEY (gizli). İkisi de tanımlı değilse bu doğrulama atlanır; başvuru formlarında yerleşik kutu devreye girer (human.js).
import { HttpError } from './http.js'

export const turnstileEnabled = (env) => Boolean(env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY)

/** Token geçersizse 403 fırlatır. Cloudflare'e ulaşılamazsa başvuru kaybolmasın diye geçer (loglanır). */
export async function verifyTurnstile(env, token, ip) {
  if (!turnstileEnabled(env)) return
  if (typeof token !== 'string' || !token || token.length > 2048) {
    throw new HttpError(403, 'Lütfen "Ben robot değilim" doğrulamasını tamamlayın.', { code: 'turnstile' })
  }
  let out = null
  try {
    const body = new FormData()
    body.append('secret', env.TURNSTILE_SECRET_KEY)
    body.append('response', token)
    if (ip && ip !== 'unknown') body.append('remoteip', ip)
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, signal: AbortSignal.timeout(8_000) })
    out = await r.json()
  } catch (e) {
    console.error('[turnstile] Doğrulama servisine ulaşılamadı, istek geçirildi:', e)
    return
  }
  if (!out?.success) {
    console.warn('[turnstile] Doğrulama başarısız:', out?.['error-codes'])
    throw new HttpError(403, 'Doğrulama başarısız oldu. Lütfen doğrulamayı yenileyip tekrar deneyin.', { code: 'turnstile' })
  }
}
