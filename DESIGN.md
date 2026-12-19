# 澄光 · Liqua Glass — 设计说明（v1.1）

> 目标：把 iOS 26 Liquid Glass 的光学启发转译成一套 **无色、清透、可读、克制** 的 DSH 界面主题。没有蓝紫环境光；所有“玻璃感”来自折射边界、内缘高光、低对比阴影、叠层和透明度。

## 1. 设计原则

1. **Colorless by default.** 只使用白 `#FFFFFF`、墨 `#17191D`、雾灰 `#50545C` 与中性石墨阴影。相同明度下用透明度而非色相区分层级。
2. **玻璃有光源。** 主高光位于左上，沿上缘形成 1px 白色内缘；下缘是更低对比的中性暗边 + 灰黑内阴影，模拟光穿过玻璃的折射边。
3. **一界面一层景深。** 房间（窗口）→ 毛玻璃侧栏 → 半透明浮窗 → 内容表面；模糊半径随层级递增（页面卡片 18–28px、Composer 34px、侧栏 38px）。只在关键表面积使用 `backdrop-filter`，不给每条消息叠模糊。
4. **安静地与桌面共存。** 桌面只隐约透出；应用内的文字和玻璃表面始终是最清晰的一层。
5. **可读性优先。** 浅色正文 `#17191D`，深色正文 `#F2F3F5`；弱化色仅用于时间戳等非关键信息。所有 focus-visible 轮廓为中性墨/银灰。

## 2. 关键变化（相对 v1.0）

| 问题 | v1.0 | v1.1 修正 |
| --- | --- | --- |
| 色调 | 冰蓝/淡紫背景光与气泡 | 删去所有蓝紫色，仅中性白/灰/银/石墨 |
| 插件筛选栏 | 让 `--dsw-alias-bg-base` 透明后，原 pageBar 的 `::before` 也透明，滚动时下方卡片穿过 tab 区域 | 隐藏原 pageBar 背景层，给 `.V7pFBG_pageHead` 统一铺 `--lg-filter-bg` 毛玻璃，圆角固定、四角一致；compact 态同样处理 |
| 整个界面背景 | 仅应用内 CSS 房间，不透桌面 | 增加 host 辅助：Windows 下自动设置 DSH 主窗口 `WS_EX_LAYERED` alpha = 240/255，桌面隐约透出 |
| 图标 | 蓝紫渐变玻璃 | 中性银玻璃图标 |

> 插件页筛选栏原结构：`.V7pFBG_pageBar[data-natural]::before` 默认在 pageBar 后方铺 `var(--dsw-alias-bg-base)`。本主题将 bg-base 设为 transparent 后这层也透明了，因此设 `display:none !important`。标题、操作与标签由 DSH 用绝对坐标定位，v1.1.5 不再直接给 `.V7pFBG_pageHead` 上色，而是在其 `::before` 上绘制完整圆角玻璃片（`top:0; left/right:-20px; bottom:-18px; border-radius:24px; background:var(--lg-filter-bg); backdrop-filter:blur(34px)` + 双层内高光/投影），把底板向内容外扩形成留白；`[data-compact]` 时底部外扩收至 7px，滚动吸顶时上下间距均衡。`pageHead` 本身保持透明且 `overflow:visible`，不改变原生点击区域与几何测量。

## 3. 中性色板（浅色 / 深色）

