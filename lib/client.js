/*! 澄光 · Liqua Glass v1.2.2 — a Liquid Glass inspired theme for DeepSeek Harness. Built from src/runtime.js + src/liqua.css. */
window.__ModuleLoader__.load({
	id: "dsh-theme-liqua-glass",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		const name = 'liqua-glass';
		const inject = ['theme'];
		const CSS = "/*!\n * 澄光 · Liqua Glass — v2 · Neutral optical glass for DeepSeek Harness.\n *\n * The palette is strictly achromatic: clear white, mist, graphite and silver.\n * Blue and violet light have been removed. The room behind the app is a real\n * frosted desktop window; inside it every pane is a layered sheet of glass.\n * Design notes and the maintenance map live in DESIGN.md.\n */\n\n/* ────────────────────────────────────────────────────────────────────────\n   1 · Palette and material tokens\n   ──────────────────────────────────────────────────────────────────────── */\n\nbody {\n  --lg-ink: #1b1d21;\n  --lg-ink-2: #565b64;\n  --lg-ink-3: #737983;\n  --lg-ink-4: #9298a1;\n  --lg-accent: #363a42;\n  --lg-accent-strong: #1e2126;\n\n  --lg-rim: rgba(255, 255, 255, .94);\n  --lg-rim-soft: rgba(255, 255, 255, .60);\n  --lg-hairline: rgba(18, 21, 26, .10);\n  --lg-hairline-strong: rgba(18, 21, 26, .17);\n\n  --lg-surface-1: rgba(255, 255, 255, .56);\n  --lg-surface-2: rgba(255, 255, 255, .34);\n  --lg-wash: rgba(255, 255, 255, .22);\n  --lg-row-hover: rgba(255, 255, 255, .50);\n  --lg-row-active: linear-gradient(135deg, rgba(255, 255, 255, .90), rgba(231, 233, 237, .64));\n  --lg-row-glass: linear-gradient(135deg, rgba(255, 255, 255, .54), rgba(243, 244, 247, .24));\n  --lg-row-glass-hover: linear-gradient(135deg, rgba(255, 255, 255, .76), rgba(243, 244, 247, .46));\n  --lg-frost: linear-gradient(135deg, rgba(255, 255, 255, .54), rgba(246, 247, 249, .28) 48%, rgba(238, 240, 243, .36));\n  --lg-glass-bg: linear-gradient(145deg, rgba(255, 255, 255, .84) 0%, rgba(246, 247, 249, .64) 48%, rgba(232, 234, 238, .54) 100%);\n  --lg-rail-top: rgba(249, 249, 250, .97);\n  --lg-rail-bottom: rgba(238, 240, 243, .95);\n  --lg-rail-bg: linear-gradient(180deg, var(--lg-rail-top), var(--lg-rail-bottom));\n  --lg-sidebar-fade: rgba(242, 243, 245, .92);\n  --lg-header-bg: linear-gradient(135deg, rgba(255, 255, 255, .88), rgba(242, 243, 246, .70));\n  --lg-filter-bg: linear-gradient(135deg, rgba(250, 250, 251, .91), rgba(238, 240, 243, .83));\n  --lg-bubble-bg:\n    radial-gradient(120% 150% at 6% 0%, rgba(255, 255, 255, .86) 0%, rgba(255, 255, 255, 0) 54%),\n    linear-gradient(135deg, rgba(243, 244, 246, .93), rgba(222, 224, 229, .88));\n  --lg-bubble-border: rgba(255, 255, 255, .92);\n  --lg-bubble-ink: #1d2025;\n  --lg-chip-bg: rgba(255, 255, 255, .48);\n  --lg-chip-hover: rgba(255, 255, 255, .82);\n  --lg-code-bg: rgba(242, 243, 245, .68);\n  --lg-popover: rgba(250, 250, 251, .90);\n  --lg-popover-rim: rgba(255, 255, 255, .84);\n  --lg-shadow-ink: rgba(10, 13, 18, .22);\n  --lg-shadow-ambient: rgba(14, 18, 24, .10);\n  --lg-scroll-thumb: rgba(56, 62, 72, .24);\n  --lg-scroll-thumb-hover: rgba(42, 48, 58, .40);\n  --lg-new-bg: linear-gradient(180deg, rgba(255, 255, 255, .94), rgba(237, 239, 242, .68));\n  --lg-pane-tint: linear-gradient(130deg, rgba(250, 250, 251, .23), rgba(230, 233, 238, .08) 46%, rgba(251, 251, 252, .20));\n\n  /* Public token contract: achromatic, with the base kept clear so the real\n     desktop room (or the window's frosted fallback) shows through. */\n  --dsw-alias-bg-base: transparent !important;\n  --dsw-alias-bg-layer-1: rgba(255, 255, 255, .68) !important;\n  --dsw-alias-bg-layer-2: rgba(255, 255, 255, .42) !important;\n  --dsw-alias-bg-layer-3: rgba(255, 255, 255, .28) !important;\n  --dsw-alias-bg-overlay: var(--lg-popover) !important;\n  --dsw-alias-menu-surface-fill: var(--lg-popover) !important;\n  --dsw-alias-label-primary: var(--lg-ink) !important;\n  --dsw-alias-label-secondary: var(--lg-ink-2) !important;\n  --dsw-alias-label-tertiary: var(--lg-ink-3) !important;\n  --dsw-alias-label-caption: var(--lg-ink-4) !important;\n  --dsw-alias-label-on-color: #ffffff !important;\n  --dsw-alias-brand-primary: var(--lg-ink) !important;\n  --dsw-alias-state-business-primary: var(--lg-accent) !important;\n  --dsw-alias-state-business-secondary: var(--lg-accent-strong) !important;\n  --dsw-alias-state-error-primary: #b8384f !important;\n  --dsw-alias-state-idle-primary: #747982 !important;\n  --dsw-alias-state-success-primary: #24745f !important;\n  --dsw-alias-state-warn-primary: #8a5d12 !important;\n  --dsw-alias-border-l1: rgba(22, 24, 28, .09) !important;\n  --dsw-alias-border-l2: rgba(22, 24, 28, .16) !important;\n  --dsw-alias-border-l3: rgba(22, 24, 28, .12) !important;\n  --dsw-alias-border-l4: rgba(22, 24, 28, .23) !important;\n  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, .42) !important;\n  --dsw-alias-interactive-bg-hover-solid: rgba(246, 247, 249, .96) !important;\n  --dsw-alias-interactive-bg-active: rgba(255, 255, 255, .66) !important;\n  --dsw-alias-bg-module-platform: rgba(255, 255, 255, .26) !important;\n  --dsw-alias-button-floating-fill: rgba(255, 255, 255, .70) !important;\n  --dsw-alias-button-floating-hover: rgba(255, 255, 255, .94) !important;\n  --dsw-alias-button-elevated-fill: rgba(255, 255, 255, .58) !important;\n  --dsw-alias-card-fill: rgba(255, 255, 255, .40) !important;\n  --dsw-specific-sidebar-fill: rgba(246, 247, 249, .46) !important;\n  --dsw-specific-input-major: rgba(255, 255, 255, .56) !important;\n  --dsw-specific-menu-surface-fill: var(--lg-popover) !important;\n  --dsw-specific-selector: rgba(255, 255, 255, .55) !important;\n  --dsw-alias-markdown-code-block: var(--lg-code-bg) !important;\n  --dsw-alias-dialog-fill: rgba(249, 249, 250, .88) !important;\n  --dsw-alias-scrollbar-bg-l1: var(--lg-scroll-thumb) !important;\n  --dsw-alias-scrollbar-bg-l2: var(--lg-scroll-thumb) !important;\n  --dsw-alias-scrollbar-hover-l1: var(--lg-scroll-thumb-hover) !important;\n  --dsw-alias-scrollbar-hover-l2: var(--lg-scroll-thumb-hover) !important;\n  --dsh-scrollbar-thumb: var(--lg-scroll-thumb);\n  --dsh-scrollbar-thumb-hover: var(--lg-scroll-thumb-hover);\n  --dsw-alias-bubble: rgba(232, 234, 238, .86) !important;\n  --dsw-alias-button-info-fill: #282b31 !important;\n  --dsw-alias-button-info-hover: #14171b !important;\n  --dsw-alias-appearance-selected-fill: linear-gradient(135deg, rgba(255, 255, 255, .95), rgba(228, 231, 236, .76)) !important;\n  --dsw-alias-appearance-selected-border: rgba(29, 33, 40, .32) !important;\n  --dsw-specific-sidebar-nav-item-active: linear-gradient(135deg, rgba(255, 255, 255, .78), rgba(228, 232, 237, .52)) !important;\n}\n\nbody[data-ds-dark-theme] {\n  --lg-ink: #f2f3f5;\n  --lg-ink-2: #c1c5cc;\n  --lg-ink-3: #979ca5;\n  --lg-ink-4: #7b8089;\n  --lg-accent: #d8dce2;\n  --lg-accent-strong: #f5f6f8;\n\n  --lg-rim: rgba(255, 255, 255, .34);\n  --lg-rim-soft: rgba(255, 255, 255, .13);\n  --lg-hairline: rgba(255, 255, 255, .09);\n  --lg-hairline-strong: rgba(255, 255, 255, .17);\n\n  --lg-surface-1: rgba(43, 45, 51, .58);\n  --lg-surface-2: rgba(44, 46, 52, .38);\n  --lg-wash: rgba(255, 255, 255, .05);\n  --lg-row-hover: rgba(255, 255, 255, .085);\n  --lg-row-active: linear-gradient(135deg, rgba(255, 255, 255, .21), rgba(255, 255, 255, .09));\n  --lg-row-glass: linear-gradient(135deg, rgba(255, 255, 255, .10), rgba(255, 255, 255, .035));\n  --lg-row-glass-hover: linear-gradient(135deg, rgba(255, 255, 255, .17), rgba(255, 255, 255, .075));\n  --lg-frost: linear-gradient(135deg, rgba(44, 46, 52, .44), rgba(20, 22, 27, .24) 48%, rgba(38, 40, 46, .34));\n  --lg-glass-bg: linear-gradient(145deg, rgba(57, 60, 67, .76) 0%, rgba(30, 32, 38, .66) 48%, rgba(32, 34, 40, .62) 100%);\n  --lg-rail-top: rgba(40, 42, 48, .97);\n  --lg-rail-bottom: rgba(18, 20, 25, .955);\n  --lg-rail-bg: linear-gradient(180deg, var(--lg-rail-top), var(--lg-rail-bottom));\n  --lg-sidebar-fade: rgba(22, 24, 29, .94);\n  --lg-header-bg: linear-gradient(135deg, rgba(54, 57, 64, .86), rgba(27, 29, 35, .68));\n  --lg-filter-bg: linear-gradient(135deg, rgba(43, 45, 52, .93), rgba(23, 25, 31, .86));\n  --lg-bubble-bg:\n    radial-gradient(120% 150% at 6% 0%, rgba(255, 255, 255, .14) 0%, rgba(255, 255, 255, 0) 54%),\n    linear-gradient(135deg, rgba(82, 86, 95, .82), rgba(56, 59, 67, .74));\n  --lg-bubble-border: rgba(255, 255, 255, .24);\n  --lg-bubble-ink: #f3f4f6;\n  --lg-chip-bg: rgba(255, 255, 255, .075);\n  --lg-chip-hover: rgba(255, 255, 255, .15);\n  --lg-code-bg: rgba(12, 14, 18, .58);\n  --lg-popover: rgba(32, 34, 40, .93);\n  --lg-popover-rim: rgba(255, 255, 255, .22);\n  --lg-shadow-ink: rgba(0, 0, 0, .60);\n  --lg-shadow-ambient: rgba(0, 0, 0, .34);\n  --lg-scroll-thumb: rgba(234, 236, 240, .22);\n  --lg-scroll-thumb-hover: rgba(234, 236, 240, .40);\n  --lg-new-bg: linear-gradient(180deg, rgba(66, 69, 77, .80), rgba(31, 34, 40, .56));\n  --lg-pane-tint: linear-gradient(130deg, rgba(47, 49, 56, .32), rgba(9, 11, 15, .12) 48%, rgba(36, 38, 44, .24));\n\n  --dsw-alias-bg-base: transparent !important;\n  --dsw-alias-bg-layer-1: rgba(44, 46, 52, .66) !important;\n  --dsw-alias-bg-layer-2: rgba(48, 50, 56, .44) !important;\n  --dsw-alias-bg-layer-3: rgba(48, 50, 57, .32) !important;\n  --dsw-alias-bg-overlay: var(--lg-popover) !important;\n  --dsw-alias-menu-surface-fill: var(--lg-popover) !important;\n  --dsw-alias-label-primary: var(--lg-ink) !important;\n  --dsw-alias-label-secondary: var(--lg-ink-2) !important;\n  --dsw-alias-label-tertiary: var(--lg-ink-3) !important;\n  --dsw-alias-label-caption: var(--lg-ink-4) !important;\n  --dsw-alias-label-on-color: #17191d !important;\n  --dsw-alias-brand-primary: var(--lg-ink) !important;\n  --dsw-alias-state-business-primary: var(--lg-accent) !important;\n  --dsw-alias-state-business-secondary: var(--lg-accent-strong) !important;\n  --dsw-alias-state-error-primary: #ff98a8 !important;\n  --dsw-alias-state-idle-primary: #979ca5 !important;\n  --dsw-alias-state-success-primary: #70cbb4 !important;\n  --dsw-alias-state-warn-primary: #e1bd7b !important;\n  --dsw-alias-border-l1: rgba(255, 255, 255, .11) !important;\n  --dsw-alias-border-l2: rgba(255, 255, 255, .19) !important;\n  --dsw-alias-border-l3: rgba(255, 255, 255, .13) !important;\n  --dsw-alias-border-l4: rgba(255, 255, 255, .26) !important;\n  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, .085) !important;\n  --dsw-alias-interactive-bg-hover-solid: rgba(52, 54, 61, .96) !important;\n  --dsw-alias-interactive-bg-active: rgba(255, 255, 255, .14) !important;\n  --dsw-alias-bg-module-platform: rgba(255, 255, 255, .05) !important;\n  --dsw-alias-button-floating-fill: rgba(255, 255, 255, .10) !important;\n  --dsw-alias-button-floating-hover: rgba(255, 255, 255, .18) !important;\n  --dsw-alias-button-elevated-fill: rgba(255, 255, 255, .08) !important;\n  --dsw-alias-card-fill: rgba(255, 255, 255, .06) !important;\n  --dsw-specific-sidebar-fill: rgba(24, 25, 29, .58) !important;\n  --dsw-specific-input-major: rgba(32, 34, 40, .58) !important;\n  --dsw-specific-menu-surface-fill: var(--lg-popover) !important;\n  --dsw-specific-selector: rgba(255, 255, 255, .08) !important;\n  --dsw-alias-markdown-code-block: var(--lg-code-bg) !important;\n  --dsw-alias-dialog-fill: rgba(29, 31, 37, .91) !important;\n  --dsw-alias-scrollbar-bg-l1: var(--lg-scroll-thumb) !important;\n  --dsw-alias-scrollbar-bg-l2: var(--lg-scroll-thumb) !important;\n  --dsw-alias-scrollbar-hover-l1: var(--lg-scroll-thumb-hover) !important;\n  --dsw-alias-scrollbar-hover-l2: var(--lg-scroll-thumb-hover) !important;\n  --dsh-scrollbar-thumb: var(--lg-scroll-thumb);\n  --dsh-scrollbar-thumb-hover: var(--lg-scroll-thumb-hover);\n  --dsw-alias-bubble: rgba(68, 72, 80, .74) !important;\n  --dsw-alias-button-info-fill: #e6e8eb !important;\n  --dsw-alias-button-info-hover: #ffffff !important;\n  --dsw-alias-appearance-selected-fill: linear-gradient(135deg, rgba(255, 255, 255, .22), rgba(255, 255, 255, .10)) !important;\n  --dsw-alias-appearance-selected-border: rgba(255, 255, 255, .25) !important;\n  --dsw-specific-sidebar-nav-item-active: linear-gradient(135deg, rgba(255, 255, 255, .22), rgba(255, 255, 255, .11)) !important;\n}\n\n/* ────────────────────────────────────────────────────────────────────────\n   2 · The room: real frosted translucency + neutral silver light\n   ──────────────────────────────────────────────────────────────────────── */\n\nhtml, body { background: transparent !important; }\nbody {\n  color: var(--lg-ink);\n  -webkit-font-smoothing: antialiased;\n  text-rendering: optimizeLegibility;\n}\n::selection { background: rgba(24, 26, 30, .18); color: inherit; }\nbody[data-ds-dark-theme] ::selection { background: rgba(255, 255, 255, .24); }\n\n/* The outer frame is a clear, lightly silvered pane. The Electron window is\n   translucent with a blurred desktop behind it; on an opaque host the same\n   sheet reads as bright mist. No saturated colour is added here. */\n[class$=\"_frame\"][data-rightbar-collapsed] {\n  isolation: isolate;\n  color: var(--lg-ink);\n  background-color: transparent !important;\n  background-image:\n    radial-gradient(48% 56% at 8% 0%, rgba(255, 255, 255, .68), rgba(255, 255, 255, 0) 74%),\n    radial-gradient(44% 56% at 92% 4%, rgba(255, 255, 255, .30), rgba(255, 255, 255, 0) 72%),\n    radial-gradient(54% 60% at 88% 100%, rgba(92, 98, 108, .13), rgba(92, 98, 108, 0) 72%),\n    radial-gradient(42% 52% at 10% 92%, rgba(132, 137, 147, .10), rgba(132, 137, 147, 0) 74%),\n    var(--lg-pane-tint) !important;\n  -webkit-backdrop-filter: blur(30px) saturate(115%);\n  backdrop-filter: blur(30px) saturate(115%);\n}\nbody[data-ds-dark-theme] [class$=\"_frame\"][data-rightbar-collapsed] {\n  background-image:\n    radial-gradient(48% 56% at 8% 0%, rgba(255, 255, 255, .085), rgba(255, 255, 255, 0) 74%),\n    radial-gradient(44% 56% at 92% 4%, rgba(255, 255, 255, .045), rgba(255, 255, 255, 0) 72%),\n    radial-gradient(54% 60% at 88% 100%, rgba(148, 154, 165, .10), rgba(148, 154, 165, 0) 72%),\n    radial-gradient(42% 52% at 10% 92%, rgba(255, 255, 255, .035), rgba(255, 255, 255, 0) 74%),\n    linear-gradient(130deg, rgba(36, 38, 44, .30), rgba(10, 12, 16, .13) 48%, rgba(30, 32, 38, .24)) !important;\n}\n\n/* Film grain: a tiny monochrome SVG noise layer, not an image asset. */\n[class$=\"_frame\"][data-rightbar-collapsed]::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  z-index: 8;\n  pointer-events: none;\n  border-radius: inherit;\n  opacity: .22;\n  mix-blend-mode: soft-light;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.48'/%3E%3C/svg%3E\");\n  background-size: 160px 160px;\n}\nbody[data-ds-dark-theme] [class$=\"_frame\"][data-rightbar-collapsed]::after { opacity: .30; }\n\n/* Caption strip: the part above the sidebar continues the very same rail\n   fill, so there is no seam between the strip and the column below. The\n   centre part stays clear to let the desktop glass run to the top edge.\n   DSH publishes the live sidebar width on the frame (Windows only), so the\n   fill follows resize and collapse without hard-coded widths. */\nhtml[data-windows-titlebar] [class$=\"_frame\"][data-rightbar-collapsed]::before {\n  content: '';\n  position: absolute;\n  inset: 0 0 auto;\n  height: var(--dsh-windows-titlebar-height, 40px);\n  z-index: 1;\n  pointer-events: none;\n  background:\n    linear-gradient(\n      to right,\n      var(--lg-rail-top) 0,\n      var(--lg-rail-top) var(--dsh-windows-sidebar-width, 0px),\n      transparent var(--dsh-windows-sidebar-width, 0px)\n    ) !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\n[class$=\"_frame\"][data-rightbar-collapsed] > [class$=\"_sidebarCol\"] { background: transparent !important; }\n[class$=\"_frame\"][data-rightbar-collapsed] > [class$=\"_centerCol\"] {\n  background: transparent !important;\n  border-left: 1px solid var(--lg-hairline);\n}\n[class$=\"_frame\"][data-rightbar-collapsed] > [class$=\"_rightbarCol\"] {\n  background: var(--lg-rail-bg) !important;\n  -webkit-backdrop-filter: blur(34px) saturate(120%);\n  backdrop-filter: blur(34px) saturate(120%);\n}\n[class$=\"_sidebarResize\"], [class$=\"_rightbarResize\"] { background: transparent; }\n\n/* ────────────────────────────────────────────────────────────────────────\n   3 · Sidebar rail, navigation and workspace cards\n   ──────────────────────────────────────────────────────────────────────── */\n\n[class$=\"_sidebarCol\"] .wtg9ga_root,\n.wtg9ga_root {\n  /* Keep the stacking context local for the top sheen only. Do NOT add\n     filter / backdrop-filter / transform here: the Windows titlebar toggle\n     is position:fixed inside this root and would be captured at the logo\n     instead of sitting in the caption row. */\n  position: relative;\n  z-index: 0;\n  background: var(--lg-rail-bg) !important;\n  border-right: 1px solid var(--lg-rim-soft) !important;\n  box-shadow:\n    inset 0 1px 0 var(--lg-rim),\n    inset -1px 0 0 var(--lg-hairline),\n    14px 0 44px -32px var(--lg-shadow-ink);\n}\n.wtg9ga_root::before {\n  content: '';\n  position: absolute;\n  inset: 0 0 auto;\n  height: 96px;\n  z-index: -1;\n  pointer-events: none;\n  background: linear-gradient(180deg, var(--lg-rim-soft), transparent);\n  opacity: .6;\n}\n.wtg9ga_brand { color: var(--lg-ink); }\n.wtg9ga_brandMark { filter: drop-shadow(0 2px 4px rgba(0, 0, 0, .12)); }\n.wtg9ga_brandName { font-weight: 650; letter-spacing: -.02em; color: var(--lg-ink); }\n.wtg9ga_iconButton {\n  border-radius: 11px;\n  color: var(--lg-ink-2);\n  transition: background-color .18s ease, color .18s ease, box-shadow .18s ease;\n}\n.wtg9ga_iconButton:hover {\n  background: var(--lg-row-hover);\n  color: var(--lg-ink);\n  box-shadow: inset 0 1px 0 var(--lg-rim-soft);\n}\n/* The Windows caption-row toggle sits on the rail/caption fill itself. Keep\n   its resting, hover and keyboard-focus surface that same fill instead of\n   painting a separate rounded block beside 应用 / 编辑. Focus feedback stays\n   visible through the stock outline. */\nhtml[data-windows-titlebar] .wtg9ga_root .wtg9ga_toggle,\nhtml[data-windows-titlebar] .wtg9ga_root .wtg9ga_toggle:hover,\nhtml[data-windows-titlebar] .wtg9ga_root .wtg9ga_toggle:focus {\n  background: transparent !important;\n  background-color: transparent !important;\n  box-shadow: none !important;\n}\nhtml[data-windows-titlebar] .wtg9ga_root .wtg9ga_toggle:hover {\n  color: var(--lg-ink);\n}\n/* No extra white sheen or inset top rim in the caption strip: the rail fill\n   runs straight through it from y=0. */\nhtml[data-windows-titlebar] .wtg9ga_root::before { display: none; }\nhtml[data-windows-titlebar] .wtg9ga_root {\n  box-shadow:\n    inset -1px 0 0 var(--lg-hairline),\n    14px 0 44px -32px var(--lg-shadow-ink);\n}\n.wtg9ga_newSession {\n  height: 38px;\n  border: 1px solid var(--lg-rim) !important;\n  border-radius: 14px !important;\n  background: var(--lg-new-bg) !important;\n  color: var(--lg-ink) !important;\n  font-weight: 600;\n  box-shadow:\n    inset 0 1px 0 var(--lg-rim),\n    inset 0 -10px 16px -14px rgba(0, 0, 0, .22),\n    0 12px 24px -14px var(--lg-shadow-ink),\n    0 2px 6px var(--lg-shadow-ambient) !important;\n  -webkit-backdrop-filter: blur(16px) saturate(125%);\n  backdrop-filter: blur(16px) saturate(125%);\n  transition: box-shadow .22s ease, background .22s ease, transform .22s ease;\n}\n.wtg9ga_newSession:hover {\n  box-shadow:\n    inset 0 1px 0 #fff,\n    inset 0 -10px 16px -14px rgba(0, 0, 0, .18),\n    0 14px 28px -14px var(--lg-shadow-ink),\n    0 3px 9px var(--lg-shadow-ambient) !important;\n}\n.wtg9ga_newSession:active { transform: translateY(1px); }\n.wtg9ga_newSessionShortcut { color: var(--lg-ink-3) !important; }\n.wtg9ga_scrollFade { background: linear-gradient(transparent, var(--lg-sidebar-fade, rgba(244, 245, 247, .64))); }\n.wtg9ga_panelRow {\n  min-height: 34px;\n  padding: 6px 10px;\n  border-radius: 14px;\n  color: var(--lg-ink);\n  font-weight: 500;\n  transition: background-color .18s ease, box-shadow .18s ease, color .18s ease;\n}\n.wtg9ga_panelRow:hover,\n.wtg9ga_panelRow[aria-expanded='true'] {\n  background: var(--lg-row-hover);\n  box-shadow: inset 0 1px 0 var(--lg-rim-soft), 0 1px 0 var(--lg-hairline);\n}\n.wtg9ga_panelGlyph { color: var(--lg-ink-2); }\n.wtg9ga_panelRow:has([aria-current='page']),\n.wtg9ga_panelRowActive {\n  background: var(--lg-row-active);\n  box-shadow: inset 0 1px 0 var(--lg-rim), 0 5px 14px -12px var(--lg-shadow-ink);\n}\n.GAkraW_sectionLabel {\n  color: var(--lg-ink-3);\n  font-size: 12px;\n  font-weight: 600;\n  letter-spacing: .08em;\n}\n.GAkraW_searchButton { border-radius: 9px; color: var(--lg-ink-3); transition: background-color .18s ease, color .18s ease; }\n.GAkraW_searchButton:hover { background: var(--lg-row-hover); color: var(--lg-ink); }\n.GAkraW_searchInput {\n  border-radius: 12px;\n  background: var(--lg-surface-2) !important;\n  border-color: var(--lg-rim-soft) !important;\n  color: var(--lg-ink);\n}\n.GAkraW_sessionOverflowButton { border-radius: 9px; color: var(--lg-ink-3); }\n.wnFoaW_projectRow,\n.wnFoaW_sessionRow {\n  border-radius: 13px;\n  /* DSH insets its own row paint by 3px per side via a transparent\n     border + padding-box. Keep that contract when our background shorthand\n     replaces the stock value, otherwise the glass leaks 3px left and right. */\n  background-clip: padding-box;\n  color: var(--lg-ink-2);\n  transition: background-color .17s ease, color .17s ease, box-shadow .17s ease;\n}\n.wnFoaW_projectRow:hover,\n.wnFoaW_sessionRow:hover { background: var(--lg-row-hover); background-clip: padding-box; color: var(--lg-ink); }\n.wnFoaW_projectRow .wnFoaW_projectText { font-weight: 560; color: var(--lg-ink); }\n.wnFoaW_folderActive { color: var(--lg-accent); }\n.wnFoaW_sessionRow[class*=\"_selected\"] {\n  background: var(--lg-row-active) !important;\n  background-clip: padding-box !important;\n  color: var(--lg-ink) !important;\n  box-shadow:\n    inset 0 1px 0 var(--lg-rim),\n    inset 0 0 0 1px var(--lg-hairline),\n    inset 0 -8px 14px -12px var(--lg-rim-soft);\n}\n.wnFoaW_sessionRow[class*=\"_selected\"] [class*=\"_title\"],\n.wnFoaW_sessionRow[class*=\"_selected\"] [class*=\"_text\"] { color: var(--lg-ink) !important; font-weight: 560; }\n.wnFoaW_rowActions { color: var(--lg-ink-3); }\n\n/* Workspace switching: DSH's row diffing stays native, while runtime.js\n   stretches the moving/entering/leaving rows vertically and sweeps this\n   temporary frosted cap over the changing group. Only the rows area is\n   covered, never the workspace title. Transform/opacity are the only animated\n   properties, so the sweep stays on the compositor. */\n.GAkraW_listArea { position: relative; }\n.lg-workspace-lens {\n  position: absolute;\n  z-index: 12;\n  left: 1px;\n  right: 3px;\n  box-sizing: border-box;\n  border-radius: 20px;\n  pointer-events: none;\n  overflow: hidden;\n  isolation: isolate;\n  transform-origin: 50% 0;\n  will-change: transform, opacity;\n  background:\n    linear-gradient(180deg, rgba(255, 255, 255, .50) 0%, rgba(255, 255, 255, .15) 19%, rgba(255, 255, 255, .02) 56%, rgba(255, 255, 255, .20) 100%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, .94),\n    inset 0 -1px 0 rgba(255, 255, 255, .50),\n    inset 1px 0 0 rgba(255, 255, 255, .34),\n    inset -1px 0 0 rgba(255, 255, 255, .30),\n    inset 0 12px 18px -12px rgba(255, 255, 255, .58),\n    inset 0 -14px 20px -14px rgba(60, 68, 82, .16),\n    0 16px 30px -20px rgba(23, 28, 38, .28);\n  -webkit-backdrop-filter: blur(14px) saturate(118%) brightness(1.035) contrast(1.025);\n  backdrop-filter: blur(14px) saturate(118%) brightness(1.035) contrast(1.025);\n}\n.lg-workspace-lens::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  pointer-events: none;\n  background:\n    radial-gradient(70% 28% at 44% 0%, rgba(255, 255, 255, .76) 0%, rgba(255, 255, 255, 0) 70%),\n    radial-gradient(90% 32% at 54% 104%, rgba(255, 255, 255, .52) 0%, rgba(255, 255, 255, 0) 70%),\n    linear-gradient(90deg, rgba(255, 255, 255, .32) 0%, rgba(255, 255, 255, 0) 9%, rgba(255, 255, 255, 0) 91%, rgba(255, 255, 255, .28) 100%);\n  mix-blend-mode: screen;\n}\nbody[data-ds-dark-theme] .lg-workspace-lens {\n  background:\n    linear-gradient(180deg, rgba(255, 255, 255, .13) 0%, rgba(255, 255, 255, .035) 22%, rgba(255, 255, 255, 0) 58%, rgba(255, 255, 255, .06) 100%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, .30),\n    inset 0 -1px 0 rgba(255, 255, 255, .11),\n    inset 1px 0 0 rgba(255, 255, 255, .09),\n    inset -1px 0 0 rgba(255, 255, 255, .08),\n    inset 0 12px 18px -12px rgba(255, 255, 255, .12),\n    0 18px 32px -20px rgba(0, 0, 0, .62);\n  -webkit-backdrop-filter: blur(14px) saturate(126%) brightness(1.08) contrast(1.02);\n  backdrop-filter: blur(14px) saturate(126%) brightness(1.08) contrast(1.02);\n}\nbody[data-ds-dark-theme] .lg-workspace-lens::before {\n  background:\n    radial-gradient(70% 28% at 44% 0%, rgba(255, 255, 255, .25) 0%, rgba(255, 255, 255, 0) 70%),\n    radial-gradient(90% 32% at 54% 104%, rgba(255, 255, 255, .13) 0%, rgba(255, 255, 255, 0) 70%),\n    linear-gradient(90deg, rgba(255, 255, 255, .10) 0%, rgba(255, 255, 255, 0) 9%, rgba(255, 255, 255, 0) 91%, rgba(255, 255, 255, .09) 100%);\n}\n\n.AnXs9G_triggerRow,\n._5Qcc8a_trigger {\n  box-sizing: border-box;\n  border-radius: 20px;\n  background: linear-gradient(180deg, rgba(255, 255, 255, .56), rgba(255, 255, 255, .26));\n  box-shadow:\n    inset 0 1px 0 var(--lg-rim),\n    inset 0 0 0 1px var(--lg-rim-soft),\n    0 8px 20px -14px var(--lg-shadow-ink);\n  -webkit-backdrop-filter: blur(18px) saturate(125%);\n  backdrop-filter: blur(18px) saturate(125%);\n}\nbody[data-ds-dark-theme] .AnXs9G_triggerRow,\nbody[data-ds-dark-theme] ._5Qcc8a_trigger {\n  background: linear-gradient(180deg, rgba(70, 73, 82, .42), rgba(28, 30, 36, .26));\n}\n.AnXs9G_triggerRow { height: 46px; border-radius: 23px; }\n._5Qcc8a_trigger { height: 40px; border-radius: 20px; color: var(--lg-ink); transition: background-color .18s ease; }\n._5Qcc8a_trigger:hover { background: var(--lg-row-hover); }\n._5Qcc8a_avatar { box-shadow: inset 0 0 0 1px var(--lg-rim), 0 2px 6px var(--lg-shadow-ambient); }\n.dshm_footAction {\n  border-radius: 10px;\n  color: var(--lg-ink-2);\n  transition: background-color .18s ease, color .18s ease;\n}\n.dshm_footAction:hover { background: var(--lg-row-hover); color: var(--lg-ink); }\n\n/* Global navigation (mobile / shell bar) keeps the same neutral glass. */\n.dshm_navItem { border-radius: 14px; color: var(--lg-ink-2); transition: background-color .18s ease, color .18s ease; }\n.dshm_navItem:hover { background: var(--lg-row-hover); color: var(--lg-ink); }\n.dshm_navItemActive {\n  background: var(--lg-row-active) !important;\n  color: var(--lg-ink) !important;\n  box-shadow: inset 0 1px 0 var(--lg-rim), 0 5px 14px -12px var(--lg-shadow-ink);\n}\n.dshm_sidebar { background: var(--lg-header-bg) !important; backdrop-filter: blur(34px) saturate(125%); }\n.dshm_scrim { background: rgba(12, 14, 18, .28); backdrop-filter: blur(4px); }\n.dshm_sidebarClose { border-radius: 10px; }\n\n/* ────────────────────────────────────────────────────────────────────────\n   4 · Dialogue header — floating silver glass bar with capsule tabs\n   ──────────────────────────────────────────────────────────────────────── */\n\n.an3WzG_root[data-phase] { background: transparent !important; }\n.an3WzG_header {\n  position: relative;\n  z-index: 4;\n  min-height: 72px;\n  margin: 10px 16px 7px 14px;\n  padding: 6px 20px 8px 16px;\n  border: 1px solid var(--lg-rim-soft) !important;\n  border-radius: 24px;\n  background: var(--lg-header-bg) !important;\n  box-shadow:\n    inset 0 1px 0 var(--lg-rim),\n    inset 0 -1px 0 var(--lg-hairline),\n    0 16px 34px -26px var(--lg-shadow-ink),\n    0 3px 10px -6px var(--lg-shadow-ambient);\n  -webkit-backdrop-filter: blur(28px) saturate(125%) brightness(1.02);\n  backdrop-filter: blur(28px) saturate(125%) brightness(1.02);\n}\n.an3WzG_root[data-phase='hero'] .an3WzG_headerBlank {\n  min-height: 0;\n  margin: 0;\n  padding: 10px 14px 0;\n  border: 0 !important;\n  border-radius: 0;\n  background: transparent !important;\n  box-shadow: none;\n  -webkit-backdrop-filter: none;\n  backdrop-filter: none;\n}\n.an3WzG_root[data-phase='hero'] .an3WzG_headerCorner button {\n  width: 32px;\n  height: 32px;\n  border: 1px solid var(--lg-rim-soft);\n  border-radius: 12px;\n  background: var(--lg-row-glass);\n  box-shadow: inset 0 1px 0 var(--lg-rim-soft), 0 8px 18px -14px var(--lg-shadow-ink);\n  -webkit-backdrop-filter: blur(20px) saturate(125%);\n  backdrop-filter: blur(20px) saturate(125%);\n}\n.an3WzG_root[data-phase='hero'] .an3WzG_headerCorner button:hover { background: var(--lg-row-glass-hover); }\n.an3WzG_crumb { color: var(--lg-ink); font-weight: 600; letter-spacing: -.01em; }\n/* Keep DSH's stock 10px gap above the tab row. The vertical alignment issue\n   was inside the pill itself, not the space between the title and tabs. */\n.an3WzG_tabs { align-items: center; }\n.an3WzG_viewTabs {\n  position: relative;\n  isolation: isolate;\n  gap: 2px;\n  min-height: 33px;\n  padding: 3px;\n  border: 1px solid var(--lg-rim-soft);\n  border-radius: 999px;\n  background: rgba(232, 234, 238, .34);\n  box-shadow: inset 0 1px 2px var(--lg-hairline), 0 1px 0 var(--lg-rim-soft);\n  -webkit-backdrop-filter: blur(12px) saturate(115%);\n  backdrop-filter: blur(12px) saturate(115%);\n}\nbody[data-ds-dark-theme] .an3WzG_viewTabs {\n  background: rgba(255, 255, 255, .055);\n  border-color: rgba(255, 255, 255, .11);\n  box-shadow: inset 0 1px 2px rgba(0, 0, 0, .20), 0 1px 0 rgba(255, 255, 255, .055);\n}\n/* One shared liquid-glass lens glides between the real DSH tab buttons.\n   runtime.js measures the active [role=tab][aria-selected=true] and writes\n   --lg-tab-x/y/w/h; the slightly different spring curves on transform and\n   width make the pill stretch a little on the way, then settle like jelly. */\n.an3WzG_viewTabs::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  top: 0;\n  z-index: 0;\n  width: var(--lg-tab-w, 0px);\n  height: var(--lg-tab-h, 0px);\n  border-radius: 999px;\n  pointer-events: none;\n  opacity: 0;\n  transform: translate3d(var(--lg-tab-x, 0px), var(--lg-tab-y, 0px), 0);\n  background:\n    radial-gradient(130% 165% at 14% 0%, rgba(255, 255, 255, .99) 0%, rgba(255, 255, 255, 0) 56%),\n    radial-gradient(100% 120% at 86% 112%, rgba(124, 136, 154, .28) 0%, rgba(124, 136, 154, 0) 58%),\n    linear-gradient(180deg, rgba(255, 255, 255, .97) 0%, rgba(245, 247, 250, .88) 46%, rgba(216, 222, 231, .84) 100%);\n  box-shadow:\n    inset 0 1.5px 1px rgba(255, 255, 255, .99),\n    inset 0 -1.5px 1px rgba(255, 255, 255, .72),\n    inset 0 -9px 12px -8px rgba(60, 74, 96, .27),\n    inset 0 0 0 .5px rgba(255, 255, 255, .56),\n    0 4px 10px -2px rgba(20, 28, 42, .24),\n    0 1px 2px rgba(20, 28, 42, .13);\n  transition:\n    transform .46s cubic-bezier(.3, 1.32, .32, 1),\n    width .46s cubic-bezier(.25, 1.12, .35, 1),\n    height .3s ease,\n    opacity .16s ease;\n  will-change: transform, width;\n}\nbody[data-ds-dark-theme] .an3WzG_viewTabs::before {\n  background:\n    radial-gradient(130% 165% at 14% 0%, rgba(255, 255, 255, .54) 0%, rgba(255, 255, 255, 0) 56%),\n    radial-gradient(100% 120% at 86% 112%, rgba(0, 0, 0, .28) 0%, rgba(0, 0, 0, 0) 58%),\n    linear-gradient(180deg, rgba(116, 120, 131, .94) 0%, rgba(86, 90, 100, .90) 46%, rgba(55, 58, 67, .88) 100%);\n  box-shadow:\n    inset 0 1.5px 1px rgba(255, 255, 255, .40),\n    inset 0 -1.5px 1px rgba(255, 255, 255, .16),\n    inset 0 -9px 12px -8px rgba(0, 0, 0, .42),\n    inset 0 0 0 .5px rgba(255, 255, 255, .16),\n    0 4px 11px -2px rgba(0, 0, 0, .42),\n    0 1px 2px rgba(0, 0, 0, .24);\n}\n/* A transparent optical cap rides above the glass body (but still under the\n   label): the bright curved crown, lower caustic crescent and thin rim\n   highlights read as the polished edge of a thick lens. It is pure light, so\n   adjacent tab labels stay sharp while the pill travels. */\n.an3WzG_viewTabs::after {\n  content: '';\n  position: absolute;\n  left: 0;\n  top: 0;\n  z-index: 1;\n  width: var(--lg-tab-w, 0px);\n  height: var(--lg-tab-h, 0px);\n  border-radius: 999px;\n  pointer-events: none;\n  opacity: 0;\n  transform: translate3d(var(--lg-tab-x, 0px), var(--lg-tab-y, 0px), 0);\n  background:\n    radial-gradient(64% 24% at 50% 3%, rgba(255, 255, 255, .98) 0%, rgba(255, 255, 255, .24) 48%, rgba(255, 255, 255, 0) 74%),\n    radial-gradient(92% 38% at 50% 108%, rgba(255, 255, 255, .72) 0%, rgba(255, 255, 255, 0) 68%),\n    linear-gradient(90deg, rgba(255, 255, 255, .55) 0%, rgba(255, 255, 255, 0) 10%, rgba(255, 255, 255, 0) 90%, rgba(255, 255, 255, .48) 100%);\n  box-shadow:\n    inset 0 0 0 1px rgba(255, 255, 255, .40),\n    inset 0 0 8px rgba(255, 255, 255, .16);\n  transition:\n    transform .46s cubic-bezier(.3, 1.32, .32, 1),\n    width .46s cubic-bezier(.25, 1.12, .35, 1),\n    height .3s ease,\n    opacity .16s ease;\n  will-change: transform, width;\n}\nbody[data-ds-dark-theme] .an3WzG_viewTabs::after {\n  background:\n    radial-gradient(64% 24% at 50% 3%, rgba(255, 255, 255, .58) 0%, rgba(255, 255, 255, .14) 50%, rgba(255, 255, 255, 0) 74%),\n    radial-gradient(92% 38% at 50% 108%, rgba(255, 255, 255, .28) 0%, rgba(255, 255, 255, 0) 68%),\n    linear-gradient(90deg, rgba(255, 255, 255, .20) 0%, rgba(255, 255, 255, 0) 11%, rgba(255, 255, 255, 0) 89%, rgba(255, 255, 255, .22) 100%);\n  box-shadow:\n    inset 0 0 0 1px rgba(255, 255, 255, .22),\n    inset 0 0 8px rgba(255, 255, 255, .08);\n}\n.an3WzG_viewTabs[data-liqua-tab='ready']::before,\n.an3WzG_viewTabs[data-liqua-tab='ready']::after { opacity: 1; }\n.an3WzG_tab {\n  position: relative;\n  z-index: 2;\n  /* DSH reserves extra hit area with margin: -10px 0 0 and padding-top: 10px.\n     Reset the negative margin here so the real tab box, its centred label and\n     the measured lens all share the same box inside the 33px glass track. */\n  margin: 0;\n  min-height: 25px;\n  padding: 3px 14px;\n  border-radius: 999px;\n  color: var(--lg-ink-2);\n  font-weight: 500;\n  transform: scale(1);\n  transform-origin: center;\n  transition: color .18s ease, background .18s ease, box-shadow .18s ease, transform .36s cubic-bezier(.3, 1.22, .3, 1);\n}\n.an3WzG_tab:hover { color: var(--lg-ink); background: rgba(255, 255, 255, .34); }\nbody[data-ds-dark-theme] .an3WzG_tab { color: var(--lg-ink-2); }\nbody[data-ds-dark-theme] .an3WzG_tab:hover { color: var(--lg-ink); background: rgba(255, 255, 255, .08); }\n.an3WzG_tabActive,\nbody[data-ds-dark-theme] .an3WzG_tabActive {\n  color: var(--lg-ink) !important;\n  font-weight: 600;\n  background: linear-gradient(180deg, rgba(255, 255, 255, .96), rgba(235, 237, 241, .84)) !important;\n  box-shadow:\n    inset 0 1px 0 #fff,\n    0 2px 6px rgba(0, 0, 0, .10),\n    0 0 0 1px rgba(0, 0, 0, .05);\n}\n.an3WzG_viewTabs[data-liqua-tab='ready'] .an3WzG_tabActive {\n  transform: scale(1.075);\n}\nbody[data-ds-dark-theme] .an3WzG_tabActive {\n  background: linear-gradient(180deg, rgba(94, 98, 108, .90), rgba(58, 61, 70, .82)) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .26), 0 2px 6px rgba(0, 0, 0, .28), 0 0 0 1px rgba(255, 255, 255, .12);\n}\n.an3WzG_tabActive::after, .an3WzG_tab::after { display: none !important; }\n/* Once the lens is live, the button itself stays clear; the shared pseudo-\n   element above is the only active surface, so it can travel between tabs. */\n.an3WzG_viewTabs[data-liqua-tab='ready'] .an3WzG_tab:hover,\nbody[data-ds-dark-theme] .an3WzG_viewTabs[data-liqua-tab='ready'] .an3WzG_tab:hover {\n  background: transparent !important;\n}\n.an3WzG_viewTabs[data-liqua-tab='ready'] .an3WzG_tabActive,\nbody[data-ds-dark-theme] .an3WzG_viewTabs[data-liqua-tab='ready'] .an3WzG_tabActive {\n  background: transparent !important;\n  box-shadow: none !important;\n}\n\n/* ────────────────────────────────────────────────────────────────────────\n   5 · Reading sheet: clear glass, ink typography, silver bubbles\n   ──────────────────────────────────────────────────────────────────────── */\n\n.an3WzG_root[data-phase='active'] .an3WzG_scrollBody {\n  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 15px, #000 100%);\n  mask-image: linear-gradient(to bottom, transparent 0, #000 15px, #000 100%);\n}\n.an3WzG_composerSeat { background: transparent !important; }\n[data-message-bubble] {\n  border: 1px solid var(--lg-bubble-border);\n  border-radius: 22px 22px 8px 22px !important;\n  background: var(--lg-bubble-bg) !important;\n  color: var(--lg-bubble-ink) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, .86),\n    inset 0 -1px 0 rgba(0, 0, 0, .05),\n    0 14px 30px -20px var(--lg-shadow-ink),\n    0 2px 6px rgba(0, 0, 0, .06) !important;\n  -webkit-backdrop-filter: blur(20px) saturate(125%);\n  backdrop-filter: blur(20px) saturate(125%);\n}\nbody[data-ds-dark-theme] [data-message-bubble] {\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, .28),\n    inset 0 -1px 0 rgba(0, 0, 0, .18),\n    0 16px 32px -20px rgba(0, 0, 0, .55),\n    0 2px 6px rgba(0, 0, 0, .24) !important;\n}\n[data-message-bubble] :is(p, li, span, strong, em, a, code, pre, blockquote) { color: inherit; }\n[data-message-bubble] :not(pre) > code {\n  background: rgba(255, 255, 255, .48);\n  border-color: rgba(0, 0, 0, .08);\n  color: var(--lg-bubble-ink);\n}\nbody[data-ds-dark-theme] [data-message-bubble] :not(pre) > code { background: rgba(0, 0, 0, .26); border-color: rgba(255, 255, 255, .13); }\n.an3WzG_root :not(pre) > code {\n  border: 1px solid var(--lg-hairline);\n  border-radius: 6px;\n  background: var(--lg-code-bg);\n  color: var(--lg-ink);\n}\n.an3WzG_root pre {\n  border: 1px solid var(--lg-hairline);\n  border-radius: 16px;\n  background: var(--lg-code-bg) !important;\n  box-shadow: inset 0 1px 0 var(--lg-rim-soft), 0 8px 20px -18px var(--lg-shadow-ink);\n  -webkit-backdrop-filter: blur(14px) saturate(115%);\n  backdrop-filter: blur(14px) saturate(115%);\n}\n.an3WzG_root table {\n  border: 1px solid var(--lg-hairline);\n  border-radius: 14px;\n  background: rgba(255, 255, 255, .30);\n  border-collapse: separate;\n  border-spacing: 0;\n  overflow: hidden;\n}\nbody[data-ds-dark-theme] .an3WzG_root table { background: rgba(255, 255, 255, .045); }\n.an3WzG_root table th { background: rgba(255, 255, 255, .38); color: var(--lg-ink); font-weight: 600; }\nbody[data-ds-dark-theme] .an3WzG_root table th { background: rgba(255, 255, 255, .075); }\n.an3WzG_root table :is(th, td) { border-color: var(--lg-hairline) !important; }\n.an3WzG_root blockquote {\n  border-left: 2px solid var(--lg-ink-4);\n  border-radius: 0 12px 12px 0;\n  background: rgba(255, 255, 255, .26);\n  color: var(--lg-ink-2);\n}\nbody[data-ds-dark-theme] .an3WzG_root blockquote { background: rgba(255, 255, 255, .055); }\n.an3WzG_root a { color: var(--lg-ink); text-decoration-color: var(--lg-ink-4); text-underline-offset: 3px; }\n.an3WzG_root a:hover { text-decoration-color: var(--lg-ink); }\n.an3WzG_root [data-message-attachments] { gap: 10px; }\n.an3WzG_root :focus-visible { outline: 2px solid var(--lg-ink-3); outline-offset: 2px; border-radius: 8px; }\n.an3WzG_root hr { border-color: var(--lg-hairline); }\n.an3WzG_root mark { background: rgba(0, 0, 0, .12); color: inherit; border-radius: 3px; }\nbody[data-ds-dark-theme] .an3WzG_root mark { background: rgba(255, 255, 255, .20); }\n\n/* Composer: the largest lens in the interface. Its white top rim and dark\n   lower caustic use shape and contrast instead of hue. */\n.GRgSLq_card {\n  position: relative;\n  isolation: isolate;\n  padding-top: 10px;\n  border: 1px solid var(--lg-rim) !important;\n  border-radius: 28px !important;\n  background: var(--lg-glass-bg) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, .98),\n    inset 0 0 0 .5px rgba(255, 255, 255, .35),\n    inset 0 -1px 0 rgba(0, 0, 0, .08),\n    inset 0 -20px 32px -26px rgba(0, 0, 0, .26),\n    0 30px 56px -26px var(--lg-shadow-ink),\n    0 12px 24px -14px var(--lg-shadow-ambient),\n    0 0 0 1px rgba(255, 255, 255, .20),\n    0 2px 6px -2px rgba(0, 0, 0, .08) !important;\n  -webkit-backdrop-filter: blur(34px) saturate(128%) brightness(1.03);\n  backdrop-filter: blur(34px) saturate(128%) brightness(1.03);\n  transition: box-shadow .22s ease, border-color .22s ease, background .22s ease;\n}\nbody[data-ds-dark-theme] .GRgSLq_card {\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, .30),\n    inset 0 0 0 .5px rgba(255, 255, 255, .10),\n    inset 0 -1px 0 rgba(0, 0, 0, .26),\n    inset 0 -22px 34px -26px rgba(0, 0, 0, .44),\n    0 34px 60px -26px rgba(0, 0, 0, .72),\n    0 12px 24px -14px rgba(0, 0, 0, .42),\n    0 0 0 1px rgba(255, 255, 255, .06),\n    0 2px 6px -2px rgba(0, 0, 0, .30) !important;\n}\n.GRgSLq_card::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  pointer-events: none;\n  border-radius: inherit;\n  background:\n    radial-gradient(110% 84% at 02% 0%, rgba(255, 255, 255, .68), transparent 46%),\n    linear-gradient(118deg, transparent 31%, rgba(255, 255, 255, .24) 43%, rgba(255, 255, 255, .05) 49%, transparent 58%);\n  opacity: .86;\n}\nbody[data-ds-dark-theme] .GRgSLq_card::before {\n  background:\n    radial-gradient(110% 84% at 02% 0%, rgba(255, 255, 255, .19), transparent 46%),\n    linear-gradient(118deg, transparent 31%, rgba(255, 255, 255, .09) 43%, rgba(255, 255, 255, .02) 49%, transparent 58%);\n}\n.GRgSLq_card:focus-within {\n  border-color: rgba(255, 255, 255, .98) !important;\n  box-shadow:\n    inset 0 1px 0 #fff,\n    inset 0 0 0 .5px rgba(255, 255, 255, .48),\n    inset 0 -1px 0 rgba(0, 0, 0, .09),\n    inset 0 -20px 32px -26px rgba(0, 0, 0, .24),\n    0 32px 58px -26px var(--lg-shadow-ink),\n    0 0 0 3px rgba(255, 255, 255, .34),\n    0 0 0 4px var(--lg-hairline-strong) !important;\n}\nbody[data-ds-dark-theme] .GRgSLq_card:focus-within {\n  border-color: rgba(255, 255, 255, .46) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, .38),\n    inset 0 0 0 .5px rgba(255, 255, 255, .14),\n    inset 0 -1px 0 rgba(0, 0, 0, .28),\n    inset 0 -22px 34px -26px rgba(0, 0, 0, .44),\n    0 36px 62px -26px rgba(0, 0, 0, .76),\n    0 0 0 3px rgba(255, 255, 255, .075),\n    0 0 0 4px rgba(255, 255, 255, .16) !important;\n}\n.GRgSLq_input { caret-color: var(--lg-ink); }\n.GRgSLq_input::placeholder, .GRgSLq_placeholder { color: var(--lg-ink-3) !important; opacity: 1; }\n.GRgSLq_add {\n  width: 32px;\n  height: 32px;\n  border: 1px solid var(--lg-rim-soft) !important;\n  border-radius: 999px !important;\n  background: var(--lg-chip-bg) !important;\n  color: var(--lg-ink) !important;\n  box-shadow: inset 0 1px 0 var(--lg-rim), 0 4px 10px -8px var(--lg-shadow-ink);\n  transition: background-color .18s ease, box-shadow .18s ease, transform .18s ease;\n}\n.GRgSLq_add:hover:not(:disabled) { background: var(--lg-chip-hover) !important; box-shadow: inset 0 1px 0 #fff, 0 6px 14px -9px var(--lg-shadow-ink); }\n.GRgSLq_add:active:not(:disabled) { transform: scale(.96); }\n.GRgSLq_select {\n  border-radius: 999px !important;\n  color: var(--lg-ink-2) !important;\n  transition: background-color .18s ease, color .18s ease;\n}\n.GRgSLq_select:hover:not(:disabled) { background: var(--lg-row-hover) !important; color: var(--lg-ink) !important; }\n.GRgSLq_primary {\n  width: 34px;\n  height: 34px;\n  border: 1px solid rgba(255, 255, 255, .32) !important;\n  border-radius: 999px !important;\n  background: linear-gradient(145deg, #666b74 0%, #30343b 48%, #1b1e23 100%) !important;\n  color: #ffffff !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, .42),\n    inset 0 -3px 6px -4px rgba(0, 0, 0, .5),\n    0 8px 18px -8px rgba(0, 0, 0, .42),\n    0 1px 3px rgba(0, 0, 0, .18) !important;\n  transition: transform .18s ease, box-shadow .18s ease, filter .18s ease;\n}\n.GRgSLq_primary:hover:not(:disabled) { filter: brightness(1.12); transform: translateY(-1px); }\n.GRgSLq_primary:active:not(:disabled) { transform: translateY(0) scale(.97); }\nbody[data-ds-dark-theme] .GRgSLq_primary {\n  border-color: rgba(255, 255, 255, .56) !important;\n  background: linear-gradient(145deg, #ffffff 0%, #dcdfe4 48%, #acb1ba 100%) !important;\n  color: #16181c !important;\n  box-shadow:\n    inset 0 1px 0 #fff,\n    inset 0 -3px 6px -4px rgba(0, 0, 0, .3),\n    0 8px 20px -8px rgba(0, 0, 0, .62),\n    0 1px 3px rgba(0, 0, 0, .24) !important;\n}\n.an3WzG_root[data-phase='hero'] .GRgSLq_card { border-radius: 30px !important; }\n.GRgSLq_root :focus-visible { outline-color: var(--lg-ink-3); }\n\n/* ────────────────────────────────────────────────────────────────────────\n   6 · Floating surfaces, settings, plugin manager\n   ──────────────────────────────────────────────────────────────────────── */\n\n:where([role=\"menu\"], [role=\"listbox\"], [role=\"dialog\"], [class$=\"_dialog\"], [class$=\"_popover\"], [class$=\"_menuContent\"], [class$=\"_menuPanel\"], [data-menu-material]) {\n  border-color: var(--lg-rim-soft) !important;\n  border-radius: 18px;\n  background: var(--lg-popover) !important;\n  color: var(--lg-ink);\n  box-shadow:\n    inset 0 1px 0 var(--lg-rim),\n    0 26px 64px -30px var(--lg-shadow-ink),\n    0 8px 22px -14px var(--lg-shadow-ambient) !important;\n  -webkit-backdrop-filter: blur(30px) saturate(128%);\n  backdrop-filter: blur(30px) saturate(128%);\n}\n:where([role=\"menuitem\"], [role=\"option\"]) { border-radius: 11px !important; color: var(--lg-ink-2); }\n:where([role=\"menuitem\"], [role=\"option\"]):is(:hover, :focus, [data-highlighted], [aria-selected='true']) {\n  background: var(--lg-row-active) !important;\n  color: var(--lg-ink) !important;\n  box-shadow: inset 0 1px 0 var(--lg-rim-soft) !important;\n}\n:where([role=\"tooltip\"]) {\n  border: 1px solid var(--lg-rim-soft);\n  border-radius: 10px;\n  background: var(--lg-popover) !important;\n  color: var(--lg-ink) !important;\n  box-shadow: inset 0 1px 0 var(--lg-rim), 0 10px 24px -14px var(--lg-shadow-ink) !important;\n  -webkit-backdrop-filter: blur(22px) saturate(125%);\n  backdrop-filter: blur(22px) saturate(125%);\n}\ninput:not([type=\"checkbox\"]):not([type=\"radio\"]), textarea, select {\n  border-color: var(--lg-hairline) !important;\n  background-color: var(--lg-surface-2) !important;\n  color: var(--lg-ink) !important;\n}\ninput::placeholder, textarea::placeholder { color: var(--lg-ink-4) !important; }\nselect {\n  border-radius: 10px;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12' fill='none'%3E%3Cpath d='M3 4.5L6 7.5L9 4.5' stroke='%237C828C' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");\n  background-repeat: no-repeat;\n  background-position: right 8px center;\n  appearance: none;\n  padding-right: 26px;\n}\nselect:focus { border-color: var(--lg-ink-4) !important; box-shadow: 0 0 0 3px var(--lg-hairline) !important; outline: none; }\n::-webkit-scrollbar { width: 10px; height: 10px; }\n::-webkit-scrollbar-track { background: transparent; }\n::-webkit-scrollbar-thumb {\n  border: 3px solid transparent;\n  border-radius: 999px;\n  background: var(--lg-scroll-thumb) !important;\n  background-clip: padding-box !important;\n}\n::-webkit-scrollbar-thumb:hover { background: var(--lg-scroll-thumb-hover) !important; background-clip: padding-box !important; }\n\n/* Settings: a large frosted pane, neutral selected tokens, rounded tabs. */\n.AnXs9G_panel {\n  border: 1px solid var(--lg-rim-soft);\n  background: linear-gradient(145deg, rgba(251, 251, 252, .90), rgba(236, 238, 242, .80)) !important;\n  box-shadow:\n    inset 0 1px 0 #fff,\n    inset 0 0 0 1px rgba(255, 255, 255, .24),\n    0 32px 80px -32px rgba(0, 0, 0, .32),\n    0 10px 30px -18px rgba(0, 0, 0, .18) !important;\n  -webkit-backdrop-filter: blur(38px) saturate(120%) brightness(1.03);\n  backdrop-filter: blur(38px) saturate(120%) brightness(1.03);\n}\nbody[data-ds-dark-theme] .AnXs9G_panel {\n  border-color: rgba(255, 255, 255, .17);\n  background: linear-gradient(145deg, rgba(40, 42, 48, .92), rgba(19, 21, 26, .86)) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, .18),\n    inset 0 0 0 1px rgba(255, 255, 255, .06),\n    0 36px 88px -32px rgba(0, 0, 0, .74),\n    0 10px 30px -18px rgba(0, 0, 0, .48) !important;\n}\n.AnXs9G_navCell {\n  border-radius: 12px;\n  color: var(--lg-ink-2);\n  transition: background-color .18s ease, color .18s ease, box-shadow .18s ease;\n}\n.AnXs9G_navCell:hover { background: var(--lg-row-hover); color: var(--lg-ink); }\n.AnXs9G_navCell.AnXs9G_active {\n  color: var(--lg-ink);\n  font-weight: 560;\n  box-shadow: inset 0 1px 0 var(--lg-rim-soft), 0 4px 12px -10px var(--lg-shadow-ink);\n}\n.Iwzhua_themeCube {\n  border: 1px solid var(--lg-rim-soft);\n  border-radius: 16px;\n  background: var(--lg-row-glass);\n  box-shadow: inset 0 1px 0 var(--lg-rim-soft);\n  transition: background .18s ease, border-color .18s ease, box-shadow .18s ease, color .18s ease;\n}\n.Iwzhua_themeCube:hover:not(.Iwzhua_selected) { border-color: var(--lg-rim); background: var(--lg-row-glass-hover); }\n.Iwzhua_themeCube.Iwzhua_selected {\n  border-color: var(--dsw-alias-appearance-selected-border);\n  box-shadow: inset 0 1px 0 var(--lg-rim), 0 8px 18px -14px var(--lg-shadow-ink);\n}\n\n/* Plugin manager cards keep the quiet glass row language. */\n/* DSH paints its own hover/pressed fill on the full clickable <li>\n   (.card.cardLink) when a plugin row is hovered.  That native surface sits\n   outside the inset glass face and made a second, larger button flash below\n   it.  Keep the native control for semantics/focus and paint only the glass. */\n.V7pFBG_card,\n.V7pFBG_card:hover,\n.V7pFBG_card:active,\n.V7pFBG_card:focus-within {\n  background: transparent !important;\n}\n.V7pFBG_cardHead {\n  margin-inline: 8px;\n  border: 1px solid var(--lg-rim-soft);\n  border-radius: 18px;\n  background: var(--lg-row-glass);\n  box-shadow: inset 0 1px 0 var(--lg-rim-soft);\n  -webkit-backdrop-filter: blur(18px) saturate(120%);\n  backdrop-filter: blur(18px) saturate(120%);\n  transition: background .18s ease, border-color .18s ease, box-shadow .18s ease;\n}\n.V7pFBG_card:hover .V7pFBG_cardHead,\n.V7pFBG_card:focus-within .V7pFBG_cardHead {\n  border-color: var(--lg-rim);\n  background: var(--lg-row-glass-hover);\n  box-shadow: inset 0 1px 0 #fff, inset 0 0 0 1px rgba(255, 255, 255, .08);\n}\nbody[data-ds-dark-theme] .V7pFBG_card:hover .V7pFBG_cardHead,\nbody[data-ds-dark-theme] .V7pFBG_card:focus-within .V7pFBG_cardHead {\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), inset 0 0 0 1px rgba(255, 255, 255, .045);\n}\n.V7pFBG_cardIcon {\n  border: 1px solid var(--lg-rim-soft);\n  border-radius: 14px;\n  background: rgba(255, 255, 255, .46);\n  box-shadow: inset 0 1px 0 var(--lg-rim), 0 4px 10px -8px var(--lg-shadow-ink);\n}\nbody[data-ds-dark-theme] .V7pFBG_cardIcon { background: rgba(255, 255, 255, .075); }\n\n/* Tabs / segmented filters use one fully rounded, frosted silhouette. */\n.V7pFBG_pageTabs { border-radius: 999px; }\n.V7pFBG_pageTabList,\n[class*=\"_tabs\"][role=\"tablist\"] {\n  border: 1px solid var(--lg-rim-soft) !important;\n  border-radius: 999px !important;\n  background: var(--lg-row-glass) !important;\n  box-shadow: inset 0 1px 0 var(--lg-rim-soft), 0 6px 18px -16px var(--lg-shadow-ink) !important;\n  -webkit-backdrop-filter: blur(20px) saturate(120%);\n  backdrop-filter: blur(20px) saturate(120%);\n}\n.V7pFBG_pageTabList button, .V7pFBG_pageTabList [role=\"tab\"] { border-radius: 999px !important; }\n.V7pFBG_groupMore { border-radius: 999px; color: var(--lg-ink-2); }\n\n/* ★ v2 fix: the plugin header is one frosted glass bar with 22px radius on\n   EVERY corner. Stock paints ::before from edge to edge with bg-base; since\n   our base is transparent, cards scrolled beneath used to show through it\n   while the right-hand end stayed round and the left met the pane edge.\n   The painted pane now lives on the centered header itself, so both sides\n   share the same curvature and the content underneath is genuinely blurred. */\n.V7pFBG_pageBody > .V7pFBG_pageBar[data-natural]::before { display: none !important; }\n.V7pFBG_pageBody > .V7pFBG_pageBar[data-natural][data-compact]::after { display: none !important; }\n.V7pFBG_pageBar[data-natural] > .V7pFBG_pageHead {\n  overflow: visible !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  clip-path: none !important;\n}\n/* DSH measures the heading, actions and tabs with absolute coordinates starting\n   at the card's inner edge. Rather than moving those JS-positioned parts, draw\n   the glass sheet behind and 20px outside them on the sides and 18px below:\n   the same geometry then reads as generous inner padding at every width. */\n.V7pFBG_pageBar[data-natural] > .V7pFBG_pageHead::before {\n  content: '';\n  position: absolute;\n  z-index: 0;\n  top: 0;\n  right: -20px;\n  bottom: -18px;\n  left: -20px;\n  box-sizing: border-box;\n  border: 1px solid var(--lg-rim-soft);\n  border-radius: 24px;\n  background: var(--lg-filter-bg);\n  box-shadow:\n    inset 0 1px 0 var(--lg-rim),\n    inset 0 -1px 0 var(--lg-hairline),\n    0 16px 38px -26px var(--lg-shadow-ink),\n    0 4px 12px -8px var(--lg-shadow-ambient);\n  -webkit-backdrop-filter: blur(34px) saturate(125%) brightness(1.02);\n  backdrop-filter: blur(34px) saturate(125%) brightness(1.02);\n  pointer-events: none;\n  transition: background .20s ease, border-color .20s ease, box-shadow .20s ease;\n}\n\nbody[data-ds-dark-theme] .V7pFBG_pageBar[data-natural] > .V7pFBG_pageHead::before {\n  border-color: rgba(255, 255, 255, .17);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, .20),\n    inset 0 -1px 0 rgba(0, 0, 0, .22),\n    0 18px 42px -26px rgba(0, 0, 0, .68);\n}\n\n.V7pFBG_pageBar[data-natural][data-compact] > .V7pFBG_pageHead::before {\n  top: -1px;\n  bottom: -7px;\n  border-radius: 22px;\n  box-shadow:\n    inset 0 1px 0 var(--lg-rim),\n    inset 0 -1px 0 var(--lg-hairline),\n    0 16px 40px -22px var(--lg-shadow-ink),\n    0 4px 14px -8px var(--lg-shadow-ambient);\n}\n\n/* The pre-existing block below is kept as the visual spec reference for the\n   compact text surfaces; the actual painted card is ::before above. */\n/*\n.V7pFBG_pageBar[data-natural] > .V7pFBG_pageHead {\n  box-sizing: border-box;\n  width: 100%;\n  max-width: 960px;\n  border: 1px solid var(--lg-rim-soft) !important;\n  border-radius: 22px !important;\n  background: var(--lg-filter-bg) !important;\n  box-shadow:\n    inset 0 1px 0 var(--lg-rim),\n    inset 0 -1px 0 var(--lg-hairline),\n    0 16px 38px -26px var(--lg-shadow-ink),\n    0 4px 12px -8px var(--lg-shadow-ambient) !important;\n  -webkit-backdrop-filter: blur(34px) saturate(125%) brightness(1.02);\n  backdrop-filter: blur(34px) saturate(125%) brightness(1.02);\n  clip-path: none !important;\n  overflow: hidden;\n  transition: height .20s ease, background .20s ease, box-shadow .20s ease;\n}\nbody[data-ds-dark-theme] .V7pFBG_pageBar[data-natural] > .V7pFBG_pageHead {\n  border-color: rgba(255, 255, 255, .17) !important;\n  background: var(--lg-filter-bg) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, .20),\n    inset 0 -1px 0 rgba(0, 0, 0, .22),\n    0 18px 42px -26px rgba(0, 0, 0, .68) !important;\n}\n.V7pFBG_pageBar[data-natural][data-compact] > .V7pFBG_pageHead {\n  box-shadow:\n    inset 0 1px 0 var(--lg-rim),\n    inset 0 -1px 0 var(--lg-hairline),\n    0 16px 40px -22px var(--lg-shadow-ink),\n    0 4px 14px -8px var(--lg-shadow-ambient) !important;\n}\n*/\n\n/* Small radii / hover surfaces not already owned by a component module. */\n[data-plugin-item], .V7pFBG_infoButton, .V7pFBG_groupMore { border-radius: 10px; }\n.V7pFBG_pageBody :is(button, [role=\"tab\"], input)[class*=\"_pill\"] { border-radius: 999px; }\n\n/* ────────────────────────────────────────────────────────────────────────\n   7 · Motion and responsive guardrails\n   ──────────────────────────────────────────────────────────────────────── */\n\n@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: .01ms !important;\n    animation-iteration-count: 1 !important;\n    scroll-behavior: auto !important;\n  }\n  .wtg9ga_newSession, .GRgSLq_card, .GRgSLq_primary, .GRgSLq_add,\n  .V7pFBG_pageBar[data-natural] > .V7pFBG_pageHead { transition: none !important; }\n}\n\n@media (max-width: 880px) {\n  .an3WzG_header { margin: 8px 10px 0 10px; padding: 6px 14px 8px 12px; border-radius: 20px; }\n  .an3WzG_tab { padding: 3px 11px; }\n  .V7pFBG_pageBar[data-natural] > .V7pFBG_pageHead { border-radius: 18px !important; }\n}\n\n/* ────────────────────────────────────────────────────────────────────────\n   8 · The same optical lens for plugin tabs and automation filters\n   ────────────────────────────────────────────────────────────────────────\n\n   Both rows reuse the conversation tab's glass body + light-only optical\n   cap.  DSH still owns every button and its state:\n   • Plugin manager already uses SegmentedTabs, whose own indicator spans the\n     active tab.  We dress that real sliding span and let its transform drive\n     the travel with a soft spring overshoot.\n   • Automation filters are plain aria-pressed buttons.  runtime.js measures\n     the active button into --lg-filter-x/y/w/h and the group's pseudo\n     elements paint the travelling lens behind the label. */\n\n.V7pFBG_pageTabList,\n.olCj9W_filterTabs {\n  --lg-travel-ease: cubic-bezier(.3, 1.32, .32, 1);\n  --lg-travel-width-ease: cubic-bezier(.25, 1.12, .35, 1);\n  --lg-lens-body:\n    radial-gradient(130% 165% at 14% 0%, rgba(255, 255, 255, .99) 0%, rgba(255, 255, 255, 0) 56%),\n    radial-gradient(100% 120% at 86% 112%, rgba(124, 136, 154, .28) 0%, rgba(124, 136, 154, 0) 58%),\n    linear-gradient(180deg, rgba(255, 255, 255, .97) 0%, rgba(245, 247, 250, .88) 46%, rgba(216, 222, 231, .84) 100%);\n  --lg-lens-cap:\n    radial-gradient(64% 24% at 50% 3%, rgba(255, 255, 255, .98) 0%, rgba(255, 255, 255, .24) 48%, rgba(255, 255, 255, 0) 74%),\n    radial-gradient(92% 38% at 50% 108%, rgba(255, 255, 255, .72) 0%, rgba(255, 255, 255, 0) 68%),\n    linear-gradient(90deg, rgba(255, 255, 255, .55) 0%, rgba(255, 255, 255, 0) 10%, rgba(255, 255, 255, 0) 90%, rgba(255, 255, 255, .48) 100%);\n  --lg-lens-shadow:\n    inset 0 1.5px 1px rgba(255, 255, 255, .99),\n    inset 0 -1.5px 1px rgba(255, 255, 255, .72),\n    inset 0 -9px 12px -8px rgba(60, 74, 96, .27),\n    inset 0 0 0 .5px rgba(255, 255, 255, .56),\n    0 4px 10px -2px rgba(20, 28, 42, .24),\n    0 1px 2px rgba(20, 28, 42, .13);\n  --lg-lens-cap-shadow:\n    inset 0 0 0 1px rgba(255, 255, 255, .40),\n    inset 0 0 8px rgba(255, 255, 255, .16);\n}\nbody[data-ds-dark-theme] .V7pFBG_pageTabList,\nbody[data-ds-dark-theme] .olCj9W_filterTabs {\n  --lg-lens-body:\n    radial-gradient(130% 165% at 14% 0%, rgba(255, 255, 255, .54) 0%, rgba(255, 255, 255, 0) 56%),\n    radial-gradient(100% 120% at 86% 112%, rgba(0, 0, 0, .28) 0%, rgba(0, 0, 0, 0) 58%),\n    linear-gradient(180deg, rgba(116, 120, 131, .94) 0%, rgba(86, 90, 100, .90) 46%, rgba(55, 58, 67, .88) 100%);\n  --lg-lens-cap:\n    radial-gradient(64% 24% at 50% 3%, rgba(255, 255, 255, .58) 0%, rgba(255, 255, 255, .14) 50%, rgba(255, 255, 255, 0) 74%),\n    radial-gradient(92% 38% at 50% 108%, rgba(255, 255, 255, .28) 0%, rgba(255, 255, 255, 0) 68%),\n    linear-gradient(90deg, rgba(255, 255, 255, .20) 0%, rgba(255, 255, 255, 0) 11%, rgba(255, 255, 255, 0) 89%, rgba(255, 255, 255, .22) 100%);\n  --lg-lens-shadow:\n    inset 0 1.5px 1px rgba(255, 255, 255, .40),\n    inset 0 -1.5px 1px rgba(255, 255, 255, .16),\n    inset 0 -9px 12px -8px rgba(0, 0, 0, .42),\n    inset 0 0 0 .5px rgba(255, 255, 255, .16),\n    0 4px 11px -2px rgba(0, 0, 0, .42),\n    0 1px 2px rgba(0, 0, 0, .24);\n  --lg-lens-cap-shadow:\n    inset 0 0 0 1px rgba(255, 255, 255, .22),\n    inset 0 0 8px rgba(255, 255, 255, .08);\n}\n\n/* Plugin manager · SegmentedTabs (size=sm).  Keep its inset and measured\n   grid untouched, and turn DSH's own indicator into the frosted lens. */\n.V7pFBG_pageTabList._095geW_tabs {\n  border-color: var(--lg-rim-soft) !important;\n  background: rgba(232, 234, 238, .34) !important;\n  box-shadow:\n    inset 0 1px 2px var(--lg-hairline),\n    0 1px 0 var(--lg-rim-soft) !important;\n  -webkit-backdrop-filter: blur(12px) saturate(115%);\n  backdrop-filter: blur(12px) saturate(115%);\n  isolation: isolate;\n}\nbody[data-ds-dark-theme] .V7pFBG_pageTabList._095geW_tabs {\n  border-color: rgba(255, 255, 255, .11) !important;\n  background: rgba(255, 255, 255, .055) !important;\n  box-shadow:\n    inset 0 1px 2px rgba(0, 0, 0, .20),\n    0 1px 0 rgba(255, 255, 255, .055) !important;\n}\n.V7pFBG_pageTabList ._095geW_tab {\n  position: relative;\n  z-index: 2;\n  border-radius: 999px !important;\n  height: 30px;\n  color: var(--lg-ink-2);\n  transform: scale(1);\n  transform-origin: center;\n  transition: color .18s ease, transform .36s cubic-bezier(.3, 1.22, .3, 1);\n  will-change: transform;\n}\n.V7pFBG_pageTabList ._095geW_tab[aria-selected='true'] {\n  color: var(--lg-ink);\n  transform: scale(1.05);\n}\n@media (hover: hover) {\n  .V7pFBG_pageTabList ._095geW_tab:hover:not(:disabled) { color: var(--lg-ink); }\n}\n.V7pFBG_pageTabList ._095geW_indicator {\n  z-index: 1;\n  box-sizing: border-box;\n  border: 0;\n  border-radius: 999px;\n  overflow: hidden;\n  background: var(--lg-lens-body);\n  box-shadow: var(--lg-lens-shadow);\n  transition: transform .46s var(--lg-travel-ease);\n  will-change: transform;\n}\n.V7pFBG_pageTabList ._095geW_indicator::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  pointer-events: none;\n  background: var(--lg-lens-cap);\n  box-shadow: var(--lg-lens-cap-shadow);\n}\n\n/* Automation · plain status filters become one frosted segmented track.\n   The lens is painted by ::before (glass body) + ::after (optical cap);\n   both sit below the real button labels (z-index 2). */\n.olCj9W_filterTabs {\n  position: relative;\n  box-sizing: border-box;\n  width: max-content;\n  max-width: 100%;\n  gap: 2px;\n  padding: 3px;\n  border: 1px solid var(--lg-rim-soft);\n  border-radius: 999px;\n  background: rgba(232, 234, 238, .34);\n  box-shadow:\n    inset 0 1px 2px var(--lg-hairline),\n    0 1px 0 var(--lg-rim-soft),\n    0 6px 18px -16px var(--lg-shadow-ink);\n  -webkit-backdrop-filter: blur(12px) saturate(115%);\n  backdrop-filter: blur(12px) saturate(115%);\n  isolation: isolate;\n}\nbody[data-ds-dark-theme] .olCj9W_filterTabs {\n  border-color: rgba(255, 255, 255, .11);\n  background: rgba(255, 255, 255, .055);\n  box-shadow:\n    inset 0 1px 2px rgba(0, 0, 0, .20),\n    0 1px 0 rgba(255, 255, 255, .055),\n    0 6px 18px -16px rgba(0, 0, 0, .50);\n}\n.olCj9W_filterTabs::before,\n.olCj9W_filterTabs::after {\n  content: '';\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: var(--lg-filter-w, 0px);\n  height: var(--lg-filter-h, 0px);\n  border-radius: 999px;\n  pointer-events: none;\n  opacity: 0;\n  transform: translate3d(var(--lg-filter-x, 0px), var(--lg-filter-y, 0px), 0);\n  transition:\n    transform .46s var(--lg-travel-ease),\n    width .46s var(--lg-travel-width-ease),\n    height .3s ease,\n    opacity .16s ease;\n  will-change: transform, width;\n}\n.olCj9W_filterTabs::before {\n  z-index: 0;\n  background: var(--lg-lens-body);\n  box-shadow: var(--lg-lens-shadow);\n}\n.olCj9W_filterTabs::after {\n  z-index: 1;\n  background: var(--lg-lens-cap);\n  box-shadow: var(--lg-lens-cap-shadow);\n}\n.olCj9W_filterTabs[data-liqua-filter='ready']::before,\n.olCj9W_filterTabs[data-liqua-filter='ready']::after { opacity: 1; }\n.olCj9W_filterTab {\n  position: relative;\n  z-index: 2;\n  height: 30px;\n  padding: 0 14px;\n  border-radius: 999px;\n  background: transparent !important;\n  color: var(--lg-ink-2);\n  font-weight: 400;\n  transform: scale(1);\n  transform-origin: center;\n  transition: color .18s ease, transform .36s cubic-bezier(.3, 1.22, .3, 1);\n  will-change: transform;\n}\n@media (hover: hover) {\n  .olCj9W_filterTabs .olCj9W_filterTab:hover {\n    background: transparent !important;\n    color: var(--lg-ink);\n  }\n}\n.olCj9W_filterTabs .olCj9W_filterTab.olCj9W_filterTabActive {\n  background: transparent !important;\n  color: var(--lg-ink);\n  font-weight: 500;\n  transform: scale(1.05);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .V7pFBG_pageTabList ._095geW_indicator,\n  .V7pFBG_pageTabList ._095geW_tab,\n  .olCj9W_filterTabs::before,\n  .olCj9W_filterTabs::after,\n  .olCj9W_filterTab {\n    transition: none !important;\n  }\n}\n";
		const STYLE_ATTR = 'data-liqua-glass';

		// The fourteen public ThemeRuntime tokens. All colour is achromatic: white,
		// mist, graphite and silver. No blue or violet tint is introduced by the theme.
		const TOKENS = {
		  '--dsw-alias-bg-base': { light: 'transparent', dark: 'transparent' },
		  '--dsw-alias-bg-layer-1': { light: 'rgba(255,255,255,0.68)', dark: 'rgba(44,46,52,0.66)' },
		  '--dsw-alias-bg-layer-2': { light: 'rgba(255,255,255,0.42)', dark: 'rgba(48,50,56,0.44)' },
		  '--dsw-alias-bg-overlay': { light: 'rgba(250,250,251,0.88)', dark: 'rgba(34,36,42,0.92)' },
		  '--dsw-alias-border-l1': { light: 'rgba(22,24,28,0.09)', dark: 'rgba(255,255,255,0.11)' },
		  '--dsw-alias-border-l2': { light: 'rgba(22,24,28,0.16)', dark: 'rgba(255,255,255,0.19)' },
		  '--dsw-alias-brand-primary': { light: '#1b1d21', dark: '#f1f2f4' },
		  '--dsw-alias-label-primary': { light: '#17191d', dark: '#f2f3f5' },
		  '--dsw-alias-label-secondary': { light: '#50545c', dark: '#c3c8d0' },
		  '--dsw-alias-state-error-primary': { light: '#b8384f', dark: '#ff98a8' },
		  '--dsw-alias-state-idle-primary': { light: '#747982', dark: '#979ca5' },
		  '--dsw-alias-state-success-primary': { light: '#24745f', dark: '#70cbb4' },
		  '--dsw-alias-state-warn-primary': { light: '#8a5d12', dark: '#e1bd7b' },
		  '--dsw-specific-sidebar-fill': { light: 'rgba(246,247,249,0.46)', dark: 'rgba(24,25,29,0.58)' },
		};

		// The visible conversation views share one glass lens. Keep its geometry in
		// step with the real active tab (DSH owns the buttons, labels and overflow
		// menu); the stylesheet only animates this pseudo-element between them.
		const TABLIST_SELECTOR = '[data-conversation-tabs]';

		function installTabLens() {
		  const tracked = new Set();
		  let frame = 0;
		  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;

		  function sync() {
		    for (const root of [...tracked]) {
		      if (!root.isConnected) {
		        resize?.unobserve(root);
		        tracked.delete(root);
		      }
		    }
		    for (const root of document.querySelectorAll(TABLIST_SELECTOR)) {
		      if (!tracked.has(root)) {
		        tracked.add(root);
		        resize?.observe(root);
		      }
		      const active = root.querySelector('[role="tab"][aria-selected="true"]');
		      // offset* ignores the small spring scale on the active label, so the
		      // measured glass lens and its curved-light cap share stable geometry.
		      if (!active || root.offsetWidth < 1 || active.offsetWidth < 1) {
		        root.removeAttribute('data-liqua-tab');
		        continue;
		      }
		      root.style.setProperty('--lg-tab-x', active.offsetLeft + 'px');
		      root.style.setProperty('--lg-tab-y', active.offsetTop + 'px');
		      root.style.setProperty('--lg-tab-w', active.offsetWidth + 'px');
		      root.style.setProperty('--lg-tab-h', active.offsetHeight + 'px');
		      root.setAttribute('data-liqua-tab', 'ready');
		    }
		  }

		  function schedule() {
		    if (frame) return;
		    frame = requestAnimationFrame(() => {
		      frame = 0;
		      sync();
		    });
		  }

		  const attributes = new MutationObserver((records) => {
		    for (const record of records) {
		      if (record.target instanceof Element && record.target.closest(TABLIST_SELECTOR)) {
		        schedule();
		        break;
		      }
		    }
		  });
		  attributes.observe(document.documentElement, {
		    subtree: true,
		    attributes: true,
		    attributeFilter: ['aria-selected', 'class', 'hidden'],
		  });

		  // A tablist mounts when a conversation starts, or as users reorder/pin
		  // views. Only react to added/removed nodes that actually contain a tablist.
		  const children = new MutationObserver((records) => {
		    for (const record of records) {
		      for (const node of [...record.addedNodes, ...record.removedNodes]) {
		        if (node instanceof Element && (node.matches(TABLIST_SELECTOR) || node.querySelector(TABLIST_SELECTOR))) {
		          schedule();
		          return;
		        }
		      }
		    }
		  });
		  children.observe(document.body, { subtree: true, childList: true });

		  const onClick = (event) => {
		    if (event.target instanceof Element && event.target.closest(TABLIST_SELECTOR)) schedule();
		  };
		  document.addEventListener('click', onClick, true);
		  window.addEventListener('resize', schedule);
		  sync();

		  return () => {
		    if (frame) cancelAnimationFrame(frame);
		    attributes.disconnect();
		    children.disconnect();
		    resize?.disconnect();
		    document.removeEventListener('click', onClick, true);
		    window.removeEventListener('resize', schedule);
		    for (const root of tracked) {
		      root.removeAttribute('data-liqua-tab');
		      for (const name of ['--lg-tab-x', '--lg-tab-y', '--lg-tab-w', '--lg-tab-h']) root.style.removeProperty(name);
		    }
		    tracked.clear();
		  };
		}

		// The automation page owns plain filter buttons rather than DSH's shared
		// SegmentedTabs.  Give those real buttons the same travelling glass lens as
		// conversation tabs: the buttons stay DSH's, only their measured box changes.
		// The plugin-manager tabs use SegmentedTabs' own indicator (styled in CSS), so
		// they need no runtime patch here.
		const FILTER_TABS_SELECTOR = '[class*="olCj9W_filterTabs"]';

		function installFilterLens() {
		  const tracked = new Set();
		  let frame = 0;
		  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;

		  function sync() {
		    for (const root of [...tracked]) {
		      if (!root.isConnected) {
		        resize?.unobserve(root);
		        tracked.delete(root);
		      }
		    }
		    for (const root of document.querySelectorAll(FILTER_TABS_SELECTOR)) {
		      if (!tracked.has(root)) {
		        tracked.add(root);
		        resize?.observe(root);
		      }
		      const active = root.querySelector('button[aria-pressed="true"], [aria-pressed="true"]');
		      if (!active || root.offsetWidth < 1 || active.offsetWidth < 1) {
		        root.removeAttribute('data-liqua-filter');
		        continue;
		      }
		      root.style.setProperty('--lg-filter-x', active.offsetLeft + 'px');
		      root.style.setProperty('--lg-filter-y', active.offsetTop + 'px');
		      root.style.setProperty('--lg-filter-w', active.offsetWidth + 'px');
		      root.style.setProperty('--lg-filter-h', active.offsetHeight + 'px');
		      root.setAttribute('data-liqua-filter', 'ready');
		    }
		  }

		  function schedule() {
		    if (frame) return;
		    frame = requestAnimationFrame(() => {
		      frame = 0;
		      sync();
		    });
		  }

		  // Changing the status filter only touches aria-pressed (and the active
		  // class); the tab row can mount later after the catalog finishes loading.
		  const attributes = new MutationObserver((records) => {
		    for (const record of records) {
		      if (record.target instanceof Element && record.target.closest(FILTER_TABS_SELECTOR)) {
		        schedule();
		        break;
		      }
		    }
		  });
		  attributes.observe(document.documentElement, {
		    subtree: true,
		    attributes: true,
		    attributeFilter: ['aria-pressed', 'class', 'hidden'],
		  });

		  const children = new MutationObserver((records) => {
		    for (const record of records) {
		      for (const node of [...record.addedNodes, ...record.removedNodes]) {
		        if (node instanceof Element && (node.matches(FILTER_TABS_SELECTOR) || node.querySelector(FILTER_TABS_SELECTOR))) {
		          schedule();
		          return;
		        }
		      }
		    }
		  });
		  children.observe(document.body, { subtree: true, childList: true });

		  const onClick = (event) => {
		    if (event.target instanceof Element && event.target.closest(FILTER_TABS_SELECTOR)) schedule();
		  };
		  document.addEventListener('click', onClick, true);
		  window.addEventListener('resize', schedule);
		  sync();

		  return () => {
		    if (frame) cancelAnimationFrame(frame);
		    attributes.disconnect();
		    children.disconnect();
		    resize?.disconnect();
		    document.removeEventListener('click', onClick, true);
		    window.removeEventListener('resize', schedule);
		    for (const root of tracked) {
		      root.removeAttribute('data-liqua-filter');
		      for (const name of ['--lg-filter-x', '--lg-filter-y', '--lg-filter-w', '--lg-filter-h']) {
		        root.style.removeProperty(name);
		      }
		    }
		    tracked.clear();
		  };
		}

		// Workspace groups use DSH's AnimatedRows (row diffing + WAAPI).  We keep the
		// native diffing, but make the motion feel like a liquid sheet: exiting rows
		// condense upward, entering rows settle downward, shifted rows stretch subtly
		// on the way, and a temporary frosted lens sweeps the changing group.  The
		// adapter is scoped to the sidebar list and fully reverted on dispose.
		function installWorkspaceLiquid() {
		  const LIST_SELECTOR = '[data-sidebar-list-area]';
		  const ROW_SELECTOR = '[data-row-key^="workspace:"]';
		  const LENS_CLASS = 'lg-workspace-lens';
		  const originalAnimate = Element.prototype.animate;
		  let activeLens = null;
		  let frame = 0;

		  // Only DSH's own list animations are touched. The declared durations (100ms
		  // for row add/remove, 200ms for a FLIP move) identify AnimatedRows calls.
		  const patchedAnimate = function (keyframes, options) {
		    const el = this;
		    try {
		      if (
		        el instanceof Element
		        && !el.classList.contains(LENS_CLASS)
		        && el.closest(LIST_SELECTOR)
		        && Array.isArray(keyframes)
		        && keyframes.length === 2
		      ) {
		        const opts = typeof options === 'number' ? { duration: options } : { ...(options || {}) };
		        const first = keyframes[0] || {};
		        const last = keyframes[1] || {};
		        const ease = 'cubic-bezier(.2,.82,.22,1)';

		        if (opts.duration === 200 && typeof first.transform === 'string' && /^translate\(/.test(first.transform)) {
		          const m = first.transform.match(/^translate\(([-\d.eE]+)px,\s*([-\d.eE]+)px\)$/);
		          const dx = m ? Number(m[1]) : 0;
		          const dy = m ? Number(m[2]) : 0;
		          if (m && Number.isFinite(dx) && Number.isFinite(dy) && Math.abs(dy) > 0.25) {
		            const compress = dy < 0 ? 0.965 : 1.035;
		            const settle = dy < 0 ? 1.012 : 1.018;
		            const moved = [
		              { transform: `translate(${dx}px, ${dy}px) scaleY(${compress})`, opacity: first.opacity ?? 1 },
		              { offset: 0.55, transform: `translate(${dx * 0.13}px, ${dy * 0.12}px) scaleY(${settle})`, opacity: 1 },
		              { transform: 'translate(0px, 0px) scaleY(1)', opacity: last.opacity ?? 1 },
		            ];
		            return originalAnimate.call(el, moved, {
		              ...opts,
		              duration: Math.min(520, 400 + Math.abs(dy) * 1.2),
		              easing: ease,
		            });
		          }
		        }

		        if (opts.duration === 100 && first.opacity === 0 && last.opacity === 1 && el instanceof HTMLElement) {
		          // Entering rows pour down from the group header and stretch back out.
		          return originalAnimate.call(el, [
		            { opacity: 0, transform: 'translateY(-16px) scaleY(.9)' },
		            { opacity: 1, transform: 'translateY(0px) scaleY(1)' },
		          ], { ...opts, duration: 390, easing: ease });
		        }

		        if (
		          opts.duration === 100
		          && first.opacity !== undefined
		          && last.opacity === 0
		          && !(el instanceof HTMLElement && el.dataset.rowKey)
		        ) {
		          // AnimatedRows exit clones have no data-row-key. They condense up
		          // and away beneath the lens rather than only fading in place.
		          return originalAnimate.call(el, [
		            { opacity: first.opacity ?? 1, transform: 'translateY(0px) scaleY(1)' },
		            { opacity: 0, transform: 'translateY(-20px) scaleY(.78)' },
		          ], { ...opts, duration: 300, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' });
		        }
		      }
		    } catch {
		      // Unfamiliar animation shapes pass straight through to DSH.
		    }
		    return originalAnimate.call(this, keyframes, options);
		  };

		  let ownsAnimate = false;
		  if (!originalAnimate.__liquaGlassWorkspace) {
		    patchedAnimate.__liquaGlassWorkspace = true;
		    Element.prototype.animate = patchedAnimate;
		    ownsAnimate = true;
		  }

		  function clearLens() {
		    if (!activeLens) return;
		    activeLens.animation.cancel();
		    activeLens.element.remove();
		    activeLens = null;
		  }

		  function sweepLens(area, top, bottom, opening) {
		    if (bottom - top < 8) return;
		    clearLens();
		    const lens = document.createElement('div');
		    lens.className = LENS_CLASS;
		    lens.dataset.liquaWorkspaceLens = opening ? 'open' : 'close';
		    lens.setAttribute('aria-hidden', 'true');
		    lens.style.top = top.toFixed(2) + 'px';
		    lens.style.height = (bottom - top).toFixed(2) + 'px';
		    area.appendChild(lens);

		    const frames = opening
		      ? [
		          { transform: 'scaleY(.05) scaleX(.982)', opacity: .1 },
		          { offset: .5, transform: 'scaleY(1.03) scaleX(1.012)', opacity: 1 },
		          { offset: .8, transform: 'scaleY(.994) scaleX(1)', opacity: .88 },
		          { transform: 'scaleY(1) scaleX(1)', opacity: 0 },
		        ]
		      : [
		          { transform: 'scaleY(1) scaleX(1)', opacity: 1 },
		          { offset: .35, transform: 'scaleY(.78) scaleX(1.012)', opacity: .94 },
		          { offset: .72, transform: 'scaleY(.3) scaleX(.982)', opacity: .65 },
		          { transform: 'scaleY(.02) scaleX(.96)', opacity: 0 },
		        ];
		    const animation = originalAnimate.call(lens, frames, {
		      duration: opening ? 570 : 470,
		      easing: 'cubic-bezier(.2,.82,.22,1)',
		      fill: 'both',
		    });
		    const entry = { element: lens, animation };
		    activeLens = entry;
		    const done = () => {
		      if (activeLens === entry) activeLens = null;
		      lens.remove();
		    };
		    animation.onfinish = done;
		    animation.oncancel = done;
		  }

		  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
		  let collapsing = null;
		  let replaying = false;

		  function finishCollapse(state) {
		    if (!state || collapsing !== state) return;
		    collapsing = null;
		    if (state.timer) clearTimeout(state.timer);
		    // Let DSH's own onClick run only after the real rows have flowed up.
		    // Replaying a click keeps the native state as the single source of truth;
		    // the listener skips this synthetic event and never touches another row.
		    replaying = true;
		    try {
		      const propKey = Object.keys(state.row).find(key => key.startsWith('__reactProps$'));
		      const reactProps = propKey === undefined ? undefined : state.row[propKey];
		      if (reactProps !== null && typeof reactProps === 'object' && typeof reactProps.onClick === 'function') {
		        reactProps.onClick({
		          currentTarget: state.row,
		          target: state.row,
		          preventDefault() {},
		          stopPropagation() {},
		        });
		      } else {
		        state.row.click();
		      }
		    } catch {
		      // If React internals changed, leave the workspace state to DSH itself.
		    } finally { replaying = false; }
		    state.cleanup();
		  }

		  function collapseWorkspace(event, row, section, area) {
		    const groupSelector = '[class*="_groupSection"]';
		    const items = Array.from(section.querySelectorAll('[data-row-key]')).filter((item) => {
		      const key = item.getAttribute('data-row-key') || '';
		      return item !== row
		        && !key.startsWith('workspace:')
		        && item.closest(groupSelector) === section;
		    });
		    if (items.length === 0) return false;

		    event.preventDefault();
		    event.stopImmediatePropagation();

		    const areaRect = area.getBoundingClientRect();
		    const sectionRect = section.getBoundingClientRect();
		    const rowRect = row.getBoundingClientRect();
		    const old = {
		      height: section.style.height,
		      overflow: section.style.overflow,
		      transition: section.style.transition,
		    };
		    section.style.overflow = 'hidden';
		    section.style.height = sectionRect.height.toFixed(2) + 'px';
		    // Force a style flush so the following height assignment transitions from
		    // the measured real height instead of being collapsed immediately.
		    void section.offsetHeight;
		    const duration = 420;
		    section.style.transition = `height ${duration}ms cubic-bezier(.3,.78,.25,1)`;
		    section.style.height = Math.ceil(rowRect.height + 2) + 'px';

		    const animations = [];
		    for (let i = 0; i < items.length; i += 1) {
		      const item = items[i];
		      const rect = item.getBoundingClientRect();
		      const travel = Math.max(10, Math.round(rect.top - rowRect.bottom + 6));
		      animations.push(originalAnimate.call(item, [
		        { transform: 'translateY(0px) scaleY(1)', opacity: 1 },
		        { transform: `translateY(-${travel}px) scaleY(.76)`, opacity: 0 },
		      ], {
		        duration: Math.min(460, 320 + i * 12),
		        easing: 'cubic-bezier(.45,.02,.24,1)',
		        fill: 'forwards',
		      }));
		    }
		    sweepLens(
		      area,
		      rowRect.bottom - areaRect.top + area.scrollTop - 1,
		      sectionRect.bottom - areaRect.top + area.scrollTop - 2,
		      false,
		    );
		    const state = {
		      row,
		      timer: 0,
		      cleanup() {
		        for (const animation of animations) {
		          try { animation.cancel(); } catch { /* detached already */ }
		        }
		        section.style.height = old.height;
		        section.style.overflow = old.overflow;
		        section.style.transition = old.transition;
		      },
		    };
		    collapsing = state;
		    state.timer = setTimeout(() => finishCollapse(state), duration + 36);
		    return true;
		  }

		  const onClickCapture = (event) => {
		    if (replaying) return;
		    // DSH's global menus may mark the bubbling click as handled, so do not
		    // reject an already-defaultPrevented event: this is a passive visual
		    // companion, never a replacement for the workspace toggle itself.
		    if (event.button !== 0 || reducedMotion.matches) return;
		    const target = event.target instanceof Element ? event.target : null;
		    const row = target?.closest(ROW_SELECTOR);
		    if (!row || !row.closest(LIST_SELECTOR)) return;
		    if (collapsing) {
		      event.preventDefault();
		      event.stopImmediatePropagation();
		      return;
		    }
		    if (target.closest('button, a, input, textarea, select, [role="button"], [role="menuitem"]')) return;
		    if (target.closest('[class*="_rowActions"]')) return;

		    const area = row.closest(LIST_SELECTOR);
		    const beforeOpen = row.getAttribute('aria-expanded') === 'true';
		    const areaRect = area.getBoundingClientRect();
		    const rowRect = row.getBoundingClientRect();
		    // The rendered row is wrapped by a hover-card element, so its immediate
		    // parent contains only the header. Climb to the real group section, which
		    // also owns the session rows and therefore gives us the full travel height.
		    const section = row.closest('[class*="_groupSection"]') || row.parentElement;
		    if (!section) return;
		    const sectionRect = section.getBoundingClientRect();
		    const oldRowBottom = rowRect.bottom - areaRect.top + area.scrollTop;
		    const oldBottom = sectionRect.bottom - areaRect.top + area.scrollTop;

		    // Collapsing is the one case DSH's owner row can handle with real DOM
		    // geometry: hold the native toggle for 420ms while the actual section and
		    // its rows flow upward, then replay the click. The native AnimatedRows
		    // exit overlay is paint-contained by the shrinking section, so letting the
		    // click through first would clip its clones before they could travel.
		    if (beforeOpen && collapseWorkspace(event, row, section, area)) return;

		    // React commits the expanded state after the click event. Measure the new
		    // DOM in the next frame (before paint) and sweep only the rows area, never
		    // the workspace title.
		    if (frame) cancelAnimationFrame(frame);
		    frame = requestAnimationFrame(() => {
		      frame = 0;
		      if (!row.isConnected) return;
		      const afterOpen = row.getAttribute('aria-expanded') === 'true';
		      if (afterOpen === beforeOpen) return;
		      const liveArea = row.closest(LIST_SELECTOR);
		      if (!liveArea) return;
		      if (afterOpen) {
		        const ar = liveArea.getBoundingClientRect();
		        const rr = row.getBoundingClientRect();
		        const sr = section.getBoundingClientRect();
		        sweepLens(liveArea, rr.bottom - ar.top + liveArea.scrollTop + 1, sr.bottom - ar.top + liveArea.scrollTop - 2, true);
		      } else {
		        sweepLens(liveArea, oldRowBottom - 1, oldBottom - 2, false);
		      }
		    });
		  };

		  document.addEventListener('click', onClickCapture, true);
		  return () => {
		    document.removeEventListener('click', onClickCapture, true);
		    if (frame) cancelAnimationFrame(frame);
		    if (collapsing) {
		      if (collapsing.timer) clearTimeout(collapsing.timer);
		      collapsing.cleanup();
		      collapsing = null;
		    }
		    clearLens();
		    if (ownsAnimate && Element.prototype.animate === patchedAnimate) Element.prototype.animate = originalAnimate;
		  };
		}

		function apply(ctx) {
		  // Removal is the inverse of install: the style element and the public theme
		  // token override both live inside ctx.effect, so disabling the plugin leaves
		  // DSH exactly as it was.
		  ctx.effect(() => {
		    const style = document.createElement('style');
		    style.setAttribute(STYLE_ATTR, 'core');
		    style.textContent = CSS;
		    document.head.appendChild(style);
		    return () => style.remove();
		  }, 'liqua-glass: stylesheet');

		  ctx.effect(() => ctx.theme.overrideTokens(name, TOKENS), 'liqua-glass: tokens');
		  ctx.effect(() => installTabLens(), 'liqua-glass: sliding tab lens');
		  ctx.effect(() => installFilterLens(), 'liqua-glass: automation filter lens');
		  ctx.effect(() => installWorkspaceLiquid(), 'liqua-glass: workspace liquid slide');
		}

		exports.name = name;
		exports.inject = inject;
		exports.apply = apply;

		return module.exports;
	}
});
