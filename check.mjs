import { chromium } from 'playwright-core'
import legacy from './src/legacy.json' with { type: 'json' }
import assert from 'node:assert/strict'

const base = 'http://127.0.0.1:' + (process.argv[2] || '4321')
const browser = await chromium.launch({ channel: 'msedge', headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1400, height: 930 } })
  page.setDefaultTimeout(8000)
  await page.route('**/*', r => r.request().url().startsWith(base + '/') ? r.continue() : r.abort())
  await page.goto(base)
  await page.screenshot({ path: 'check-home.jpg' })
  await page.click('#search')
  await page.fill('input', '救世干酒')
  await page.waitForSelector('#results a')
  assert.equal(await page.getAttribute('#results a', 'href'), '/posts/kcd-steam-xgp-saves/')
  await page.click('dialog button')
  await page.click('#theme')
  assert.equal(await page.getAttribute('html', 'data-theme'), 'dark')
  await page.click('#theme')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.screenshot({ path: 'check-phone.jpg' })

  let images = 0
  for (const [id, old] of Object.entries(legacy)) {
    const url = '/posts/' + id + '/'
    await page.goto(base + old + '?test=1#section', { waitUntil: 'commit' })
    await page.waitForURL(base + url + '?test=1#section')
    assert.equal(await page.getAttribute('#disqus_thread', 'data-id'), old)
    assert.equal(await page.getAttribute('link[rel=canonical]', 'href'), 'https://dreamingcats.github.io' + url)
    const report = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll('.prose img')].filter(i => i.src.startsWith(location.origin + '/'))
      await Promise.all(imgs.map(i => { i.loading = 'eager'; return i.decode() }))
      return { count: imgs.length, overflow: document.documentElement.scrollWidth > innerWidth }
    })
    images += report.count
    assert.equal(report.overflow, false, 'Mobile overflow: ' + id)
    if (id === 'kcd-steam-xgp-saves') await page.screenshot({ path: 'check-post.jpg' })
  }
  console.log('Verified redirects and Disqus IDs:', Object.keys(legacy).length, 'Local images:', images)
} finally {
  await browser.close()
}
