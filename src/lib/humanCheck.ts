// Yerleşik insan doğrulamasının tarayıcı tarafı (sunucu: functions/_lib/human.js).

const BATCH = 256

function leadingZeroBits(bytes: Uint8Array) {
  let n = 0
  for (const b of bytes) {
    if (b) return n + Math.clz32(b) - 24
    n += 8
  }
  return n
}

/** Soruyu sunucudan alır ve çözer; dönen değer formla birlikte gönderilir. */
export async function solveHumanCheck(): Promise<string> {
  const res = await fetch('/api/challenge', { cache: 'no-store' })
  if (!res.ok) throw new Error(`Doğrulama sorusu alınamadı (${res.status})`)
  const { challenge } = (await res.json()) as { challenge: string }
  const bits = Number(challenge.split('.')[2])
  const te = new TextEncoder()
  for (let start = 0; ; start += BATCH) {
    const hashes = await Promise.all(Array.from({ length: BATCH }, (_, i) => crypto.subtle.digest('SHA-256', te.encode(`${challenge}.${start + i}`))))
    const hit = hashes.findIndex((h) => leadingZeroBits(new Uint8Array(h)) >= bits)
    if (hit >= 0) return `${challenge}.${start + hit}`
  }
}
