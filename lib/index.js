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

function runWindowGlass(alpha, restore, watchSeconds = 0) {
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
  else if (watchSeconds > 0) args.push('-WatchSeconds', String(watchSeconds))
  try {
    const child = spawn(powershell, args, { windowsHide: true, stdio: 'ignore', detached: false })
    child.on('error', () => {})
    child.unref()
    return child
  } catch {
    // The theme remains fully usable when native translucency is unavailable.
    return null
  }
}

let pendingRestore = null

export function apply(ctx) {
  if (process.platform !== 'win32') return
  // process.ppid is the Electron main process that owns the primary window;
  // this module runs in DSH's desktop-host child process. On a cold start the
  // host can come up seconds before Electron's main window is created, so the
  // helper waits for it and then verifies the alpha for a short settle period.
  ctx.effect(() => {
    if (pendingRestore) {
      clearTimeout(pendingRestore)
      pendingRestore = null
    }
    const helper = runWindowGlass(240, false, 18)
    return () => {
      // Stop a helper that may still be waiting/verifying, then restore only
      // after it has terminated. A very short debounce avoids a race when the
      // user flips the plugin switch off and on again quickly.
      if (helper && helper.exitCode === null) {
        try { helper.kill() } catch {}
      }
      pendingRestore = setTimeout(() => {
        pendingRestore = null
        runWindowGlass(255, true)
      }, 180)
      if (typeof pendingRestore.unref === 'function') pendingRestore.unref()
    }
  }, 'liqua-glass: desktop translucency')
}
