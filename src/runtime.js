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
}

exports.name = name;
exports.inject = inject;
exports.apply = apply;
