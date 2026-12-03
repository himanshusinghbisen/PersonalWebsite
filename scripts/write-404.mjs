import { writeFileSync } from 'node:fs'

const raw = process.env.VITE_BASE || '/'
const base = raw === '/' ? '/' : `/${raw.replace(/^\/|\/$/g, '')}/`
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Desi Cinema Hub</title><script>try{sessionStorage.setItem('dch-path',location.pathname+location.search+location.hash)}catch(e){}location.replace(${JSON.stringify(base)})</script></head><body></body></html>`

writeFileSync(new URL('../dist/404.html', import.meta.url), html)
