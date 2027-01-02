import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import { ukUcas2027 } from '../data/uk'

const deadline = Date.parse(ukUcas2027.equalConsiderationAt)

/**
 * UCAS eşit değerlendirme tarihi için geçici duyuru (ana sayfa ve /lisans-programlari/ingiltere).
 * Statik HTML'de tarih öncesi metin durur; tarih geçince metin ziyaretçinin tarayıcısında kendiliğinden değişir, yeni yayın gerekmez.
 * Haziran 2027 sonunda (ana başvuru dönemi kapanınca) kaldırın.
 */
export function UcasNotice() {
  const [passed, setPassed] = useState(false)
  useEffect(() => {
    const left = deadline - Date.now()
    // setTimeout en fazla ~24,8 gün sayar; süre dolmuşsa hemen çalışır
    if (left > 2 ** 31 - 1) return
    const t = setTimeout(() => setPassed(true), Math.max(left, 0))
    return () => clearTimeout(t)
  }, [])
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
