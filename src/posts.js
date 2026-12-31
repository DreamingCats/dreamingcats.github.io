import { getCollection } from 'astro:content'
import legacy from './legacy.json'

const entries = await getCollection('posts')
const originalOrder = Object.keys(legacy)
const ids = new Set(entries.map(entry => entry.id))
for (const id of originalOrder) {
  if (!ids.has(id)) throw new Error('Missing migrated article: ' + id)
}

export const posts = entries.map(({ id, data, rendered }) => {
  const html = rendered?.html
  if (!html) throw new Error('Missing rendered content: ' + id)
  const plain = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  const url = '/posts/' + id + '/'
  return {
    ...data, id, url, html, plain,
    commentId: legacy[id] ?? url,
    date: data.date.toISOString().slice(0, 10),
    excerpt: plain.slice(0, 106) + (plain.length > 106 ? '…' : ''),
    minutes: Math.max(1, Math.ceil(plain.length / 400)),
  }
}).sort((a,b) => b.date.localeCompare(a.date)
  || originalOrder.indexOf(a.id) - originalOrder.indexOf(b.id)
  || a.id.localeCompare(b.id))

export const tags = [...new Set(posts.flatMap(p => p.tags))]
  .map(name => ({ name, count: posts.filter(p => p.tags.includes(name)).length }))
  .sort((a,b) => b.count - a.count)
export const years = [...new Set(posts.map(p => p.date.slice(0,4)))]
