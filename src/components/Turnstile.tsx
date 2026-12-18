import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { loadTurnstile, turnstileSiteKey } from '../lib/turnstile'

export type TurnstileHandle = {
  /** Doğrulama gerekiyorsa true (site anahtarı tanımlı ve widget yüklendi/yükleniyor) */
  required: () => boolean
  token: () => string
  /** Token tek kullanımlıktır: başarısız gönderimden sonra yeni token için çağrılır */
  reset: () => void
}

type Props = { theme?: 'light' | 'dark'; className?: string }

/**
 * "Ben robot değilim" doğrulama kutusu (Cloudflare Turnstile). Yalnızca tarayıcıda ve form ekrana yaklaşınca yüklenir.
 * Site anahtarı tanımlı değilse hiçbir şey göstermez.
 */
export const Turnstile = forwardRef<TurnstileHandle, Props>(function Turnstile({ theme = 'light', className }, ref) {
  const box = useRef<HTMLDivElement>(null)
  const widget = useRef<string | null>(null)
  const tokenRef = useRef('')
  const [siteKey, setSiteKey] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)

  useImperativeHandle(ref, () => ({
    required: () => Boolean(siteKey) && !failed,
    token: () => tokenRef.current,
    reset: () => {
      tokenRef.current = ''
      if (widget.current) window.turnstile?.reset(widget.current)
    },
  }), [siteKey, failed])

  // Form görünüme yaklaşınca anahtarı al (her sayfada gereksiz istek olmasın)
  useEffect(() => {
    const el = box.current
    if (!el) return
    let cancelled = false
    const start = () => turnstileSiteKey().then((k) => !cancelled && setSiteKey(k))
    if (!('IntersectionObserver' in window)) {
      start()
      return () => void (cancelled = true)
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect()
        start()
      }
    }, { rootMargin: '400px' })
    io.observe(el)
    return () => {
      cancelled = true
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!siteKey || !box.current) return
    let cancelled = false
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !box.current || widget.current) return
        widget.current = ts.render(box.current, {
          sitekey: siteKey,
          theme,
          language: 'tr',
          size: 'flexible',
          callback: (t: string) => void (tokenRef.current = t),
          'expired-callback': () => void (tokenRef.current = ''),
          'error-callback': () => void (tokenRef.current = ''),
        })
      })
      // Betik engellendiyse (ör. içerik engelleyici) form doğrulamasız denenir; sunucu reddederse kullanıcı hata mesajı ve telefon/WhatsApp seçeneklerini görür
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
      if (widget.current) window.turnstile?.remove(widget.current)
      widget.current = null
    }
  }, [siteKey, theme])

  return <div ref={box} className={`turnstile${className ? ` ${className}` : ''}`} hidden={failed} />
})
