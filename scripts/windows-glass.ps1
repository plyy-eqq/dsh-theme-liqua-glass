# 澄光 · Liqua Glass — Windows desktop translucency companion.
#
# Applies a WS_EX_LAYERED alpha to the primary Electron window so the desktop
# becomes faintly visible behind the web theme. The optical blur of panels is
# done by the theme's CSS; this helper only controls how much desktop passes
# through the native window. It never draws, records or captures the screen.
param(
  [Parameter(Mandatory = $true)][int]$OwnerPid,
  [ValidateRange(0, 255)][int]$Alpha = 240,
  [ValidateRange(1, 120)][int]$WaitSeconds = 90,
  [ValidateRange(0, 600)][int]$WatchSeconds = 0,
  [switch]$Restore
)

$ErrorActionPreference = 'Stop'

if (-not ('LiquaGlass.Window' -as [type])) {
  Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
using System.Text;

namespace LiquaGlass {
  public static class Window {
    public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);
    [StructLayout(LayoutKind.Sequential)] public struct RECT { public int Left, Top, Right, Bottom; }

    [DllImport("user32.dll")] static extern bool EnumWindows(EnumWindowsProc callback, IntPtr lParam);
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint pid);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hWnd);
    [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr hWnd, uint command);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr hWnd, StringBuilder text, int maxCount);
    [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr hWnd, out RECT rect);
    [DllImport("user32.dll", EntryPoint = "GetWindowLongPtrW")] static extern IntPtr GetWindowLongPtr64(IntPtr hWnd, int index);
    [DllImport("user32.dll", EntryPoint = "SetWindowLongPtrW")] static extern IntPtr SetWindowLongPtr64(IntPtr hWnd, int index, IntPtr value);
    [DllImport("user32.dll")] static extern bool SetLayeredWindowAttributes(IntPtr hWnd, uint key, byte alpha, uint flags);
    [DllImport("user32.dll")] static extern bool GetLayeredWindowAttributes(IntPtr hWnd, out uint key, out byte alpha, out uint flags);
    [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr hWnd, IntPtr after, int x, int y, int cx, int cy, uint flags);

    public static IntPtr FindPrimary(uint processId) {
      IntPtr best = IntPtr.Zero;
      int bestArea = 0;
      EnumWindows(delegate(IntPtr hWnd, IntPtr unused) {
        uint pid;
        GetWindowThreadProcessId(hWnd, out pid);
        if (pid != processId || !IsWindowVisible(hWnd) || GetWindow(hWnd, 4) != IntPtr.Zero) return true;
        StringBuilder title = new StringBuilder(512);
        GetWindowText(hWnd, title, title.Capacity);
        if (title.Length == 0) return true;
        RECT r;
        if (!GetWindowRect(hWnd, out r)) return true;
        int area = (r.Right - r.Left) * (r.Bottom - r.Top);
        if (area > bestArea) { best = hWnd; bestArea = area; }
        return true;
      }, IntPtr.Zero);
      return best;
    }

    public static long GetExStyle(IntPtr hWnd) { return GetWindowLongPtr64(hWnd, -20).ToInt64(); }
    public static void SetExStyle(IntPtr hWnd, long value) { SetWindowLongPtr64(hWnd, -20, new IntPtr(value)); }
    public static bool SetAlpha(IntPtr hWnd, byte alpha) { return SetLayeredWindowAttributes(hWnd, 0, alpha, 2); }
    public static int GetAlpha(IntPtr hWnd) {
      uint key, flags;
      byte alpha;
      if (!GetLayeredWindowAttributes(hWnd, out key, out alpha, out flags)) return -1;
      return alpha;
    }
    public static void Redraw(IntPtr hWnd) { SetWindowPos(hWnd, IntPtr.Zero, 0, 0, 0, 0, 0x0037); }
  }
}
'@
}

$LAYERED = 0x00080000

