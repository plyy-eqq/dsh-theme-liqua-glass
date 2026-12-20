<div align="center">
  <img src="docs/previews/icon.png" width="112" alt="Liqua Glass silver frosted glass icon">
  <h1>Liqua Glass · 澄光 <sup>v1.2.3</sup></h1>
  <p><strong>A silver Liquid Glass theme for DeepSeek Harness.</strong><br>No blue, no violet — only silver, mist and rim light. Now the glass slides, folds, and lets your desktop show through.</p>
  <p><a href="README.md">简体中文</a> · <a href="DESIGN.md">Design notes (中文)</a> · <a href="CHANGELOG.md">Changelog</a></p>
</div>

> Independent community theme. Not affiliated with Apple; no Apple assets or code are included. iOS 26 / Liquid Glass is referenced only as an optical design direction.

## Latest release — v1.2.3 highlights

More than a recolour: a complete liquid-glass layer for DeepSeek Harness.

| Experience | What's in v1.2.3 |
| --- | --- |
| Look | **Neutral silver glass.** Every blue and violet tint is gone; only white, mist grey, silver and graphite remain, with white-alpha rim light. Includes the Light “Daylight” and Dark “Night Passage” palettes. |
| Desktop | **Faint desktop translucency on Windows.** The primary window uses a 240/255 alpha layer, applied automatically after launch even when the window appears late. Disabling the theme restores the original window style. |
| Tabs and filters | **Sliding liquid lens.** Conversation tabs (`对话 / 轨迹 / 上下文`), plugin-manager tabs (`已安装 / 插件市场 / 发现`) and automation filters (`已开启 / 已暂停 / 已结束 / 全部`) share one frosted optical pill that glides, stretches to the tab width, shows a curved crown highlight and gently magnifies the active label. |
| Filter bar | **Frosted plugin header.** A fully rounded glass card that stays consistent and readable at rest and while stuck at the top when scrolling. |
| Workspace | **Liquid vertical fold.** Expanding a workspace lets its session rows pour downward; collapsing condenses them upward under a passing glass lens. DSH still owns the final expanded state. |
| Precision | **Aligned to native controls.** Fixed the tab label sitting high, the native hover layer peeking out below plugin rows, and glass extending past the left/right edge of selected and hovered controls. Generous spacing around the plugin title and tabs. |
| Edge finish | **No divider line.** Removed the hard hairline between the sidebar and the conversation header while keeping the original v1.2.2 floating rounded header, spacing and layout untouched. |
| Icon | Neutral silver glass icon plus refreshed light and dark live captures. |

Release history: v1.0 launched with ice-blue and lavender glass; v1.1 removed colour, added the frosted filter bar and desktop translucency; v1.1.3–v1.2.3 added the sliding lens, workspace fold and boundary refinements. See [CHANGELOG.md](CHANGELOG.md) for details.

## Preview

Real DSH window captures (1624 × 1042). Desktop translucency is visible on the live screen; window-only screenshots show the application layer.

| Light · Daylight | Dark · Night Passage |
| --- | --- |
| ![Light hero](docs/previews/light-hero.webp) | ![Dark hero](docs/previews/dark-hero.webp) |

More: [light conversation](docs/previews/light-chat.webp) · [light plugins with frosted filter bar and glass lens tabs](docs/previews/light-plugins.webp) · [light automation task filters](docs/previews/light-automation.webp).

## Design summary

- **Neutral ink:** `#17191D` primary, `#50545C` secondary, fine borders `rgba(22,24,28,.09/.16)`. Light mode is silver mist glass; dark mode is graphite glass with silver-white text.
- **Layer stack:** transparent frame → frosted sidebar rail (90%→82% silver, 38px blur) → DOM surfaces → floating header, capsule tabs, composer, dialogs, bubbles. Each layer has its own inner rim highlight and contact shadow.
- **Composer:** 28px radius, 34px backdrop blur, double white inner rim, dark lower caustic, diagonal specular sweep and two-stage shadow. The send button is a black/white glass lens.
- **Plugin filter bar:** `--lg-filter-bg` (91%→83% silver-white in light, 93%→86% graphite in dark), 28px backdrop blur, 1px silver rim, soft elevation and consistent rounded corners in both resting and compact states.
- **Liquid workspace fold:** expanding or collapsing a workspace in the sidebar now lets its session rows pour downward or condense upward with a subtle vertical stretch, while a temporary frosted lens with a curved highlight and contact shadow sweeps the changing rows. The group title stays still. The transition animates compositor transforms and opacity only in both palettes, and is skipped under `prefers-reduced-motion`. Expansion keeps DSH's native animation; collapse waits for the 420ms glass fold, then invokes the row's own React click handler so the final expanded state is still owned by DSH. Disabling the plugin removes every animation, inline style and temporary lens.
- **Motion:** remaining interaction transitions run 0.15–0.28s with no loops; all are disabled under `prefers-reduced-motion`.
- **No colour reintroduced:** all state/hover/focus outlines use ink or white alpha. No blue send button, no lavender bubbles, no coloured ambient orbs.

See [DESIGN.md](DESIGN.md) for tokens and the maintenance map (Chinese).

## Install and develop

The current DSH profile already has the latest **v1.2.3** installed and enabled. Keep `lib/`, `assets/` and `scripts/` together when installing elsewhere; `lib/` is prebuilt. **Windows desktop translucency requires `lib/windows-glass.ps1`.**

```bash
cd dsh-theme-liqua-glass
node scripts/build.mjs   # builds lib/client.js and copies the host + Windows helper
node scripts/check.mjs   # manifest, bundle, icon, safety checks
```

- **Appearance:** bottom-left account menu → Settings → General → Appearance (Light / Dark / Follow system).
- **Disable:** toggle the plugin off; styles, the 14 public theme tokens and window alpha are all cleaned up automatically.
- **Requirements:** DSH `0.3.0-0`–`<0.4.0-0`, Windows 10/11 desktop (verified). System “Transparency effects” should be on. On Web / macOS / Linux, the CSS glass layers still apply; window-level translucency is skipped.

## Boundaries

- On Windows the native layer only lets the desktop show faintly; it does not attempt native DWM blur behind the window. The frosted look comes from the theme's layered CSS `backdrop-filter` surfaces. This avoids the grey, sluggish or blurry-window issues of Win32 acrylic hacks on Windows 11.
- DSH 0.3.x CSS Modules names are matched; see the maintenance map in [DESIGN.md](DESIGN.md) for major upgrades.
- If the plugin page still shows a stale “package metadata” error after adding an icon or docs, click **Refresh** in the plugin page to reload the manifest.

## License

MIT © 2026 Liqua Glass contributors · [LICENSE](LICENSE)
