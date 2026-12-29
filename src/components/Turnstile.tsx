import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { loadTurnstile, captchaConfig } from '../lib/turnstile'
import { solveHumanCheck } from '../lib/humanCheck'

export type TurnstileHandle = {
  /** Doğrulama gerekiyorsa true */
  required: () => boolean
  /** Kutucuk işaretlendi ama hesap sürüyor: gönderimden önce settle() beklenir */
  pending: () => boolean
  settle: () => Promise<void>
  token: () => string
  /** Token tek kullanımlıktır: başarısız gönderimden sonra yeni token için çağrılır */
  reset: () => void
}

type Props = {
  theme?: 'light' | 'dark'
  className?: string
  /** Turnstile anahtarı yokken yerleşik "Ben robot değilim" kutusu gösterilsin (sunucusu yalnızca /api/lead'de) */
  fallback?: boolean
  /** Yerleşik kutu işaretlenince: formdaki eski uyarı temizlensin */
  onCheck?: () => void
}

type HumanState = 'idle' | 'solving' | 'done' | 'error'

/**
 * "Ben robot değilim" doğrulama kutusu (Cloudflare Turnstile). Yalnızca tarayıcıda ve form ekrana yaklaşınca yüklenir.
 * Site anahtarı tanımlı değilse `fallback` ile yerleşik kutu gösterilir; o da kapalıysa hiçbir şey göstermez.
 */
export const Turnstile = forwardRef<TurnstileHandle, Props>(function Turnstile({ theme = 'light', className, fallback, onCheck }, ref) {
  const root = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const widget = useRef<string | null>(null)
  const tokenRef = useRef('')
  const [siteKey, setSiteKey] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const [builtIn, setBuiltIn] = useState(false)
  const [human, setHuman] = useState<HumanState>('idle')
  const solving = useRef<Promise<void> | null>(null)
  const mounted = useRef(true)
  useEffect(() => {
    mounted.current = true
    return () => void (mounted.current = false)
  }, [])

  function check() {
    if (solving.current || tokenRef.current) return
    setHuman('solving')
    onCheck?.()
    solving.current = solveHumanCheck()
      .then((t) => {
        tokenRef.current = t
        if (mounted.current) setHuman('done')
      })
      .catch(() => mounted.current && setHuman('error'))
      .then(() => void (solving.current = null))
  }

  useImperativeHandle(ref, () => ({
    required: () => (Boolean(siteKey) && !failed) || builtIn,
    pending: () => solving.current !== null,
    settle: () => solving.current ?? Promise.resolve(),
    token: () => tokenRef.current,
    reset: () => {
      tokenRef.current = ''
      setHuman('idle')
      if (widget.current) window.turnstile?.reset(widget.current)
    },
  }), [siteKey, failed, builtIn])

  // Form görünüme yaklaşınca anahtarı al (her sayfada gereksiz istek olmasın)
  useEffect(() => {
    const el = root.current
    if (!el) return
    let cancelled = false
    const start = () =>
      captchaConfig().then((c) => {
        if (cancelled) return
        setSiteKey(c.turnstileSiteKey)
        setBuiltIn(Boolean(fallback) && !c.turnstileSiteKey && c.humanCheck)
      })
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
  }, [fallback])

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

  return (
    <div ref={root} className={`turnstile${className ? ` ${className}` : ''}`}>
      <div ref={box} className="turnstile__box" hidden={failed} />
      {builtIn && (
        <label className={`human human--${human}`}>
          <input type="checkbox" checked={human === 'solving' || human === 'done'} onChange={check} />
          <span className="human__text">Ben robot değilim</span>
          <span className="human__state" role="status">
            {human === 'solving' ? 'Doğrulanıyor…' : human === 'done' ? 'Doğrulandı' : human === 'error' ? 'Bağlantı kurulamadı, tekrar işaretleyin' : ''}
          </span>
        </label>
      )}
    </div>
  )
})
