import { defineConfig } from 'astro/config'
import { cpSync } from 'node:fs'

for (const item of ['img','deploy','ads.txt','robots.txt']) {
  cpSync('../'+item,'public/'+item,{recursive:true,force:true})
}
export default defineConfig({ site:'https://dreamingcats.github.io', trailingSlash:'always' })
