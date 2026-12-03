import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function envVar(name: string): string | undefined {
  return (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.[
    name
  ]
}

function siteBase(): string {
  const raw = envVar('VITE_BASE') || '/'
  if (raw === '/') return '/'
  return `/${raw.replace(/^\/|\/$/g, '')}/`
}

// https://vitejs.dev/config/
export default defineConfig({
  base: siteBase(),
  plugins: [envVar('VITEST') ? null : cloudflare(), react()],
  server: {
    host: true,
    port: 5173,
  },
})
