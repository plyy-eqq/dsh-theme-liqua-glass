# 澄光 · Liqua Glass — Windows desktop translucency companion.
#
# Applies a WS_EX_LAYERED alpha to the primary Electron window so the desktop
# becomes faintly visible behind the web theme. The optical blur of panels is
# done by the theme's CSS; this helper only controls how much desktop passes
# through the native window. It never draws, records or captures the screen.
param(
  [Parameter(Mandatory = $true)][int]$OwnerPid,
  [ValidateRange(0, 255)][int]$Alpha = 240,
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
    public static void Redraw(IntPtr hWnd) { SetWindowPos(hWnd, IntPtr.Zero, 0, 0, 0, 0, 0x0037); }
  }
}
'@
}

# apply can run before the Electron main window has finished creating itself;
# wait briefly for it. Restoring during app shutdown simply finds nothing.
$deadline = (Get-Date).AddSeconds(12)
$hwnd = [IntPtr]::Zero
do {
  $hwnd = [LiquaGlass.Window]::FindPrimary([uint32]$OwnerPid)
  if ($hwnd -ne [IntPtr]::Zero) { break }
  Start-Sleep -Milliseconds 250
} while ((Get-Date) -lt $deadline)
if ($hwnd -eq [IntPtr]::Zero) { exit 2 }

$LAYERED = 0x00080000
$exStyle = [LiquaGlass.Window]::GetExStyle($hwnd)

if ($Restore) {
  if (($exStyle -band $LAYERED) -ne 0) {
    [LiquaGlass.Window]::SetAlpha($hwnd, 255) | Out-Null
    [LiquaGlass.Window]::SetExStyle($hwnd, ($exStyle -band (-bnot $LAYERED)))
    [LiquaGlass.Window]::Redraw($hwnd)
  }
  exit 0
}

if (($exStyle -band $LAYERED) -eq 0) {
  [LiquaGlass.Window]::SetExStyle($hwnd, ($exStyle -bor $LAYERED))
}
if (-not [LiquaGlass.Window]::SetAlpha($hwnd, [byte]$Alpha)) { exit 3 }
[LiquaGlass.Window]::Redraw($hwnd)
exit 0
