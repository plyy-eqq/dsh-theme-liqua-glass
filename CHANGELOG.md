# Changelog

All notable changes to 澄光 · Liqua Glass are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [1.2.3] — 2026-12-20

### Fixed

- **Removed the hard vertical divider between the sidebar and the conversation header.** The straight hairline came from three stacked rules (the sidebar's right border, its inset right rim, and the center column's left border). Removing them keeps the original v1.2.2 layout, rounded header and margins intact, while the top area no longer shows a straight line that conflicts with the rounded glass frames on either side.

## [1.2.2] — 2026-12-20

### Fixed

- **Glass pills now stop exactly at the native control bounds.** DSH's sidebar rows carry `border-inline: 3px solid transparent` with `background-clip: padding-box`; our `background` shorthand was resetting the clip to `border-box`, leaking the active/hover glass 3px left and right. Session and workspace rows now keep `background-clip: padding-box`, matching the native control exactly.
- Removed the small outward hover/selected box-shadows on plugin cards and the selected session row. Depth now comes from inset rims, sheen and the frosted fill only, so nothing (including soft shadow) extends past the glass on any side.

## [1.2.1] — 2026-12-20

### Fixed

- **A second button no longer peeks out from under plugin rows.** DSH paints its own `:hover` / `:active` fill on the full-width native `li.card.cardLink`, while the glass face is an inset `cardHead`. On hover the native pill used to extend past the glass edge, especially below it. The native control keeps its semantics, keyboard focus and click target, but its background is now transparent; hover is expressed only by the inner glass surface (brighter rim, crown highlight and soft contact shadow).
- **Sidebar glass no longer lets desktop icons bleed through a selected row.** The desktop translucency is still visible across the main canvas; the sidebar gradient is now nearly opaque (`.97 → .95` in light, `.97 → .955` in dark) so wallpaper/icon contrast cannot draw a stray second outline at the bottom-left of a session pill.

## [1.2.0] — 2026-12-20

### Added

- **Liquid lens for plugin manager and automation filters.** The plugin manager's `已安装 / 插件市场 / 发现` SegmentedTabs now turn DSH's own sliding indicator into the same frosted glass lens used by conversation tabs, with a white optical crown, lower caustic, silver rim and a spring-overshoot glide. The automation page's `已开启 / 已暂停 / 已结束 / 全部` plain status buttons now live in a matching 999px frosted track; a new runtime helper measures the `aria-pressed` button into `--lg-filter-x/y/w/h` and paints the travelling lens behind the real labels. Both keep DSH's native click, keyboard and ARIA state, work in light and dark palettes, and clean up their listeners, observers, variables and inline styles when disabled. Lens motion is skipped under `prefers-reduced-motion`.

## [1.1.9] — 2026-12-20

### Added

- **Liquid workspace fold.** Expanding or collapsing a workspace in the sidebar is now a vertical glass transition. Session rows stretch and compress subtly as they pour downward or condense upward, while a temporary frosted lens with a curved highlight and contact shadow sweeps the changing rows. The group header itself stays still. Movement uses compositor transforms and opacity only; works in light and dark palettes and is skipped under `prefers-reduced-motion`.
- DSH remains the owner of the expanded state. Collapse holds the native toggle for the 420ms glass fold, then consumes the row's own React click handler so the final state is still the real sidebar state; expansion uses a single next-frame measurement of DSH's newly laid-out rows. All observers, animations, inline styles and the temporary lens are removed on disable.

## [1.1.8] — 2026-12-20

### Fixed

- **Active glass tab sitting above its track.** DSH's stock `.tab` reserves hit area with `margin: -10px 0 0; padding-top: 10px`. Theme v1.1.x reduced the padding but kept the negative margin, so both the label box and the measured lens were lifted above the pill track. `.an3WzG_tab` now resets `margin: 0`; the real button, centred label, magnified active label and sliding lens now share the same 25px box inside the 33px frosted track.
- Reverted the v1.1.7 extra 4px row margin: the tab strip keeps DSH's stock 10px gap below the title (the earlier adjustment addressed the wrong element).

