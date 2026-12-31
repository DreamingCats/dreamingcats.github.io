import {chromium} from 'playwright-core'
import urls from './urls.json' with {type:'json'}
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'msedge',headless:true})
try{
 const base='http://127.0.0.1:4321'
 const page=await browser.newPage({viewport:{width:1400,height:930}})
 page.setDefaultTimeout(4000)
 await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort())
 await page.goto(base)
 await page.screenshot({path:'check-home.jpg'})
 await page.click('#search',{timeout:3000})
 await page.fill('input','救世干酒')
 await page.waitForSelector('#results a',{timeout:4000})
 assert.equal(await page.getAttribute('#results a','href'),urls[0])
 await page.click('dialog button')
 await page.click('#theme')
 assert.equal(await page.getAttribute('html','data-theme'),'dark')
 await page.click('#theme')
 await page.setViewportSize({width:390,height:844})
 await page.screenshot({path:'check-phone.jpg'})
 for(const url of urls){
   const response=await page.goto(base+url)
   assert.equal(response.status(),200)
   assert.equal(await page.getAttribute('#disqus_thread','data-id'),url)
   assert.equal(await page.getAttribute('link[rel=canonical]','href'),'https://dreamingcats.github.io'+url)
   if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) console.log('overflow',decodeURI(url))
   if(url===urls[0])await page.screenshot({path:'check-post.jpg'})
 }
 console.log('OK',urls.length)
}finally{await browser.close()}

