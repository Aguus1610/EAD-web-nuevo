// Las versiones anteriores generaban los archivos en public. Conservarlos fuera del sitio.
import { existsSync, mkdirSync, renameSync } from 'node:fs'
const folder = new URL('../.catalogos-locales/', import.meta.url)
for (const name of ['herramientas', 'montaje']) {
  const previous = new URL('../public/catalogos/palfinger/' + name + '.pdf', import.meta.url)
  if (!existsSync(previous)) continue
  mkdirSync(folder, { recursive: true })
  renameSync(previous, new URL(name + '-' + Date.now() + '.pdf', folder))
}