## [1.1.7] — 2026-12-20

### Fixed

- **Conversation tab row sitting too high.** Raised `.an3WzG_tabs`' top margin from DSH's stock 10px to 14px so the glass buttons sit lower and read optically centred beneath the title. The header grows with the row, preserving the existing bottom breathing room; the sliding lens keeps using measured offsets and is unaffected.

## [1.1.6] — 2026-12-20

### Fixed

- **Desktop translucency on cold start.** The Windows companion's previous 12-second, one-shot wait could expire before DSH had shown a titled main window, so the first launch after a restart stayed opaque until the plugin was toggled. The helper now waits up to 90 seconds for the Electron window, then verifies and re-applies alpha for an 18-second settle period if Electron recreates or resets the window. Disabling the plugin cancels a pending waiter and restores the original window style.
- Added an optional diagnostics log at `%TEMP%\liqua-glass.log` (timing only: owner PID, hwnd, timeout/apply state; no screen or window contents).

## [1.1.5] — 2026-12-19

### Fixed

- **Plugin header breathing room.** The frosted filter card now paints on a `::before` layer that extends 20px outside the measured header on both sides and 18px below it, so the title, description, tabs and actions have comfortable inner padding without moving any of DSH's measured positions. The compact sticky state keeps balanced spacing while scrolled. Light and dark palettes are covered and the card corners are now a uniform 24px.

## [1.1.4] — 2026-12-19

### Added

- **Optical lens finish for the sliding glass tab.** The travelling pill now carries a second transparent lens cap with a curved crown highlight, lower caustic crescent, bright side rims and an inset white ring. The active label scales up slightly (`1.075×`) as it settles into the lens, so the focus feels magnified without distorting neighbouring labels. All light is drawn optically on top of the lens; labels stay crisp and readable in both palettes.

### Notes

- Tried Chromium `backdrop-filter` with an SVG `feDisplacementMap` for true refraction; it produced ghost glyphs around adjacent tabs, so the release keeps the cleaner reflected-light lens and a magnified active label instead.
- Geometry is measured with `offsetLeft/offsetWidth`, which is unaffected by the active-label scale; the lens still follows clicks, keyboard changes, resize, remounts and overflow hiding.

## [1.1.3] — 2026-12-19

### Added

- **Sliding liquid-glass tab lens.** The conversation views (`对话 / 轨迹 / 上下文`) now share one frosted pill instead of each active button painting its own background. A small runtime helper measures the real active tab and moves the lens with a soft spring-like stretch (`transform` and `width` transition on separate curves), plus specular highlight and inner caustic in light and dark mode. It follows clicks, keyboard-driven changes, tab mounting, remounts and resizes, hides when the active view lives in the overflow menu, and removes all observers, listeners and inline variables when the plugin is disabled.

## [1.1.2] — 2026-12-19

### Fixed

- **Unified sidebar caption fill.** The Windows caption strip above the sidebar now continues the sidebar's top rail fill using DSH's live `--dsh-windows-sidebar-width`; the centre side of the strip stays clear for the desktop glass. Removed the extra sheen and inset rim in this region so there is no seam at y=40.
- **Sidebar toggle surface.** The Windows collapse-sidebar button now keeps the same caption/rail background at rest, on hover and on pointer focus, instead of showing a separate lighter rounded block beside 应用 / 编辑. Keyboard focus still uses the stock outline.
- Refreshed preview captures for the unified header.

## [1.1.1] — 2026-12-19

### Fixed

