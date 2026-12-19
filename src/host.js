/**
 * Host half of 澄光 · Liqua Glass.
 *
 * On Windows it fades the native Electron window just enough (240 / 255) for
 * the desktop to show faintly behind the web theme. It does not capture,
 * record, or read screen contents, and it makes no changes outside this
 * window's extended style. Other platforms simply keep their normal window
 * and use the theme's CSS-only glass surfaces.
 */
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const name = 'liqua-glass'

function runWindowGlass(alpha, restore) {
  if (process.platform !== 'win32') return
  const here = dirname(fileURLToPath(import.meta.url))
  const script = join(here, 'windows-glass.ps1')
  if (!existsSync(script)) return
  const systemRoot = process.env.SystemRoot || process.env.WINDIR || 'C:\\Windows'
  const powershell = join(systemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe')
  const args = [
    '-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden',
    '-File', script,
    '-OwnerPid', String(process.ppid),
    '-Alpha', String(alpha),
  ]
  if (restore) args.push('-Restore')
  try {
    const child = spawn(powershell, args, { windowsHide: true, stdio: 'ignore', detached: false })
    child.on('error', () => {})
    child.unref()
  } catch {
    // The theme remains fully usable when native translucency is unavailable.
  }
}

export function apply(ctx) {
  if (process.platform !== 'win32') return
  // process.ppid is the Electron main process that owns the primary window;
  // this module runs in DSH's desktop-host child process.
  ctx.effect(() => {
    runWindowGlass(240, false)
    return () => runWindowGlass(255, true)
  }, 'liqua-glass: desktop translucency')
}
