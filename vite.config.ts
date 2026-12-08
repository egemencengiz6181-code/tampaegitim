import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

/**
 * Yerel geliştirmede /api/admin/* ve /api/lead isteklerini Cloudflare Pages Functions ile aynı işi yapan
 * Node sürümleriyle (api/ klasörü) karşılar; üretimde bu yollar functions/ klasöründeki Pages Functions'a gider.
 * GITHUB_TOKEN tanımlı değilse yazılar doğrudan content/blog klasörüne kaydedilir;
 * LEAD_WEBHOOK_URL tanımlı değilse form başvuruları yalnızca konsola yazılır.
 */
function adminApi(): Plugin {
  const routes = new Set(['admin/login', 'admin/logout', 'admin/me', 'admin/posts', 'admin/status', 'lead'])
  const middleware: Connect.NextHandleFunction = async (req, res, next) => {
    const name = req.url?.match(/^\/api\/((?:admin\/)?[a-z]+)(?:[?#]|$)/)?.[1]
    if (!name || !routes.has(name)) return next()
    const mod = await import(pathToFileURL(path.resolve('api', `${name}.js`)).href)
    await mod.default(req, res)
  }
  return {
    name: 'tampa-admin-api',
    configureServer: (server) => void server.middlewares.use(middleware),
    configurePreviewServer: (server) => void server.middlewares.use(middleware),
  }
}

/**
 * content/blog/<slug>.json?meta → yazının liste bilgileri (SSS'siz). Menü ve ana sayfa tüm yazıların
 * bilgisini kullandığı için SSS metinleri ana pakete girmez; yalnızca yazı sayfasında yüklenir.
 */
function blogMeta(): Plugin {
  const PREFIX = '\0blog-meta:'
  return {
    name: 'tampa-blog-meta',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (!source.endsWith('.json?meta')) return null
      const r = await this.resolve(source.replace(/\?meta$/, ''), importer, { skipSelf: true })
      return r && PREFIX + r.id.replace(/\.json$/, '')
    },
    load(id) {
      if (!id.startsWith(PREFIX)) return null
      const file = `${id.slice(PREFIX.length)}.json`
      this.addWatchFile(file)
      const { faqs: _faqs, focusKeyword: _focus, ...meta } = JSON.parse(fs.readFileSync(file, 'utf8'))
      return `export default ${JSON.stringify(meta)}`
    },
  }
}

// Sitemap ve sayfa bazlı statik HTML üretimi scripts/prerender.mjs içinde yapılır.
export default defineConfig(({ mode }) => {
  // .env.local içindeki ADMIN_*, GITHUB_* ve LEAD_* değişkenleri yalnızca sunucu tarafında (API) kullanılır
  const env = loadEnv(mode, process.cwd(), ['ADMIN_', 'GITHUB_', 'LEAD_'])
  for (const [k, v] of Object.entries(env)) process.env[k] ??= v
  return {
    plugins: [blogMeta(), react(), adminApi()],
    ssr: {
      noExternal: ['@fontsource-variable/bricolage-grotesque', '@fontsource-variable/instrument-sans', '@fontsource/jetbrains-mono'],
    },
  }
})
