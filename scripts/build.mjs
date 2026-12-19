import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const css = readFileSync(join(root, 'src/liqua.css'), 'utf8').replace(/\r\n/g, '\n')
const runtime = readFileSync(join(root, 'src/runtime.js'), 'utf8').replace(/\r\n/g, '\n')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const banner = '/*! 澄光 · Liqua Glass v' + pkg.version + ' — a Liquid Glass inspired theme for DeepSeek Harness. Built from src/runtime.js + src/liqua.css. */\n'
const body = runtime.replace('__LIQUA_CSS__', JSON.stringify(css))
const bundle = banner + 'window.__ModuleLoader__.load({\n\tid: ' + JSON.stringify(pkg.name) + ',\n\tfactory: (require) => {\n\t\tvar module = { exports: {} };\n\t\tvar exports = module.exports;\n' + body.split('\n').map((line) => line ? '\t\t' + line : line).join('\n') + '\n\t\treturn module.exports;\n\t}\n});\n'
mkdirSync(join(root, 'lib'), { recursive: true })
writeFileSync(join(root, 'lib/client.js'), bundle, 'utf8')
writeFileSync(join(root, 'lib/liqua.css'), css, 'utf8')
copyFileSync(join(root, 'src/host.js'), join(root, 'lib/index.js'))
copyFileSync(join(root, 'scripts/windows-glass.ps1'), join(root, 'lib/windows-glass.ps1'))
console.log(`built lib/client.js (${bundle.length.toLocaleString()} chars, css ${css.length.toLocaleString()}) + host entry + Windows glass helper`)
