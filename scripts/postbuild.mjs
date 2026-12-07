'use strict'

/**
 * Script de pós-build: copia as páginas internas geradas na raiz para
 * subdiretórios com URLs limpas (/reservas, /landing, /fotos-pousada ...)
 * sem sair do ambiente Apache estático (cPanel).
 *
 * OBS.: as URLs antigas (*.html) continuam válidas — nada quebra em SEO.
 * Como cada cópia usa os assets com caminho absoluto (/assets/...),
 * os arquivos funcionam em qualquer nível de diretório.
 */
import { copyFileSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = 'dist'

const routes = {
  'landing.html': 'landing',
  'reservas.html': 'reservas',
  'fotospousada.html': 'fotos-pousada',
  'fotoslumiar.html': 'fotos-lumiar',
  'maisfotos.html': 'mais-fotos',
  'videospousada.html': 'videos'
}

let count = 0

for (const [file, dir] of Object.entries(routes)) {
  const source = join(ROOT, file)
  if (!existsSync(source)) {
    console.warn(`[clean-urls] ignorado: ${file} não encontrado`)
    continue
  }
  const targetDir = join(ROOT, dir)
  mkdirSync(targetDir, { recursive: true })
  copyFileSync(source, join(targetDir, 'index.html'))
  count += 1
}

// Página 404 (usada pelo ErrorDocument do Apache)
if (existsSync(join(ROOT, 'index.html'))) {
  copyFileSync(join(ROOT, 'index.html'), join(ROOT, '404.html'))
}

console.log(`[clean-urls] ${count} páginas com URL limpa geradas em dist/`)
