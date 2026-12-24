'use strict'

const { XMLBuilder } = require('fast-xml-parser')

// Collect themed routes: alias stubs and static assets bypass template_locals.
// Hexo resolves themed routes after installing plain alias routes, so real pages
// win collisions (e.g. python/bisect/). The output verifier guards that contract.
const publicRoutes = new Set()
hexo.extend.filter.register('before_generate', () => publicRoutes.clear())
hexo.extend.filter.register('template_locals', function (locals) {
  publicRoutes.add(locals.path)
  return locals
})

// Use completed routes so archive/tag/category pagination is included too.
// The official sitemap plugin only enumerates content models and adds synthetic dates.
hexo.extend.filter.register('after_generate', function () {
  const fullUrlFor = this.extend.helper.get('full_url_for').bind(this)
  const urls = [...new Set(this.route.list()
    .filter(route => publicRoutes.has(route) && route.endsWith('.html')
      && route !== '404.html' && !route.startsWith('assets/'))
    .map(fullUrlFor))].sort()

  // There is no reliable modification date for generated function/index pages.
  const xml = new XMLBuilder({ ignoreAttributes: false, format: true }).build({
    urlset: {
      '@_xmlns': 'http://www.sitemaps.org/schemas/sitemap/0.9',
      url: urls.map(loc => ({ loc })),
    },
  })
  this.route.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' + xml)
})