function Write-GlassLog([string]$Message) {
  try {
    $line = '{0:HH:mm:ss.fff} helper={1} owner={2} {3}' -f (Get-Date), $PID, $OwnerPid, $Message
    Add-Content -LiteralPath (Join-Path $env:TEMP 'liqua-glass.log') -Value $line -Encoding UTF8 -ErrorAction SilentlyContinue
  } catch {}
}

if ($Restore) {
  $deadline = (Get-Date).AddSeconds(2)
  $hwnd = [IntPtr]::Zero
  do {
    $hwnd = [LiquaGlass.Window]::FindPrimary([uint32]$OwnerPid)
    if ($hwnd -ne [IntPtr]::Zero) { break }
    Start-Sleep -Milliseconds 150
  } while ((Get-Date) -lt $deadline)
  if ($hwnd -eq [IntPtr]::Zero) { exit 0 }
  $exStyle = [LiquaGlass.Window]::GetExStyle($hwnd)
  if (($exStyle -band $LAYERED) -ne 0) {
    [LiquaGlass.Window]::SetAlpha($hwnd, 255) | Out-Null
    [LiquaGlass.Window]::SetExStyle($hwnd, ($exStyle -band (-bnot $LAYERED)))
    [LiquaGlass.Window]::Redraw($hwnd)
    Write-GlassLog 'restored opaque window'
  }
  exit 0
}

# DSH can load host plugins several seconds before Electron shows its main
# window. Wait up to 90 seconds for a visible, titled top-level window owned by
# the Electron process. After the first hit, keep checking for WatchSeconds:
# if Electron recreates the window or resets its extended style during startup,
# the translucency is re-applied automatically. This replaces the old 12-second
# one-shot attempt that could exit before the window existed.
$started = Get-Date
$deadline = $started.AddSeconds($WaitSeconds)
$firstSeen = $null
Write-GlassLog "waiting (alpha=$Alpha, wait=${WaitSeconds}s, watch=${WatchSeconds}s)"

while ($true) {
  $hwnd = [LiquaGlass.Window]::FindPrimary([uint32]$OwnerPid)
  if ($hwnd -ne [IntPtr]::Zero) {
    if ($null -eq $firstSeen) {
      $firstSeen = Get-Date
      $waited = ($firstSeen - $started).TotalSeconds
      Write-GlassLog ("window found hwnd={0} after {1:N1}s" -f $hwnd.ToInt64(), $waited)
    }
    $exStyle = [LiquaGlass.Window]::GetExStyle($hwnd)
    $currentAlpha = [LiquaGlass.Window]::GetAlpha($hwnd)
    if ((($exStyle -band $LAYERED) -eq 0) -or ($currentAlpha -ne $Alpha)) {
      if (($exStyle -band $LAYERED) -eq 0) {
        [LiquaGlass.Window]::SetExStyle($hwnd, ($exStyle -bor $LAYERED))
      }
      if (-not [LiquaGlass.Window]::SetAlpha($hwnd, [byte]$Alpha)) {
        Write-GlassLog 'SetLayeredWindowAttributes failed'
        exit 3
      }
      [LiquaGlass.Window]::Redraw($hwnd)
      Write-GlassLog ("glass applied/tuned alpha=$Alpha (previous=$currentAlpha)")
    }
    if ($WatchSeconds -le 0 -or ((Get-Date) - $firstSeen).TotalSeconds -ge $WatchSeconds) {
      Write-GlassLog 'settled'
      exit 0
    }
  } elseif ($null -eq $firstSeen) {
    if ((Get-Date) -ge $deadline) {
      Write-GlassLog 'timeout waiting for window'
      exit 2
    }
  } elseif (((Get-Date) - $firstSeen).TotalSeconds -ge $WatchSeconds) {
    Write-GlassLog 'settled (window hidden/closed)'
    exit 0
  }

  if ($null -eq (Get-Process -Id $OwnerPid -ErrorAction SilentlyContinue)) {
    Write-GlassLog 'owner process exited'
    exit 4
  }
  Start-Sleep -Milliseconds 250
}
