# Changelog

All notable changes to 澄光 · Liqua Glass are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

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