| Token | 浅色 · 澄光 | 深色 · 夜航 |
| --- | --- | --- |
| `--lg-ink` | `#17191D` | `#F2F3F5` |
| `--lg-ink-2` | `#50545C` | `#C3C8D0` |
| `--lg-ink-3` | `#767A82` | `#989DA6` |
| `--lg-ink-4` | `#979BA2` | `#747982` |
| `--lg-rim` / `--lg-rim-soft` | `rgba(255,255,255,.92)` / `.56` | `rgba(255,255,255,.34)` / `.14` |
| `--lg-hairline` / strong | `rgba(22,24,28,.12)` / `.20` | `rgba(255,255,255,.12)` / `.20` |
| `--lg-rail-bg` | `linear-gradient(180deg, rgba(249,249,250,.90), rgba(238,240,243,.82))` | `linear-gradient(180deg, rgba(40,42,48,.90), rgba(18,20,25,.84))` |
| `--lg-header-bg` | `linear-gradient(135deg, rgba(255,255,255,.88), rgba(242,243,246,.70))` | `linear-gradient(135deg, rgba(54,57,64,.86), rgba(27,29,35,.68))` |
| `--lg-filter-bg` | `linear-gradient(135deg, rgba(250,250,251,.91), rgba(238,240,243,.83))` | `linear-gradient(135deg, rgba(43,45,52,.93), rgba(23,25,31,.86))` |
| `--lg-glass-bg` | `rgba(255,255,255,.84→.64→.54)` 银白渐变 | `rgba(57,60,67,.76→.66→.62)` 石墨渐变 |
| `--lg-row-active` | `linear-gradient(135deg, rgba(255,255,255,.88), rgba(235,237,241,.66))` | `linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.07))` |
| `--lg-bubble-bg` | 银灰→雾白渐变 | 石墨→深灰渐变 |
| `--lg-code-bg` | `rgba(244,245,247,.74)` | `rgba(12,13,17,.58)` |
| `--lg-shadow-ink` / ambient | `rgba(20,22,28,.28)` / `.16` | `rgba(0,0,0,.56)` / `.36` |

`src/runtime.js` 中 14 个公开 token 全部使用以上中性值（`--dsw-alias-bg-base: transparent`）。其余内部 token 在 `src/liqua.css` 中带 `!important`，以免被 ThemeRuntime 的内联覆盖压过；修改时请保持一致。

**不允许出现：** 蓝色/紫色渐变的按钮、气泡、图标、光晕、选中态或 focus ring。`rgba(255,255,255,α)`、`rgba(0,0,0,α)` 与中性灰是唯一允许的“颜色”。（DSH 自带的品牌 logo 和用户内容不在此限。）

## 4. 关键材质配方

### 4.1 窗口与框架
- `html, body { background: transparent !important; }`；`.mP3x-q_frame` 不铺不透明背景，仅叠加极淡的 neutral radial gradients（白/中性灰）+ 细颗粒 SVG（仅 `opacity:.22`, `mix-blend-mode:soft-light`）。
- 标题区高光条透明，无独立底色；Windows 标题按钮是系统绘制。

### 4.2 侧栏与导航
- 根 `.wtg9ga_root` 铺 `--lg-rail-bg`，右边 1px 内白线 + 外发丝线，`backdrop-filter: blur(38px) saturate(120%) brightness(1.02)`；底部用 `--lg-sidebar-fade` 做渐隐。
- 新会话：16px 圆角胶囊，`--lg-new-bg` 94%→68% 白，上缘高光 + 底部内阴影 + 两级阴影；hover 提亮、active 下移 1px。
- 导航/项目/会话/底部账号：hover 用 `--lg-row-hover`，选中用 `--lg-row-active` + 内白边；所有圆角 9–20px。

