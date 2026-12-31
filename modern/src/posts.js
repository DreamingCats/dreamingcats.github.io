import * as yaml from 'js-yaml'
import MarkdownIt from 'markdown-it'
import anchor from 'markdown-it-anchor'
import urls from '../urls.json'
const md = new MarkdownIt({html:true,linkify:true}).use(anchor, {
  slugify: s => s.trim().toLowerCase().replace(/[^\p{L}\p{N}_\s-]/gu,'').replace(/\s+/g,'-')
})
const key = s => s.replace(/[^\p{L}\p{N}]/gu,'')
const legacy = new Map(urls.map(url=>[key(decodeURIComponent(url.split('/')[4])),url]))
const sources = import.meta.glob('../../_posts/*.md',{eager:true,query:'?raw',import:'default'})
export const posts = Object.entries(sources).map(([path,raw])=>{
  const [,meta,body] = raw.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/)
  const data = yaml.load(meta)
  const slug = path.split('/').pop().slice(11,-3)
  const url = legacy.get(key(slug)) || '/'+path.split('/').pop().slice(0,10).replaceAll('-','/')+'/'+encodeURIComponent(slug)+'/'
  const html = md.render(body)
  const plain = html.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
  return {url, title:data.title || slug, date:url.slice(1,11).replaceAll('/','-'), tags:data.tags||[],
    author:data.author||'DreamCat', subtitle:data.subtitle||'', html, plain,
    excerpt:plain.slice(0,106)+(plain.length>106?'…':''), minutes:Math.max(1,Math.ceil(plain.length/400))}
}).sort((a,b)=>b.date.localeCompare(a.date)||urls.indexOf(a.url)-urls.indexOf(b.url))
const seen = new Set(posts.map(p=>p.url))
if (!posts.length || seen.size!==posts.length || urls.some(u=>!seen.has(u))) throw Error('Check legacy links: '+urls.filter(u=>!seen.has(u)))
export const tags = [...new Set(posts.flatMap(p=>p.tags))].map(name=>({name,count:posts.filter(p=>p.tags.includes(name)).length})).sort((a,b)=>b.count-a.count)
export const years = [...new Set(posts.map(p=>p.date.slice(0,4)))]

