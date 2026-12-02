// İtalya bölümünün tam içeriği: yalnızca prerender kontrolü içindir (istemci tarafı load.ts ile yükler).
import { genel } from './genel'
import { bolumlerA } from './bolumler-a'
import { bolumlerB } from './bolumler-b'
import { hizmetler } from './hizmetler'
import { sinavlar } from './sinavlar'
import { rehberA } from './rehber-a'
import { rehberB } from './rehber-b'
import { rehberC } from './rehber-c'
import type { ItalyArticle } from './types'
import { italyList, italyPath, type ItalyFile } from './index'

const byFile: Record<ItalyFile, ItalyArticle[]> = {
  genel, 'bolumler-a': bolumlerA, 'bolumler-b': bolumlerB, hizmetler, sinavlar, 'rehber-a': rehberA, 'rehber-b': rehberB, 'rehber-c': rehberC,
}

/** index.ts listesi ile içerik dosyaları uyumlu mu? Boş dizi = sorun yok. */
export function italyListMismatch(): string[] {
  const out: string[] = []
  for (const m of italyList) {
    if (!byFile[m.file].some((a) => a.kind === m.kind && a.slug === m.slug)) out.push(`italy/${m.file}.ts'de eksik: ${italyPath(m)}`)
  }
  for (const [f, list] of Object.entries(byFile)) {
    for (const a of list) if (!italyList.some((m) => m.kind === a.kind && m.slug === a.slug && m.file === f)) out.push(`italy/index.ts'de eksik/farklı: ${italyPath(a)} (${f})`)
  }
  return out
}
