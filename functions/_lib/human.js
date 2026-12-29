// Yerleşik "Ben robot değilim" doğrulaması: dış servis veya ek anahtar gerektirmez.
// Tarayıcı kutucuk işaretlenince kısa bir hesap (proof of work) çözer; sunucu imzayı, süreyi ve sonucu kontrol eder.
// Cloudflare Turnstile anahtarları tanımlıysa onun yerine Turnstile kullanılır (turnstile.js).
import { HttpError } from './http.js'
import { b64urlEncode, hexOf } from './bytes.js'
import { turnstileEnabled } from './turnstile.js'

/** Özetin başında aranan sıfır bit sayısı: ortalama 2^14 deneme, telefonda da genellikle 1–3 saniyenin altında */
const BITS = 14
const TTL = 30 * 60_000
const te = new TextEncoder()

const secretOf = (env) => env.LEAD_WEBHOOK_SECRET || env.ADMIN_SECRET || ''
/** İmza anahtarı yoksa (yerel geliştirme) doğrulama kapalıdır. */
export const humanCheckEnabled = (env) => !turnstileEnabled(env) && Boolean(secretOf(env))

const key = (env, use) => crypto.subtle.importKey('raw', te.encode(`insan-dogrulama:${secretOf(env)}`), { name: 'HMAC', hash: 'SHA-256' }, false, [use])

/** "sonKullanma.rastgele.zorluk.imza" biçiminde tek kullanımlık soru üretir. */
export async function issueChallenge(env) {
  const data = `${Date.now() + TTL}.${hexOf(crypto.getRandomValues(new Uint8Array(12)))}.${BITS}`
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', await key(env, 'sign'), te.encode(data)))
  return `${data}.${b64urlEncode(sig)}`
}

function leadingZeroBits(bytes) {
  let n = 0
  for (const b of bytes) {
    if (b) return n + Math.clz32(b) - 24
    n += 8
  }
  return n
}

// Kullanılmış sorular (aynı yalıtım ortamı içinde): bir çözüm ikinci başvuruda geçmez
const used = new Map()

/**
 * Çözümü ("soru.sayı") doğrular, geçersizse 403 fırlatır. Dönen işlev başvuru kaydedilince çağrılır ve çözümü
 * geçersiz kılar; böylece sunucu hatasından sonraki otomatik tekrar deneme aynı çözümle yapılabilir.
 */
export async function verifyHuman(env, token) {
  if (!humanCheckEnabled(env)) return () => {}
  const fail = () => new HttpError(403, 'Lütfen "Ben robot değilim" doğrulamasını tamamlayın.', { code: 'human' })
  if (typeof token !== 'string' || token.length > 300) throw fail()
  const m = token.match(/^((\d{13})\.[0-9a-f]{24}\.(\d{1,2}))\.([\w-]{43})\.(\d{1,10})$/)
  if (!m) throw fail()
  const [, data, exp, bits, sig, n] = m
  // Aynı veri için beklenen imza (sabit süreli karşılaştırmayı WebCrypto yapar)
  const raw = Uint8Array.from(atob(sig.replaceAll('-', '+').replaceAll('_', '/') + '='), (c) => c.charCodeAt(0))
  if (!(await crypto.subtle.verify('HMAC', await key(env, 'verify'), raw, te.encode(data)))) throw fail()
  if (Number(exp) < Date.now() || used.has(data)) throw fail()
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(`${data}.${sig}.${n}`)))
  if (leadingZeroBits(hash) < Number(bits)) throw fail()
  return () => {
    const now = Date.now()
    if (used.size > 2000) for (const [k, t] of used) if (t < now) used.delete(k)
    used.set(data, Number(exp))
  }
}
