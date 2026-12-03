/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function siteBase(): string {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env
  const raw = env?.VITE_BASE || '/'
  if (raw === '/') return '/'
  return `/${raw.replace(/^\/|\/$/g, '')}/`
}

// https://vitejs.dev/config/
export default defineConfig({
  base: siteBase(),
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
})
