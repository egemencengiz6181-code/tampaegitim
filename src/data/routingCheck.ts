// Prerender kontrolü: routing.ts'deki rota eşlemeleri liste dosyalarıyla uyumlu mu?
import { languageCityList } from './languageCities/list'
import { universityList } from './universities/list'
import { glossaryGuides } from './glossary'
import { localPages } from './local'
import { priceList } from './prices/list'
import { posts } from './blog'
import { programs } from './programs'
import { languageCityRouting, universityRouting, universitySlugRouting, glossaryRouting, localSlugs, priceRouting, italyRouting } from './routing'
import { italyList, italyPath } from './italy'

/** routing.ts (ana paketteki rota eşlemeleri) liste dosyalarıyla uyumlu mu? Boş dizi = sorun yok. */
export function routingMismatch(): string[] {
  const out: string[] = []
  const check = (name: string, list: { country: string; file: string }[], map: Record<string, string[]>) => {
    for (const x of list) if (!map[x.country]?.includes(x.file)) out.push(`routing.ts > ${name}: ${x.country} → ${x.file} eksik`)
    for (const [c, files] of Object.entries(map)) for (const f of files) if (!list.some((x) => x.country === c && x.file === f)) out.push(`routing.ts > ${name}: ${c} → ${f} fazla`)
  }
  check('languageCityRouting', languageCityList, languageCityRouting)
  check('universityRouting', universityList, universityRouting)
  for (const [country, map] of Object.entries(universitySlugRouting)) {
    for (const u of universityList.filter((x) => x.country === country)) if (map[u.slug] !== u.file) out.push(`routing.ts > universitySlugRouting: ${country}/${u.slug} eksik/farklı`)
    for (const s of Object.keys(map)) if (!universityList.some((u) => u.country === country && u.slug === s)) out.push(`routing.ts > universitySlugRouting: ${country}/${s} fazla`)
  }
  for (const m of italyList) if (italyRouting[italyPath(m).slice(1)] !== m.file) out.push(`routing.ts > italyRouting: ${italyPath(m)} eksik/farklı`)
  for (const p of Object.keys(italyRouting)) if (!italyList.some((m) => italyPath(m).slice(1) === p)) out.push(`routing.ts > italyRouting: ${p} fazla`)
  for (const g of glossaryGuides) if (glossaryRouting[g.slug] !== g.file) out.push(`routing.ts > glossaryRouting: ${g.slug} eksik/farklı`)
  for (const s of Object.keys(glossaryRouting)) if (!glossaryGuides.some((g) => g.slug === s)) out.push(`routing.ts > glossaryRouting: ${s} fazla`)
  const ls = localPages.map((l) => l.slug).sort().join(), rs = [...localSlugs].sort().join()
  if (ls !== rs) out.push('routing.ts > localSlugs local.ts ile uyuşmuyor')
  for (const p of priceList) if (priceRouting[p.slug]?.file !== p.file || priceRouting[p.slug]?.country !== p.country) out.push(`routing.ts > priceRouting: ${p.slug} eksik/farklı`)
  for (const s of Object.keys(priceRouting)) if (!priceList.some((p) => p.slug === s)) out.push(`routing.ts > priceRouting: ${s} fazla`)
  // Görsel tekrarı: her blog kapağı tek bir yazıda kullanılmalı ve program görselleriyle çakışmamalı.
  const seen = new Map<string, string>()
  for (const pr of programs) for (const img of [pr.image, pr.portrait]) if (img) seen.set(img, `program:${pr.key}`)
  for (const p of posts) {
    const prev = seen.get(p.image)
    if (prev) out.push(`blog kapağı tekrar ediyor: ${p.image} (${p.slug} ve ${prev})`)
    seen.set(p.image, p.slug)
  }
  return out
}
