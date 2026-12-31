import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '*.md' }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    author: z.string().default('DreamCat'),
    subtitle: z.string().default(''),
    tags: z.array(z.string()).default([]),
  }),
})

export const collections = { posts }
