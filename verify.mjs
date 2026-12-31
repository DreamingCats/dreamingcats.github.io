import { readFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import legacy from './src/legacy.json' with { type: 'json' }

const files = new Set(readdirSync('dist', { recursive: true }).map(file => file.replaceAll('\\', '/')))
const read = file => readFileSync('dist/' + file, 'utf8')
const articles = JSON.parse(read('search.json'))
const urls = new Set(articles.map(p => p.url))
assert.equal(urls.size, articles.length)
for (const [id, old] of Object.entries(legacy)) {
  const url = '/posts/' + id + '/'
  assert(urls.has(url), url)
  assert(read(decodeURIComponent(old.slice(1)) + 'index.html').includes('href="' + url + '"'), old)
  assert(read(url.slice(1) + 'index.html').includes('data-id="' + old + '"'), id)
}

for (const { url } of articles) {
  const html = read(url.slice(1) + 'index.html')
  for (const [, target] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const path = decodeURIComponent(new URL(target, 'https://dreamingcats.github.io').pathname.slice(1))
    const file = !path || path.endsWith('/') ? path + 'index.html' : path
    assert(files.has(file), url + ' → ' + target)
  }
}
console.log('Checked internal links for', articles.length, 'articles and', Object.keys(legacy).length, 'legacy URLs.')
