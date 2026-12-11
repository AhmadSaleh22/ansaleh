/**
 * Runs after `vite build`. Writes dist/<route>/index.html for every page, each with its own
 * <title>, description, canonical URL and Open Graph / Twitter tags, so shared links and
 * search engines see the right page before any JavaScript runs.
 *
 * Set SITE_URL to the live domain when building (for example SITE_URL=https://example.com npm run build).
 * Without it, URLs stay relative, which works on the site but not in most link previews.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const content = join(root, 'src', 'content')
const SITE_URL = (process.env.SITE_URL ?? '').replace(/\/$/, '')
const NAME = 'Ahmad Saleh'

const template = readFileSync(join(dist, 'index.html'), 'utf8')

function frontmatter(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw)
  const data = {}
  if (!m) return data
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i < 1) continue
    let v = line.slice(i + 1).trim()
    if (/^(['"]).*\1$/.test(v)) v = v.slice(1, -1)
    data[line.slice(0, i).trim()] = v
  }
  return data
}

function markdown(dir) {
  const path = join(content, dir)
  if (!existsSync(path)) return []
  return readdirSync(path)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => ({ slug: f.replace(/\.md$/, ''), ...frontmatter(readFileSync(join(path, f), 'utf8')) }))
}

/** Reads slug, company, role and summary from src/content/experience.ts without running TypeScript. */
function experience() {
  const src = readFileSync(join(content, 'experience.ts'), 'utf8')
  const field = (block, key) => (new RegExp(`${key}:\\s*'((?:[^'\\\\]|\\\\.)*)'`).exec(block) ?? [])[1]
  return src
    .split(/\n  \{\n/)
    .slice(1)
    .map((block) => ({ slug: field(block, 'slug'), company: field(block, 'company'), role: field(block, 'role'), summary: field(block, 'summary') }))
    .filter((r) => r.slug)
}

const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const abs = (path) => (SITE_URL ? SITE_URL + path : path)
/** Netlify serves dist/<route>/index.html at /<route>/, so links and the sitemap use the trailing slash. */
const pretty = (path) => (path === '/' ? '/' : `${path}/`)

function page({ path, title, description, image = '/og.png', type = 'website', jsonLd }) {
  const fullTitle = title ? `${title} · ${NAME}` : `${NAME} · Senior Software Engineer & Consultant`
  let html = template
  const set = (re, value) => {
    html = html.replace(re, (_m, before, _old, after) => `${before}${escape(value)}${after}`)
  }
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(fullTitle)}</title>`)
  set(/(<meta name="description" content=")([^"]*)(")/, description)
  set(/(<link rel="canonical" href=")([^"]*)(")/, abs(pretty(path)))
  set(/(<meta property="og:type" content=")([^"]*)(")/, type)
  set(/(<meta property="og:title" content=")([^"]*)(")/, fullTitle)
  set(/(<meta property="og:description" content=")([^"]*)(")/, description)
  set(/(<meta property="og:url" content=")([^"]*)(")/, abs(pretty(path)))
  set(/(<meta property="og:image" content=")([^"]*)(")/, abs(image))
  set(/(<meta name="twitter:title" content=")([^"]*)(")/, fullTitle)
  set(/(<meta name="twitter:description" content=")([^"]*)(")/, description)
  set(/(<meta name="twitter:image" content=")([^"]*)(")/, abs(image))
  if (jsonLd) html = html.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>\n  </head>`)
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  return path
}

const defaultDescription = /<meta name="description" content="([^"]*)"/.exec(template)?.[1] ?? ''
// Structured data for the home page, so Google can connect the name, site, LinkedIn and GitHub.
const homeJsonLd = SITE_URL
  ? {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: NAME,
          url: `${SITE_URL}/`,
          image: `${SITE_URL}/og.png`,
          jobTitle: 'Senior Software Engineer',
          description: defaultDescription,
          address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
          knowsAbout: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Google Cloud', '3D web visualization', 'Software consulting'],
          sameAs: ['https://www.linkedin.com/in/ahmadnsaleh/', 'https://github.com/AhmadSaleh22/'],
        },
        { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: NAME, publisher: { '@id': `${SITE_URL}/#person` } },
        {
          '@type': 'ProfilePage',
          url: `${SITE_URL}/`,
          mainEntity: { '@id': `${SITE_URL}/#person` },
        },
      ],
    }
  : undefined
const written = [page({ path: '/', description: defaultDescription, jsonLd: homeJsonLd })]

written.push(
  page({
    path: '/hire',
    title: 'Hire a senior software engineer or consultant',
    description:
      'Hire Ahmad Saleh, a senior software engineer in Cairo: React, TypeScript, Node.js, Python, AWS, GCP and 3D industrial visualization. Open to full-time roles and consulting.',
    jsonLd: SITE_URL && {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/hire/#service`,
      name: `${NAME}, software engineering and consulting`,
      url: `${SITE_URL}/hire/`,
      provider: { '@id': `${SITE_URL}/#person` },
      areaServed: 'Worldwide',
      serviceType: ['Software engineering', 'Web application development', 'Engineering consulting', 'CI/CD and release quality'],
      email: 'dev.ahmadsaleh@gmail.com',
    },
  }),
)

written.push(
  page({
    path: '/work',
    title: 'Work',
    description: 'Case studies by Ahmad Saleh: products designed and built end to end, websites for clients, and systems built inside companies, each with its real screens.',
  }),
)

for (const w of markdown('work')) {
  const result = [w.figure, w.figureLabel].filter(Boolean).join(' ')
  written.push(
    page({
      path: `/work/${w.slug}`,
      title: w.title,
      description: w.summary || `Case study: ${w.company}, ${w.role}. ${result ? result.charAt(0).toUpperCase() + result.slice(1) + '.' : ''}`.trim(),
      image: w.cover || '/og.png',
      type: 'article',
    }),
  )
}
for (const r of experience()) {
  written.push(page({ path: `/experience/${r.slug}`, title: `${r.company} · ${r.role}`, description: r.summary ?? '', type: 'article' }))
}
for (const n of markdown('notes')) {
  written.push(page({ path: `/notes/${n.slug}`, title: n.title, description: n.summary ?? '', type: 'article' }))
}
for (const b of markdown('books')) {
  written.push(page({ path: `/library/${b.slug}`, title: b.title, description: `Notes on ${b.title} by ${b.author}.`, image: b.cover || '/og.png', type: 'article' }))
}

// sitemap.xml and robots.txt, so search engines find every page. They need absolute URLs.
if (SITE_URL) {
  const today = new Date().toISOString().slice(0, 10)
  const urls = written
    .map((path) => `  <url><loc>${SITE_URL}${pretty(path)}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
}

console.log(`prerender: wrote ${written.length} pages${SITE_URL ? ` for ${SITE_URL}` : ' (relative URLs; set SITE_URL for link previews)'}`)
