import { posts } from '../posts'
export function GET({site}) {
  const paths=['/','/archive/','/tags/','/about/',...posts.map(p=>p.url)]
  const pages=paths.map(path=>'<url><loc>'+new URL(path,site).href+'</loc></url>')
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}})
}
