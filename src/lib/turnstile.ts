// Cloudflare Turnstile (insan doğrulaması) istemci yardımcıları.
// Site anahtarı /api/config'ten gelir: Cloudflare panelinde TURNSTILE_SITE_KEY + TURNSTILE_SECRET_KEY tanımlı değilse
// başvuru formları yerleşik "Ben robot değilim" kutusunu gösterir (humanCheck.ts).

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string
  reset: (id?: string) => void
  remove: (id: string) => void
}
declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

export type CaptchaConfig = { turnstileSiteKey: string | null; humanCheck: boolean }

let configPromise: Promise<CaptchaConfig> | null = null
/** Sunucuda hangi doğrulamanın etkin olduğu; ikisi de kapalı olabilir (yerel geliştirme). */
export function captchaConfig(): Promise<CaptchaConfig> {
  configPromise ??= fetch('/api/config')
    .then((r) => (r.ok ? r.json() : null))
    .then((c: Partial<CaptchaConfig> | null) => ({ turnstileSiteKey: c?.turnstileSiteKey ?? null, humanCheck: c?.humanCheck === true }))
    .catch(() => ({ turnstileSiteKey: null, humanCheck: false }))
  return configPromise
}

let scriptPromise: Promise<TurnstileApi> | null = null
export function loadTurnstile(): Promise<TurnstileApi> {
  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile)
    const s = document.createElement('script')
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    s.async = true
    s.defer = true
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile yok')))
    s.onerror = () => {
      scriptPromise = null
      reject(new Error('turnstile yüklenemedi'))
    }
    document.head.appendChild(s)
  })
  return scriptPromise
}
