// Üniversite sayfası rotası, yalnızca ilgili ülke dosyasını ayrı bir chunk olarak yükler.
import type { University } from './types'
import type { UniversityFile } from './list'

export const universityLoaders: Record<UniversityFile, () => Promise<University[]>> = {
  'ingiltere-londra': () => import('./ingiltere-londra').then((m) => m.ingiltereLondraUnis),
  'ingiltere-bolge': () => import('./ingiltere-bolge').then((m) => m.ingiltereBolgeUnis),
  almanya: () => import('./almanya').then((m) => m.almanyaUnis),
  'italya-macaristan': () => import('./italya-macaristan').then((m) => m.italyaMacaristanUnis),
  'italya-1': () => import('./italya-1').then((m) => m.italya1Unis),
  'italya-2': () => import('./italya-2').then((m) => m.italya2Unis),
  'italya-3': () => import('./italya-3').then((m) => m.italya3Unis),
  'italya-4': () => import('./italya-4').then((m) => m.italya4Unis),
  'italya-5': () => import('./italya-5').then((m) => m.italya5Unis),
  'italya-6': () => import('./italya-6').then((m) => m.italya6Unis),
  'italya-7': () => import('./italya-7').then((m) => m.italya7Unis),
  'italya-8': () => import('./italya-8').then((m) => m.italya8Unis),
  'polonya-avusturya': () => import('./polonya-avusturya').then((m) => m.polonyaAvusturyaUnis),
  'kuzey-amerika': () => import('./kuzey-amerika').then((m) => m.kuzeyAmerikaUnis),
  asya: () => import('./asya').then((m) => m.asyaUnis),
}