- **Windows sidebar header layout.** Removed `backdrop-filter` from the sidebar root. It had made the root a containing block for the `position: fixed` Windows sidebar toggle, pulling the toggle out of the caption row and onto the DeepSeek brand mark.
- **Sidebar rhythm.** Removed the extra 46px minimum height on the logo row so the stock 40px Windows row returns; aligned the new-session button to 38px / 14px radius and let the shortcut stay hidden until hover or keyboard focus, matching DSH's native behaviour.
- **Sidebar sheen stacking.** Scoped the root's top sheen to its own stacking context so it can no longer sit above navigation content.
- Refreshed the bundled preview captures for the corrected sidebar.

## [1.1.0] — 2026-12-19

### Changed

- **Achromatic redesign.** Removed all blue and violet tints from the backdrop, glass surfaces, sidebar, tabs, composer, bubbles, status pills, selection fills and theme tokens. The palette is now white, mist grey, silver, ink and graphite only.
- **Plugin filter bar.** Rebuilt the plugin manager's page head as a single rounded frosted-glass card in both the resting header and compact sticky state. Eliminated the transparent bar that let scrolled cards show through the tabs, and made all four corners consistent.
- **Desktop translucency.** Added a host-side Windows helper (`src/host.js` + `scripts/windows-glass.ps1`) that sets the primary DSH window to 240/255 layered alpha automatically when the plugin is enabled and restores the original `0x200100` style when disabled. No screen capture or file writes; non-Windows is a no-op.
- **Lighter, clearer sidebar and composer.** Raised rail opacity for readability over a live desktop; retuned composer rims, caustics and shadows to neutral tones.
- **Icon and previews.** Rebuilt the glass icon in neutral silver and replaced preview captures with the new v1.1 visuals.

### Fixed

- Plugin metadata checks now verify that `package.json`'s `icon` resolves to a real file, avoiding a stale manifest diagnostic after adding assets.
- Proactively refresh the plugin manager if old package metadata is cached after updating files.

### Verified

- Clean enable → disable cycle: CSS, theme tokens and native layered style are all removed (`WS_EX_LAYERED` cleared; exstyle returns to `0x200100`).
- Light / dark hero and chat, light and dark settings, plugin list with frosted sticky header, and live desktop transparency on Windows.

## [1.0.0] — 2026-12-19

### Added

- First complete release of the Liqua Glass DSH theme, in both light (“澄光”) and dark (“夜航”) palettes.
- Pure-CSS atmospheric backdrop: mist-white / ice-blue / pale-violet radial light, faint grain and no external images.
- Glass sidebar rail with new-session capsule, navigation items, workspace cards, footer account bar and selected-session highlights.
- Floating conversation header with capsule tabs; dedicated hero layout that removes the empty title slab and keeps a small glass utility button.
- Frosted composer with multi-layer rim highlights, cool lower caustic, specular sweep, gradient send lens and glass inline controls.
- Reading surfaces: glass user bubbles, top scroll fade under the floating header, code/table/quote tints and focus rings.
- Glass treatment for plugin-manager rows, settings dialog, sidebar navigation, appearance cards, popovers, menus, tooltips and form controls.
- Light / dark / follow-system support through the public DSH `ThemeRuntime` token contract; all 14 token names are formally declared and have matching light/dark values.
- Theme icon (`assets/icon.svg`), Chinese and English READMEs, design language document and eight real DSH preview captures.
- Zero-dependency `scripts/build.mjs` and `scripts/check.mjs`; built artifacts are included in `lib/`.

### Compatibility

- DeepSeek Harness `0.3.0-0` – `< 0.4.0-0`, Web GUI / Electron desktop.
- Verified in a live DSH session on 2026-12-19: light and dark conversation, new-session hero, plugin manager, general settings and native appearance switching.

### Notes

- No host code, settings files or session data are modified. Everything is applied from the Web client via `ctx.effect` and cleanly removed when the plugin is disabled.
- DSH CSS Modules class prefixes are matched for theme chrome; see `DESIGN.md` §8.3 for the maintenance map when upgrading DSH.
