import { posts } from '../posts'
const escape = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export function GET({site}) {
  const items=posts.slice(0,10).map(p=>{
    const url=escape(new URL(p.url,site).href)
    return `<item><title>${escape(p.title)}</title><link>${url}</link><guid>${escape(new URL(p.commentId, site).href)}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${escape(p.html)}</description></item>`
  })
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Canary Blog</title><link>${site}</link>
<description>互联网有历史</description>${items.join('')}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml'}})
}

