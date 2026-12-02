// Üniversite sayfalarının tam içeriği. İstemci tarafında yalnızca üniversite sayfası (load.ts üzerinden)
// ilgili dosyayı yükler; diğer sayfalar list.ts'deki hafif listeyi kullanır. Bu dosya prerender kontrolü içindir.
import type { University } from './types'
import { ingiltereLondraUnis } from './ingiltere-londra'
import { ingiltereBolgeUnis } from './ingiltere-bolge'
import { almanyaUnis } from './almanya'
import { italyaMacaristanUnis } from './italya-macaristan'
import { italya1Unis } from './italya-1'
import { italya2Unis } from './italya-2'
import { italya3Unis } from './italya-3'
import { italya4Unis } from './italya-4'
import { italya5Unis } from './italya-5'
import { italya6Unis } from './italya-6'
import { italya7Unis } from './italya-7'
import { italya8Unis } from './italya-8'
import { polonyaAvusturyaUnis } from './polonya-avusturya'
import { kuzeyAmerikaUnis } from './kuzey-amerika'
import { asyaUnis } from './asya'
import { universityList } from './list'

export const universities: University[] = [
  ...ingiltereLondraUnis,
  ...ingiltereBolgeUnis,
  ...almanyaUnis,
  ...italyaMacaristanUnis,
  ...italya1Unis,
  ...italya2Unis,
  ...italya3Unis,
  ...italya4Unis,
  ...italya5Unis,
  ...italya6Unis,
  ...italya7Unis,
  ...italya8Unis,
  ...polonyaAvusturyaUnis,
  ...kuzeyAmerikaUnis,
  ...asyaUnis,
]

/** list.ts ile tam içerik aynı üniversiteleri mi içeriyor? Prerender'da kontrol edilir; boş dizi = sorun yok. */
export function universityListMismatch(): string[] {
  const key = (u: { country: string; slug: string }) => `${u.country}/${u.slug}`
  const full = new Set(universities.map(key))
  const light = new Set(universityList.map(key))
  return [...[...full].filter((k) => !light.has(k)).map((k) => `list.ts'de eksik: ${k}`), ...[...light].filter((k) => !full.has(k)).map((k) => `içerik dosyasında eksik: ${k}`)]
}
