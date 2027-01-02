// Dil okulu fiyat listelerinden türetilen değerler ve listelerin ortak notları.
// Fiyat sayfaları ve şehir sayfaları (LanguageCity.tsx) aynı hesapları buradan kullanır.
import { sampleTotal, type PriceCity } from './schoolPrices'

export const minOf = (xs: (number | null | undefined)[]) => {
  const n = xs.filter((x): x is number => typeof x === 'number')
  return n.length ? Math.min(...n) : null
}
export const minHomestay = (c: PriceCity) => minOf(c.schools.map((s) => s.homestay))
export const minSample = (c: PriceCity, w: number) => minOf(c.schools.map((s) => sampleTotal(s, w)))

export const listNotes = [
  'Fiyatlar okulların yayımladığı liste fiyatlarıdır; yalnızca eğitim ücretini gösterir. Konaklama ve tek seferlik ücretler ayrı tablodadır.',
  'Listede yer alması, Tampa’nın okulun temsilcisi olduğu anlamına gelmez. Kayıt öncesinde kontenjanı, güncel fiyatı ve varsa kampanyayı okulla teyit ediyoruz.',
  'Uçak bileti, vize, sigorta, sınav ücreti ve kişisel harcamalar dahil değildir.',
]