### 4.3 对话顶栏与胶囊标签
- `.an3WzG_header` 是浮空玻璃卡片：`margin: 10px 16px 7px 14px; min-height: 72px; border-radius: 24px; background: var(--lg-header-bg); backdrop-filter: blur(28px)` + 两层阴影。
- Hero 阶段的 `.headerBlank` 退化为透明条，只留右上角 32px 玻璃按钮，避免空胶囊。
- `.an3WzG_viewTabs` 为 999px 胶囊，基于 `rgba(232,234,238,.34)` + 内阴影；原版蓝色下划线已隐藏。
- **单一滑动镜片 + 光学透镜盖**：`.an3WzG_viewTabs::before` 是唯一的 active 表面，宽高/位置由 `runtime.js:installTabLens()` 根据当前 `[role=tab][aria-selected=true]` 实测后写入 `--lg-tab-x/y/w/h`。`transform .46s cubic-bezier(.3,1.32,.32,1)` 与 `width .46s cubic-bezier(.25,1.12,.35,1)` 使用不同曲线，滑动时轻微拉伸再回弹；亮色为白→银灰高光焦散，深色为石墨玻璃。无 JS 或无激活标签时保留原有静态凸片/隐藏镜片作为回退，`prefers-reduced-motion` 下关闭过渡。
- **透镜感来自真实可读的光**：`::after` 位于 `::before` 之上、文字之下（`z-index:1`；标签 `z-index:2`），用弧形顶部高光、底部焦散弧、两侧亮边和内白环模拟厚透镜边缘；激活标签以 `scale(1.075)` 弹性放大，产生“字被镜片放大”的视觉。几何测量改用 `offsetLeft/offsetTop/offsetWidth/offsetHeight`，不受标签缩放影响。尝试过 `backdrop-filter: url(#lens)` + `feDisplacementMap` 的真实折射，但其会重影相邻标签文字，影响可读性，因此不用于发布版本。

### 4.4 Composer（主透镜）
```
border-radius: 28px; border: 1px solid var(--lg-rim);
background: var(--lg-glass-bg);
backdrop-filter: blur(34px) saturate(128%) brightness(1.03);
box-shadow:
  inset 0 1px 0 rgba(255,255,255,.98),
  inset 0 0 0 .5px rgba(255,255,255,.35),
  inset 0 -1px 0 rgba(0,0,0,.08),
  inset 0 -20px 32px -26px rgba(0,0,0,.26),
  0 30px 56px -26px var(--lg-shadow-ink),
  0 12px 24px -14px var(--lg-shadow-ambient);
```
`::before` 叠加左上径向白光 + 118° 镜面光带（`opacity:.86`）；`:focus-within` 提高白边亮度与外环。发送键：浅色为 `#666B74→#30343B→#1B1E23` 黑玻璃球，深色反转为银白球，无蓝色填充。输入区 `caret-color` 使用墨色。

### 4.5 气泡与内容
- 用户气泡：`border-radius: 22px 22px 8px 22px; border:1px solid var(--lg-bubble-border); background: var(--lg-bubble-bg); backdrop-filter: blur(20px)`；内部一像素白高光 + 底部微暗边。
- 代码块：`--lg-code-bg` + 细描边 + 圆角 14px；表格表头用半透明白；blockquote 左缘 3px 银灰线；链接用墨色下划线；focus ring 中性灰。

### 4.6 浮层、弹窗、控件
- 所有 dialog / popover / menu / listbox：`--lg-popover`、`blur(32px) saturate(120%)`、`inset 0 1px 0 rim`、soft 阴影、圆角 18–22px。菜单/选项 hover 用中性暖白（浅）或 9% 白（深）。
- 插件管理行：`.V7pFBG_cardHead` 透明→`--lg-row-glass` 渐变，1px `--lg-rim-soft` 边、16px 圆角、hover/focus 提亮；开关由 token 控制，无需额外着色。
- 设置弹窗：`.AnXs9G_panel` 大号磨砂片；导航 active 用 `--lg-row-active`，外观选择卡选中用 `--dsw-alias-appearance-selected-fill`（银灰渐变）。

## 5. 桌面半透明（Windows）

