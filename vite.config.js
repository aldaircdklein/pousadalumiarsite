import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// URL canônica do site (usada em canonical, Open Graph e JSON-LD).
export const SITE_URL = 'https://pousadalumiar.com.br'

// Cada página HTML da raiz é uma entrada do build (multipágina),
// preservando as URLs já indexadas pelo Google.
const PAGES = [
  'index.html',
  'landing.html',
  'reservas.html',
  'fotospousada.html',
  'fotoslumiar.html',
  'maisfotos.html',
  'videospousada.html'
]

export default defineConfig({
  plugins: [react()],
  publicDir: 'public',
  define: {
    __SITE_URL__: JSON.stringify(SITE_URL)
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 2048,
    rollupOptions: {
      input: Object.fromEntries(
        PAGES.map((file) => [file.replace('.html', ''), resolve(process.cwd(), file)])
      )
    }
  }
})
