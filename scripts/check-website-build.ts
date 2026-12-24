import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

type PageExpectation = {
  path: string
  title: string
  includes: string[]
  ogUrl?: string
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.dirname(scriptDir)
const publicDir = path.join(rootDir, 'website', 'public')
const siteUrl = 'https://locutus.io/'
// Reuse the website's pinned XML parser without adding dependencies to the library.
const websiteRequire = createRequire(path.join(rootDir, 'website', 'package.json'))
const { XMLParser, XMLValidator } = websiteRequire('fast-xml-parser')

function fail(message: string): never {
  throw new Error(message)
}

function readFile(relativePath: string): string {
  const fullPath = path.join(publicDir, relativePath)
  if (!fs.existsSync(fullPath)) {
    fail(`Missing website output: ${relativePath}`)
  }
  return fs.readFileSync(fullPath, 'utf8')
}

function requireIncludes(label: string, content: string, expected: string): void {
  if (!content.includes(expected)) {
    fail(`${label} is missing expected content: ${expected}`)
  }
}

function requireMatch(label: string, content: string, pattern: RegExp): void {
  if (!pattern.test(content)) {
    fail(`${label} did not match ${pattern}`)
  }
}

function checkTopLevelOutputs(htmlPaths: string[]): void {
  const requiredFiles = ['index.html', '404.html', 'sitemap.xml', 'atom.xml', 'content.json', 'robots.txt', 'CNAME']
  for (const relativePath of requiredFiles) {
    readFile(relativePath)
  }

  const indexHtml = readFile('index.html')
  requireIncludes('website/public/index.html', indexHtml, 'Locutus')
  requireIncludes('website/public/index.html', indexHtml, 'Resistance is futile')
  requireIncludes('website/public/index.html', indexHtml, '/atom.xml')
  requireIncludes('website/public/index.html', indexHtml, 'content.json')
  requireMatch('website/public/index.html', indexHtml, /<meta name="generator" content="Hexo [^"]+">/)

  const atomXml = readFile('atom.xml')
  requireIncludes('website/public/atom.xml', atomXml, '<feed')
  requireIncludes('website/public/atom.xml', atomXml, '<title>Locutus</title>')
  requireIncludes('website/public/atom.xml', atomXml, '<content type="html">')
  requireIncludes('website/public/atom.xml', atomXml, '<summary type="html">')
  const entryCount = (atomXml.match(/<entry>/g) || []).length
  if (entryCount < 5) {
    fail(`website/public/atom.xml has too few feed entries: ${entryCount}`)
  }

  const contentJson = JSON.parse(readFile('content.json')) as {
    meta?: unknown
    pages?: Array<{ path?: string }>
    posts?: unknown[]
    categories?: unknown[]
    tags?: unknown[]
  }

  if (!contentJson.meta || !Array.isArray(contentJson.pages) || !Array.isArray(contentJson.posts)) {
    fail('website/public/content.json has an unexpected top-level shape')
  }

  if (contentJson.pages.length < 200) {
    fail(`website/public/content.json has too few pages: ${contentJson.pages.length}`)
  }
  if (contentJson.posts.length < 5) {
    fail(`website/public/content.json has too few posts: ${contentJson.posts.length}`)
  }
  if (!Array.isArray(contentJson.tags) || contentJson.tags.length < 10) {
    fail(`website/public/content.json has too few tags: ${contentJson.tags?.length ?? 0}`)
  }

  const requiredIndexedPaths = [
    'tcl/index.html',
    'clojure/core/partition_by/index.html',
    'lua/string/gsub/index.html',
    'perl/POSIX/ceil/index.html',
    'rust/str/strip_prefix/index.html',
    'julia/Base/findall/index.html',
  ]
  const indexedPaths = new Set(contentJson.pages.map((page) => page.path).filter((value): value is string => !!value))
  for (const requiredPath of requiredIndexedPaths) {
    if (!indexedPaths.has(requiredPath)) {
      fail(`website/public/content.json is missing indexed path: ${requiredPath}`)
    }
  }

  const htmlCount = htmlPaths.length
  if (htmlCount < 800) {
    fail(`website/public has too few HTML files: ${htmlCount}`)
  }
}

function publicUrl(relativePath: string): string {
  return new URL(relativePath.replace(/(^|\/)index\.html$/, '$1'), siteUrl).href
}

function checkSeoOutputs(htmlPaths: string[]): void {
  const robots = readFile('robots.txt')
  requireMatch('robots.txt', robots, /^Disallow: \/assets\s*$/m)
  requireMatch('robots.txt', robots, /^Sitemap: https:\/\/locutus\.io\/sitemap\.xml\s*$/m)

  const xml = readFile('sitemap.xml')
  const validity = XMLValidator.validate(xml)
  if (validity !== true) {
    fail(`sitemap.xml is invalid XML: ${JSON.stringify(validity)}`)
  }
  const sitemap = new XMLParser({ ignoreAttributes: false, isArray: (name: string) => name === 'url' }).parse(xml) as {
    urlset?: { '@_xmlns'?: string; url?: Array<{ loc?: unknown }> }
  }
  if (sitemap.urlset?.['@_xmlns'] !== 'http://www.sitemaps.org/schemas/sitemap/0.9') {
    fail('sitemap.xml is missing the sitemap urlset namespace')
  }
  const locations = (sitemap.urlset.url ?? []).map((entry) => {
    if (typeof entry.loc !== 'string') {
      fail('Each sitemap URL must have exactly one loc')
    }
    return entry.loc
  })
  const sitemapUrls = new Set(locations)
  if (sitemapUrls.size !== locations.length) {
    fail('sitemap.xml contains duplicate URLs')
  }

  const normalUrls = new Set<string>()
  const redirects: Array<{ path: string; target: string }> = []
  for (const relativePath of htmlPaths) {
    const html = readFile(relativePath)
    if (/UA-\d+-\d+|google-analytics\.com\/(?:analytics|ga)\.js|GoogleAnalyticsObject|_gaq\.push/i.test(html)) {
      fail(`${relativePath} still contains Universal Analytics tracking`)
    }
    if (relativePath === '404.html' || relativePath.startsWith('assets/')) {
      continue
    }
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? ''
    const canonicals = head.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi) ?? []
    if (canonicals.length !== 1) {
      fail(`${relativePath} must have exactly one canonical, found ${canonicals.length}`)
    }
    const canonical = canonicals[0]?.match(/\bhref=["']([^"']+)["']/i)?.[1]
    const selfUrl = publicUrl(relativePath)
    const refresh = head.match(/<meta\b[^>]*http-equiv=["']refresh["'][^>]*>/i)?.[0]
    if (refresh) {
      const destination = refresh.match(/\bcontent=["'][^"']*;\s*url=([^"']+)["']/i)?.[1]
      if (!canonical || canonical === selfUrl || destination !== canonical) {
        fail(`${relativePath} must canonicalize to its redirect destination`)
      }
      redirects.push({ path: relativePath, target: canonical })
      continue
    }
    if (canonical !== selfUrl) {
      fail(`${relativePath} canonical must be ${selfUrl}, got ${canonical}`)
    }
    const ogUrls = head.match(/<meta\b[^>]*\bproperty=["']og:url["'][^>]*>/gi) ?? []
    if (ogUrls.length !== 1 || ogUrls[0]?.match(/\bcontent=["']([^"']+)["']/i)?.[1] !== canonical) {
      fail(`${relativePath} og:url must agree with its canonical`)
    }
    normalUrls.add(selfUrl)
  }
  for (const redirect of redirects) {
    if (!normalUrls.has(redirect.target)) {
      fail(`${redirect.path} redirects to a missing/noncanonical destination: ${redirect.target}`)
    }
  }
  for (const url of normalUrls) {
    if (!sitemapUrls.has(url)) {
      fail(`sitemap.xml is missing public HTML page: ${url}`)
    }
  }
  for (const url of sitemapUrls) {
    if (!normalUrls.has(url)) {
      fail(`sitemap.xml includes a redirect, excluded page, non-HTML file or nonexistent URL: ${url}`)
    }
  }
  for (const expected of [
    '',
    '2026/03/locutus-3-0/',
    'archives/',
    'archives/2016/',
    'archives/2016/04/',
    'tags/future/',
    'golang/',
    'golang/strings/',
    'golang/strings/Index/',
    'python/bisect/',
    'perl/POSIX/ceil/',
    'julia/Base/findall/',
  ]) {
    if (!sitemapUrls.has(new URL(expected, siteUrl).href)) {
      fail(`sitemap.xml is missing expected URL: ${expected || '/'}`)
    }
  }
  console.log(
    `SEO verification passed: ${sitemapUrls.size} canonical HTML URLs, ${redirects.length} redirects, no UA in ${htmlPaths.length} HTML files`,
  )
}

function checkPage(expectation: PageExpectation): void {
  const html = readFile(expectation.path)
  requireIncludes(expectation.path, html, expectation.title)
  requireMatch(expectation.path, html, /<meta name="generator" content="Hexo [^"]+">/)

  for (const expected of expectation.includes) {
    requireIncludes(expectation.path, html, expected)
  }

  if (expectation.ogUrl) {
    requireIncludes(expectation.path, html, `<meta property="og:url" content="${expectation.ogUrl}">`)
  }
}

function checkRedirectPage(relativePath: string, canonicalUrl: string): void {
  const html = readFile(relativePath)
  requireIncludes(relativePath, html, '<title>Redirecting...</title>')
  requireIncludes(relativePath, html, `<link rel="canonical" href="${canonicalUrl}">`)
  requireIncludes(relativePath, html, `url=${canonicalUrl}`)
}

function main(): void {
  const htmlPaths = fs
    .readdirSync(publicDir, { recursive: true })
    .filter((file) => file.endsWith('.html') && fs.statSync(path.join(publicDir, file)).isFile())
    .map((file) => file.split(path.sep).join('/'))
    .sort()
  checkTopLevelOutputs(htmlPaths)
  checkSeoOutputs(htmlPaths)

  const pages: PageExpectation[] = [
    {
      path: 'tcl/index.html',
      title: 'Tcl commands  in TypeScript | Locutus',
      includes: [
        'Upstream Surface Inventory',
        'Explicit non-goals',
        'Intentional extras',
        'Tracked namespaces',
        'data-namespace="dict"',
        'data-namespace="core"',
      ],
      ogUrl: 'https://locutus.io/tcl/',
    },
    {
      path: 'clojure/core/partition_by/index.html',
      title: 'Clojure&#39;s core/partition_by in TypeScript | Locutus',
      includes: ['Verified: Clojure', 'locutus/clojure/core/partition_by'],
      ogUrl: 'https://locutus.io/clojure/core/partition_by/',
    },
    {
      path: 'lua/string/gsub/index.html',
      title: 'Lua&#39;s string.gsub in TypeScript | Locutus',
      includes: ['Verified: Lua', 'locutus/lua/string/gsub'],
      ogUrl: 'https://locutus.io/lua/string/gsub/',
    },
    {
      path: 'perl/POSIX/ceil/index.html',
      title: 'Perl&#39;s POSIX::ceil in TypeScript | Locutus',
      includes: ['Verified: Perl', 'locutus/perl/POSIX/ceil'],
      ogUrl: 'https://locutus.io/perl/POSIX/ceil/',
    },
    {
      path: 'rust/str/strip_prefix/index.html',
      title: 'Rust&#39;s str::strip_prefix in TypeScript | Locutus',
      includes: ['Verified: Rust', 'locutus/rust/str/strip_prefix'],
      ogUrl: 'https://locutus.io/rust/str/strip_prefix/',
    },
    {
      path: 'julia/Base/findall/index.html',
      title: 'Julia&#39;s findall in TypeScript | Locutus',
      includes: ['Verified: Julia', 'locutus/julia/Base/findall'],
      ogUrl: 'https://locutus.io/julia/Base/findall/',
    },
  ]

  for (const expectation of pages) {
    checkPage(expectation)
  }

  checkRedirectPage('php/unpack/index.html', 'https://locutus.io/php/misc/unpack/')
  checkRedirectPage('about/index.html', siteUrl)
  checkRedirectPage('pages/contact/index.html', siteUrl)
  checkRedirectPage('blog/2016/04/20/breaking-bc/index.html', 'https://locutus.io/2016/04/breaking-bc/')

  console.log('website build verification passed')
}

main()
