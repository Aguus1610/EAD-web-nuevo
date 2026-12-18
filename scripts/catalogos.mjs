// Reconstruye los dos PDF originales a partir de las partes versionadas.
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs'

const dir = new URL('../recursos/palfinger/', import.meta.url)
const files = readdirSync(dir).sort()
const output = new URL('../.catalogos-locales/', import.meta.url)
mkdirSync(output, { recursive: true })
const hash = data => createHash('sha256').update(data).digest('hex')
for (const [name, expected] of Object.entries({
  herramientas: '2ea24a40055ac92639cb690e8f9b62fe98ae9d3069bbfad1394b7c80e5eb3352',
  montaje: '97fa58b4847b008d711714133d6eb646771ad27da43c09c80c96c57ed616ed8d',
})) {
  const target = new URL(name + '.pdf', output)
  if (existsSync(target) && hash(readFileSync(target)) === expected) continue
  const parts = files.filter(file => file.startsWith(name + '.pdf.part-'))
  const pdf = Buffer.concat(parts.map(file => readFileSync(new URL(file, dir))))
  if (hash(pdf) !== expected) throw new Error('Catálogo incompleto o modificado: ' + name)
  writeFileSync(target, pdf)
}
