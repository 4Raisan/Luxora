import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'
import { accountPaths, publicPages, siteOrigin } from '../src/siteRoutes.mjs'
import { structuredDataByPath } from '../src/structuredData.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const cache = await mkdtemp(join(root, 'node_modules', '.prerender-'))
const pages = Object.values(publicPages)

function escapeMarkup(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

try {
  const template = await readFile(join(dist, 'index.html'), 'utf8')
  if (!template.includes('<!-- page-metadata -->') || !template.includes('<div id="root"></div>')) {
    throw new Error('The built HTML is missing a prerender placeholder')
  }
  await build({
    root,
    ssr: { noExternal: ['gsap'] },
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: cache,
      copyPublicDir: false,
    },
  })
  const { renderPage } = await import(pathToFileURL(join(cache, 'entry-server.js')).href)

  for (const { path, title, description } of pages) {
    const content = await renderPage(path)
    if (!/<h1[\s>]/.test(content)) {
      throw new Error(`Prerendered page ${path} has no main heading`)
    }
    const structuredData = structuredDataByPath[path]
    const schema = structuredData
      ? `\n    <script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`
      : ''
    const html = template
      .replace('<title>Luxora</title>', () => `<title>${escapeMarkup(title)}</title>`)
      .replace('<!-- page-metadata -->', () =>
        `<meta name="description" content="${escapeMarkup(description)}">\n    <link rel="canonical" href="${siteOrigin}${path}">${schema}`)
      .replace('<div id="root"></div>', () => `<div id="root" data-prerendered>${content}</div>`)
    await writeFile(join(dist, path === '/' ? 'index.html' : `${path.slice(1)}.html`), html)
  }

  const accountShell = template.replace('<!-- page-metadata -->', '<meta name="robots" content="noindex">')
  for (const path of Object.values(accountPaths)) {
    await writeFile(join(dist, `${path.slice(1)}.html`), accountShell)
  }

  const urls = pages.map(({ path }) => `  <url><loc>${escapeMarkup(siteOrigin + path)}</loc></url>`)
  await writeFile(join(dist, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'))
  await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`)
} finally {
  await rm(cache, { recursive: true, force: true })
}
