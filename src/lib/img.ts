// -320, -640, -720 ve -960 boyutları build sırasında scripts/optimize-images.mjs üretir; yerel geliştirmede (vite dev) yoktur.
const built = !import.meta.env.DEV
const isLocalJpg = (src: string) => src.startsWith('/img/') && src.endsWith('.jpg')
const size = (src: string, w: number) => src.replace(/\.jpg$/, `-${w}.jpg`)
/** Bu klasörlerde -800 sürümü yoktur; asıl dosya zaten ~960px. */
const noMedium = (src: string) => /^\/img\/(konaklama|students)\//.test(src)

type Img = { src: string; srcSet?: string; sizes?: string }

/** Kart görselleri için responsive kaynak seti (640 / 800 / 1400 px). */
export function cardImg(src: string, sizes = '(max-width: 600px) 92vw, 420px'): Img {
  if (!isLocalJpg(src)) return { src }
  if (noMedium(src)) return built ? { src, srcSet: `${size(src, 720)} 720w, ${src} 960w`, sizes } : { src }
  const small = built ? `${size(src, 640)} 640w, ` : ''
  return { src: size(src, 800), srcSet: `${small}${size(src, 800)} 800w, ${src} 1400w`, sizes }
}

/** Tam genişlik kapak görseli (960 / 1400 px). */
export function heroImg(src: string): Img {
  if (!built || !isLocalJpg(src) || noMedium(src)) return { src }
  return { src, srcSet: `${size(src, 960)} 960w, ${src} 1400w`, sizes: '100vw' }
}

/** Menü ve listelerdeki küçük blog kapakları (public/img/blog). */
export const thumbImg = (src: string) => (isLocalJpg(src) ? size(src, built && src.startsWith('/img/blog/') ? 320 : 800) : src)
