const name = 'liqua-glass';
const inject = ['theme'];
const CSS = __LIQUA_CSS__;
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
