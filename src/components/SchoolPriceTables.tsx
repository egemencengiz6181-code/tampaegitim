// Dil okulu fiyat tabloları. Tek veri kaynağı src/data/schoolPrices.ts; hem ülke fiyat listeleri
// hem İngiltere şehir sayfaları bu bileşenleri kullanır, rakam kopyalanmaz.
import { formatDate } from '../data/blog'
import { formatPrice } from '../data/packages'
import { priceListYear, priceListChecked, courseTotal, sampleTotal, type PriceCity } from '../data/schoolPrices'

export function Checked() {
  return <p className="muted small">Fiyatlar son kontrol: <time dateTime={priceListChecked}>{formatDate(priceListChecked)}</time></p>
}

/* ---------- Tablolar (mobilde kart görünümü) ---------- */
export function TuitionTable({ c }: { c: PriceCity }) {
  const m = (n: number | null) => (n === null ? 'Teklif alın' : `${formatPrice(n)} ${c.currency}`)
  return (
    <div className="tablewrap">
      <table className="ctable ctable--auto ctable--fees">
        <caption className="sr-only">{c.name} dil okullarının süreye göre toplam eğitim ücretleri</caption>
        <thead>
          <tr><th scope="col">Okul ve program</th>{c.weeks.map((w) => <th key={w} scope="col">{w} hafta</th>)}</tr>
        </thead>
        <tbody>
          {c.schools.flatMap((s) => s.courses.map((k, i) => (
            <tr key={`${s.school}-${i}`}>
              <th scope="row">
                {s.school}{s.year !== priceListYear && <span className="tag">{s.year} fiyatı</span>}
                <small>{k.name} · {k.hours === 'Yoğun' ? 'yoğun program' : `haftada ${k.hours}`}</small>
                {k.note && <small>{k.note}</small>}
              </th>
              {c.weeks.map((w) => <td key={w} data-label={`${w} hafta`}>{m(courseTotal(k, w))}</td>)}
            </tr>
          )))}
        </tbody>
      </table>
    </div>
  )
}

export function StayTable({ c }: { c: PriceCity }) {
  const m = (n?: number) => (n ? `${formatPrice(n)} ${c.currency}` : undefined)
  return (
    <div className="tablewrap">
      <table className="ctable ctable--auto ctable--fees">
        <caption className="sr-only">{c.name} dil okullarında haftalık konaklama ve tek seferlik ücretler</caption>
        <thead>
          <tr><th scope="col">Okul</th><th scope="col">Aile yanı (hafta)</th><th scope="col">Yurt (hafta)</th><th scope="col">Kayıt</th><th scope="col">Konaklama rezervasyonu</th></tr>
        </thead>
        <tbody>
          {c.schools.map((s) => (
            <tr key={s.school}>
              <th scope="row">{s.school}{s.homestayMeals && <small>Aile yanı: {s.homestayMeals}</small>}</th>
              <td data-label="Aile yanı (hafta)">{m(s.homestay) ?? '—'}</td>
              <td data-label="Yurt (hafta)">{m(s.residence) ?? 'Listede yok'}</td>
              <td data-label="Kayıt">{m(s.registration) ?? 'Listede yok'}</td>
              <td data-label="Konaklama rezervasyonu">{m(s.accommodationFee) ?? 'Listede yok'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function SampleTable({ c }: { c: PriceCity }) {
  const rows = c.schools
    .map((s) => ({ s, four: sampleTotal(s, 4), twelve: sampleTotal(s, 12) }))
    .filter((r) => r.four !== null)
    .sort((a, b) => a.four! - b.four!)
  return (
    <div className="tablewrap">
      <table className="ctable ctable--auto ctable--fees">
        <caption className="sr-only">{c.name} için örnek toplam bütçeler</caption>
        <thead><tr><th scope="col">Okul</th><th scope="col">4 hafta toplam</th><th scope="col">12 hafta toplam</th></tr></thead>
        <tbody>
          {rows.map(({ s, four, twelve }) => (
            <tr key={s.school}>
              <th scope="row">{s.school}<small>{s.courses[0].name}, haftada {s.courses[0].hours}</small></th>
              <td data-label="4 hafta toplam">{formatPrice(four!)} {c.currency}</td>
              <td data-label="12 hafta toplam">{twelve ? `${formatPrice(twelve)} ${c.currency}` : 'Teklif alın'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
