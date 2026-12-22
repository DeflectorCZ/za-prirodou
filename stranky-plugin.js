// Při sestavení udělá pro každou stránku vlastní HTML s titulkem, popisem a náhledem
// a z téhož seznamu vytvoří sitemap.xml. Texty se píšou v src/data/stranky.js.
//
// Proč to nejde až v prohlížeči: Facebook, WhatsApp a další nespouští JavaScript,
// vidí jen to, co je v HTML od začátku.
import fs from 'node:fs'
import path from 'node:path'
import pages, { pageMeta, SITE_URL, SITE_NAME } from './src/data/stranky.js'

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function headTags(meta) {
  const property = (name, value) => `<meta property="${name}" content="${escape(value)}">`

  return [
    `<title>${escape(meta.title)}</title>`,
    meta.description && `<meta name="description" content="${escape(meta.description)}">`,
    meta.url && `<link rel="canonical" href="${meta.url}">`,
    property('og:type', meta.article ? 'article' : 'website'),
    property('og:site_name', SITE_NAME),
    property('og:locale', 'cs_CZ'),
    property('og:title', meta.shareTitle),
    meta.description && property('og:description', meta.description),
    meta.url && property('og:url', meta.url),
    property('og:image', meta.image),
    property('og:image:width', '1200'),
    property('og:image:height', '630'),
    '<meta name="twitter:card" content="summary_large_image">'
  ].filter(Boolean).join('\n    ')
}

// Adresy podle souborů: src/pages/blog/index.vue -> /blog, src/pages/recenze.vue -> /recenze
function pagesOnDisk(folder) {
  return fs.readdirSync(folder, { recursive: true })
    .map((file) => file.replace(/\\/g, '/'))
    .filter((file) => file.endsWith('.vue') && !file.includes('['))
    .map((file) => `/${file.slice(0, -4)}`.replace(/\/index$/, '') || '/')
}

export default function strankyPlugin() {
  let config

  return {
    name: 'stranky-meta',
    apply: 'build',
    configResolved(resolved) {
      config = resolved
    },
    closeBundle() {
      const dist = path.resolve(config.root, config.build.outDir)
      const template = path.join(dist, 'index.html')
      if (!fs.existsSync(template)) return

      const html = fs.readFileSync(template, 'utf8')
      const known = pages.map((page) => page.path)
      const onDisk = pagesOnDisk(path.resolve(config.root, 'src/pages'))

      for (const page of pages) {
        if (!onDisk.includes(page.path)) config.logger.warn(`[stranky] ${page.path} je v stranky.js, ale stránka neexistuje`)
        if (page.image && !fs.existsSync(path.join(dist, 'nahledy', page.image))) {
          config.logger.warn(`[stranky] ${page.path}: chybí obrázek public/nahledy/${page.image}`)
        }
      }

      for (const address of onDisk) {
        if (!known.includes(address)) config.logger.warn(`[stranky] ${address} nemá titulek, doplň ho do src/data/stranky.js`)
        const folder = path.join(dist, address)
        fs.mkdirSync(folder, { recursive: true })
        fs.writeFileSync(path.join(folder, 'index.html'), html.replace(/<title>[\s\S]*?<\/title>/, () => headTags(pageMeta(address))))
      }

      const urls = pages.map((page) => `  <url><loc>${SITE_URL}${page.path}</loc></url>`).join('\n')
      fs.writeFileSync(
        path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      )
    }
  }
}
