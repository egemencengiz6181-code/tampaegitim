import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'
import { site } from '../data/site'

type Post = { id: string; image: string; url: string; video: boolean; caption: string }

const profile = site.socials.find((s) => s.key === 'instagram')?.href ?? 'https://www.instagram.com/'
const handle = profile.replace(/\/+$/, '').split('/').pop()

/**
 * Footer'daki Instagram akışı: son 9 gönderi /api/instagram üzerinden (sunucu 1 saat önbellekler).
 * Footer ekrana yaklaşınca yüklenir. Token tanımlı değilse veya liste boşsa hiçbir şey göstermez.
 */
export function InstagramFeed() {
  const ref = useRef<HTMLDivElement>(null)
  const [posts, setPosts] = useState<Post[]>([])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let cancelled = false
    const load = () =>
      fetch('/api/instagram')
        .then((r) => (r.ok ? r.json() : null))
        .then((d: { posts?: Post[] } | null) => !cancelled && Array.isArray(d?.posts) && setPosts(d.posts.slice(0, 9)))
        .catch(() => {})
    if (!('IntersectionObserver' in window)) {
      load()
      return () => void (cancelled = true)
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect()
        load()
      }
    }, { rootMargin: '600px' })
    io.observe(el)
    return () => {
      cancelled = true
      io.disconnect()
    }
  }, [])

  return (
    <div ref={ref} className="footer__ig" hidden={!posts.length}>
      {posts.length > 0 && (
        <>
          <div className="footer__ighead">
            <p className="footer__h">Instagram’da Tampa</p>
            <a href={profile} target="_blank" rel="noopener noreferrer" className="textlink textlink--light">
              <Icon name="instagram" size={16} /> @{handle} takip edin <Icon name="arrow" size={15} />
            </a>
          </div>
          <ul className="footer__iggrid">
            {posts.map((p) => (
              <li key={p.id}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.caption ? `Instagram gönderisi: ${p.caption}` : 'Instagram gönderisi'}>
                  <img src={p.image} alt={p.caption || 'Tampa Yurtdışı Eğitim Instagram gönderisi'} width="200" height="200" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                  {p.video && <span className="footer__igvideo" aria-hidden="true">▶</span>}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
