import { readFileSync, existsSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const required = ['package.json', 'cordis.patch.yml', 'lib/index.js', 'lib/client.js', 'lib/liqua.css', 'lib/windows-glass.ps1', 'README.md', 'DESIGN.md', 'LICENSE', 'assets/icon.svg']
let failed = 0
for (const rel of required) {
  const ok = existsSync(join(root, rel))
  if (!ok) failed++
  console.log((ok ? 'OK  ' : 'MISS') + ' ' + rel)
}
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const client = readFileSync(join(root, 'lib/client.js'), 'utf8')
const iconFile = typeof pkg.icon === 'string' ? join(root, pkg.icon) : ''
const iconIsFile = iconFile !== '' && existsSync(iconFile) && statSync(iconFile).isFile()
for (const [label, ok] of [
  ['bundle id matches package name', client.includes(JSON.stringify(pkg.name))],
  ['patch declares bundle', pkg.dsh?.bundle?.patch === './cordis.patch.yml'],
  ['web client declares theme inject', pkg.dsh?.client?.inject?.includes('@deepseek-ai/dsh-client-ui-theme')],
  ['manifest icon resolves to a real file', iconIsFile],
  ['host windows helper is wired', readFileSync(join(root, 'lib/index.js'), 'utf8').includes('windows-glass.ps1')],
  ['client exports apply', client.includes('exports.apply = apply')],
  ['no leftover CSS placeholder', !client.includes('__LIQUA_CSS__') && !client.includes('DEVELOPMENT PLACEHOLDER')],
  ['no development probe in final bundle', !client.includes('64321') && !client.includes('setUpProbe')],
]) {
  if (!ok) failed++
  console.log((ok ? 'OK  ' : 'FAIL') + ' ' + label)
}
process.exitCode = failed ? 1 : 0
