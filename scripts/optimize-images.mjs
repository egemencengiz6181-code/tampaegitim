// Build sonrası: dist/img altındaki görsellerden küçük boyutlar ve WebP kopyaları üretir (depoya eklenmez).
//  - kart görselleri  → <ad>-640.jpg, küçük blog resimleri → <ad>-320.jpg, kapak görselleri → <ad>-960.jpg  (src/lib/img.ts bu adları kullanır)
//  - her jpg/png      → <dosya>.webp; worker/index.js destekleyen tarayıcılara aynı adresten WebP gönderir
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve('dist/img')
const files = (await fs.readdir(root, { recursive: true })).filter((f) => /\.(jpg|png)$/.test(f))

/** Üretilecek genişlikler; src/lib/img.ts ile aynı kural. */
function widths(f) {
  if (!f.endsWith('.jpg') || f.endsWith('-800.jpg') || /^(brand|logos)\//.test(f)) return []
  if (f.startsWith('hero/')) return [960]
  if (/^(konaklama|students)\//.test(f)) return [720]
  return f.startsWith('blog/') ? [320, 640, 960] : [640, 960]
}

let saved = 0
let made = 0
async function webp(input, out, originalSize, quality = 68) {
  const buf = await sharp(input).webp({ quality, alphaQuality: 90, effort: 2 }).toBuffer()
  if (buf.length >= originalSize) return
  await fs.writeFile(out, buf)
  saved += originalSize - buf.length
  made++
}

async function work(rel) {
  const f = rel.split(path.sep).join('/')
  const src = path.join(root, rel)
  const input = await fs.readFile(src)
  await webp(input, `${src}.webp`, input.length)
  for (const w of widths(f)) {
    const out = src.replace(/\.jpg$/, `-${w}.jpg`)
    const resized = sharp(input).resize({ width: w, withoutEnlargement: true })
    const jpg = await resized.clone().jpeg({ quality: 74 }).toBuffer()
    await fs.writeFile(out, jpg)
    // 960px sürümler yalnızca koyu katmanın altındaki kapaklarda kullanılır; düşük kalite fark edilmez.
    // WebP küçük JPEG'den değil asıl görselden üretilir (çift sıkıştırma olmasın)
    await webp(await resized.clone().png({ compressionLevel: 0 }).toBuffer(), `${out}.webp`, jpg.length, w === 960 ? 55 : 68)
  }
}

const queue = [...files]
await Promise.all(Array.from({ length: os.availableParallelism() }, async () => {
  for (let f = queue.pop(); f; f = queue.pop()) await work(f)
}))
console.log(`görseller: ${files.length} kaynak, ${made} WebP, toplam ${(saved / 1048576).toFixed(0)} MB daha küçük`)
