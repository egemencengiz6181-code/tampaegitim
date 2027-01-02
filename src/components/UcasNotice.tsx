import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import { ukUcas2027 } from '../data/uk'

const switches = [Date.parse(ukUcas2027.equalConsiderationAt), Date.parse(ukUcas2027.mainCycleEndsAt)]
const phaseNow = () => switches.filter((t) => Date.now() >= t).length

/**
 * UCAS eşit değerlendirme tarihi için geçici duyuru (ana sayfa ve /lisans-programlari/ingiltere).
 * Statik HTML'de ilk metin durur; 13 Ocak 21.00'de metin değişir, 30 Haziran 20.00'de (Türkiye saati) duyuru gizlenir.
 * İkisi de ziyaretçinin tarayıcısında kendiliğinden olur, yeni yayın gerekmez.
 */
export function UcasNotice() {
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>
    const tick = () => {
      const p = phaseNow()
      setPhase(p)
      // setTimeout en fazla ~24,8 gün sayar; daha uzaktaki geçişi sonraki sayfa açılışı yakalar
      const left = (switches[p] ?? Infinity) - Date.now()
      if (left < 2 ** 31) t = setTimeout(tick, left)
    }
    t = setTimeout(tick, 0)
    return () => clearTimeout(t)
  }, [])
  if (phase === 2) return null
  const passed = phase === 1
  return (
    <aside className="ucasbar" aria-label="UCAS başvuru takvimi">
      <div className="container ucasbar__in">
        <Icon name="calendar" size={22} />
        {passed ? (
          <p><strong>13 Ocak’ı kaçırdıysanız:</strong> yer kalan bölümlere hâlâ başvurabilirsiniz, ama değerlendirme garantisi yok.</p>
        ) : (
          <p><strong>UCAS eşit değerlendirme tarihi: 13 Ocak 2027, 21.00 (Türkiye saati).</strong> 15 Ekim son tarihli bölümler hariç.</p>
        )}
        <Link to="/blog/ucas-13-ocak-sonrasi-basvuru" className="textlink">{passed ? '13 Ocak sonrası başvuru' : 'UCAS 13 Ocak rehberi'} <Icon name="arrow" size={15} /></Link>
      </div>
    </aside>
  )
}
