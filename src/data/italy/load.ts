// İtalya bölümü içerik dosyaları: her sayfa yalnızca kendi dosyasını ayrı bir chunk olarak yükler.
import type { ItalyArticle } from './types'
import type { ItalyFile } from './index'

export const italyLoaders: Record<ItalyFile, () => Promise<ItalyArticle[]>> = {
  genel: () => import('./genel').then((m) => m.genel),
  'bolumler-a': () => import('./bolumler-a').then((m) => m.bolumlerA),
  'bolumler-b': () => import('./bolumler-b').then((m) => m.bolumlerB),
  hizmetler: () => import('./hizmetler').then((m) => m.hizmetler),
  sinavlar: () => import('./sinavlar').then((m) => m.sinavlar),
  'rehber-a': () => import('./rehber-a').then((m) => m.rehberA),
  'rehber-b': () => import('./rehber-b').then((m) => m.rehberB),
  'rehber-c': () => import('./rehber-c').then((m) => m.rehberC),
}