- **职责划分**：DSH 的 Web 页面无法直接调用 Electron `BrowserWindow`；DSH 的 host 插件运行在 `dsh-desktop-host` 子进程中，`process.ppid` 即持有窗口的 Electron 主进程。`src/host.js` 把该 PID 与 `-Alpha 240` 传给 `scripts/windows-glass.ps1`。
- **动作**：脚本用 `EnumWindows` 找到该 PID 最大可见顶层窗口（`GetWindow(hwnd, GW_OWNER)==0`），给 `GWL_EXSTYLE` 加 `WS_EX_LAYERED (0x80000)`，调用 `SetLayeredWindowAttributes(hwnd, 0, 240, LWA_ALPHA)`。不调用已废弃的 accent/acrylic 技巧（本机 Win11 试验中会发灰或无效）。
- **清理**：插件 `ctx.effect` 销毁时以 `-Restore` 传 `255`，助手清掉 `WS_EX_LAYERED` 位并恢复原 alpha。实测禁用插件后 exstyle 从 `0x280100` 回到 `0x200100`，主题样式与 14 个 token 一并移除。
- **安全**：不注入 DLL、不截屏、不访问网络、不记录窗口内容、不写临时文件；仅操作当前主窗口的扩展样式。禁用时若检测到 `WS_EX_LAYERED` 则先恢复 255 alpha 并清除该样式位。非 Windows 直接跳过。
- **观感**：窗口整体 α=.941，叠加各层 CSS 半透明后，桌面在侧栏/空背景处只保留约 6–10% 的对比度——隐约可见但不抢文字。原生层不做背后模糊；模糊感由应用内 `backdrop-filter` 和银白表面提供（Win32 AccentState=4 在本环境无效且会有拖动延迟）。

## 6. 动效与可访问性

- 仅对 hover / focus / active 做 0.15–0.28s 过渡；关闭循环动画和背景漂移，降低 8 小时长用的视觉疲劳。
- `@media (prefers-reduced-motion: reduce)`：所有 transition 设为 `.01ms !important`，发送按钮动画停止。
- `:focus-visible`：2px 中性墨色/浅灰 outline + 2px offset；不依赖颜色单独传达状态。
- 状态/危险色保留功能色（错误、成功、警告、空闲）并做深浅双态；这些是 DSH 语义状态，不是装饰光。

## 7. 版本耦合与维护（DSH 0.3.x）

| 区块 | 选择器前缀 | 用途 |
| --- | --- | --- |
| 布局 | `.mP3x-q_frame` / `_sidebarCol` / `_centerCol` / `_sidebarResize` | 透明房间、标题区、侧栏列 |
| 侧栏 | `.wtg9ga_*`、`.GAkraW_*`、`.wnFoaW_*` | 新会话、导航、工作区、选中会话 |
| 对话 | `.an3WzG_*`、`.GRgSLq_*` | 顶栏、tab、Composer、滚动渐隐 |
| 浮层 | `.AnXs9G_*`、`.Iwzhua_*` | 设置弹窗、账号菜单、外观卡 |
| 插件页 | `.V7pFBG_*`、`.a1E3zG_*`、`.O0EOaW_*` | 毛玻璃筛选栏、插件行、tabs、按钮 |
| 消息 | `[data-message-bubble]`、`data-slot=...` | 用户气泡、代码块、表格 |

升级 DSH 后先在插件页检查筛选栏（class `.V7pFBG_pageHead` 是否改名）；如变化，只需同步 selector 前缀，颜色/阴影 token 无需动。`scripts/check.mjs` 会校验 manifest、图标路径、bundle ID、主题注入声明、CSS 占位符与最终包里不含调试探针。

## 8. 文件结构

```
src/runtime.js        Web 端入口：注入 <style data-liqua-glass="core">，overrideTokens 14 项，ctx.effect 清理
src/liqua.css         全量主题（约 930 行）：tokens → 框架 → 侧栏 → 对话 → Composer → 浮层 → 插件页 → 响应式
src/host.js           Host 入口：Windows 下 spawn powershell helper；非 Windows no-op
scripts/windows-glass.ps1   Win32 window alpha + restore
scripts/build.mjs     零依赖打包（CSS 嵌入 client.js；复制 host 与 helper；生成 lib/liqua.css）
scripts/check.mjs     bundle/manifest/icon/清洁检查
lib/                  最终客户端与 host 产物（打包在插件里）
assets/icon.svg       中性银玻璃图标（512）
docs/previews/        实机截图
```

## 9. 许可

MIT。无第三方运行时依赖；CSS 内的 noise data URI 为自包含 SVG。
