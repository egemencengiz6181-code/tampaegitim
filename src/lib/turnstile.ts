// Cloudflare Turnstile (insan doğrulaması) istemci yardımcıları.
// Site anahtarı /api/config'ten gelir: Cloudflare panelinde TURNSTILE_SITE_KEY + TURNSTILE_SECRET_KEY tanımlı değilse
// widget hiç gösterilmez ve formlar eskisi gibi çalışır (sunucu da doğrulamayı atlar).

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

let configPromise: Promise<string | null> | null = null
/** Turnstile site anahtarı; yapılandırılmamışsa null. */
export function turnstileSiteKey(): Promise<string | null> {
  configPromise ??= fetch('/api/config')
    .then((r) => (r.ok ? r.json() : null))
    .then((c: { turnstileSiteKey?: string | null } | null) => c?.turnstileSiteKey ?? null)
    .catch(() => null)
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
