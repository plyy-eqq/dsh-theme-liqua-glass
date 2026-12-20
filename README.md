<div align="center">
  <img src="docs/previews/icon.png" width="112" alt="Liqua Glass 银白磨砂玻璃与气泡图标">
  <h1>澄光 · Liqua Glass <sup>v1.2.3</sup></h1>
  <p><strong>为 DeepSeek Harness 打造的 Silver Liquid Glass 主题。</strong><br>去掉蓝紫，只留银白、雾灰与边缘高光。这一次，玻璃会滑动、会折叠，也会隐约透出你的桌面。</p>
  <p><a href="README.en.md">English</a> · <a href="DESIGN.md">设计说明</a> · <a href="CHANGELOG.md">更新日志</a></p>
</div>

> 独立社区主题，非 Apple 官方产品，不包含任何 Apple 素材或代码。iOS 26 / Liquid Glass 在这里只作为光学设计灵感。

## 最新版 v1.2.3 的亮点

从换色到交互，这是一套完整的液态玻璃主题：

| 体验 | v1.2.3 最新版 |
| --- | --- |
| 视觉 | **中性银白玻璃**：去掉全部蓝紫偏色，只用银白、雾灰、石墨与透明边缘高光；浅色「澄光」与深色「夜航」两套。 |
| 桌面 | **隐约透出电脑桌面**：Windows 下主窗口采用 240/255 透明层，启动后会自动等待并补上；禁用插件即恢复原始窗口样式。 |
| 标签与筛选 | **滑动液态透镜**：对话页「对话 / 轨迹 / 上下文」、插件页「已安装 / 插件市场 / 发现」、自动化任务页「已开启 / 已暂停 / 已结束 / 全部」共用同款毛玻璃镜片——点击时弹性滑动、随标签宽度拉伸，并带有弧形高光与微微放大的激活字标。 |
| 筛选栏 | **毛玻璃卡片**：插件页顶栏改成完整的圆角毛玻璃片，静止与滚动吸顶状态统一、清晰、不穿透文字。 |
| 工作区 | **液态上下折叠**：展开工作区时会话列表如玻璃液面般下落，收起时压缩上浮，一块临时透镜随之扫过；最终展开状态仍由 DSH 原生管理。 |
| 细节 | **贴合原生按钮**：修正激活标签偏上、插件行悬停时底部多出一层系统底色、选中项与悬停玻璃左右超边，并扩大插件页标题与标签的留白。 |
| 收边 | **移除竖向分隔线**：删掉侧栏与顶栏之间叠加的竖线，保留原版的独立圆角顶栏、留白与全部布局，让边界不再和左侧圆角框冲突。 |
| 图标 | 银白中性玻璃图标与浅色 / 深色实机预览。 |

历史版本：v1.0 冰蓝 + 淡紫首发；v1.1 完成去色、毛玻璃筛选栏与桌面透出；v1.1.3–v1.2.3 持续加入滑动透镜、工作区折叠与边界修整。完整记录见 [更新日志](CHANGELOG.md)。

## 实机预览

这些是真实 DSH 窗口截图（1624 × 1042）。桌面透出效果在窗口下实际可见，静态窗口截图只展示应用层。

| 浅色 · 澄光 | 深色 · 夜航 |
| --- | --- |
| ![浅色新会话页](docs/previews/light-hero.webp) | ![深色新会话页](docs/previews/dark-hero.webp) |

- [浅色对话页 + Composer](docs/previews/light-chat.webp)
- [浅色插件页：毛玻璃筛选栏与滑动透镜标签](docs/previews/light-plugins.webp)
- [浅色自动化任务页：液态玻璃状态筛选](docs/previews/light-automation.webp)

## 设计

- **无彩色体系**：主文字 `#17191D`、次文字 `#50545C`、细边 `rgba(22,24,28,.09/.16)`；高光全部来自 `rgba(255,255,255,α)`，阴影为中性石墨色。深色模式为石墨玻璃 + 银白文字。
- **毛玻璃筛选栏**：插件页顶部（静止时的标题 + 筛选 tab + 工具栏，滚动后的 compact tab 栏）统一为 `--lg-filter-bg`（91%→83% 银白，`backdrop-filter: blur(28px)`）的圆角玻璃片；四个角一致，后方内容不再穿透文字。玻璃底板在标题、标签与操作按钮外侧额外扩出 20px 左右、18px 底部留白，紧凑态保留约 20px 的上下间距，文字不再贴边。
- **滑动液态玻璃透镜标签**：对话页的「对话 / 轨迹 / 上下文」共用一个 `::before` 玻璃镜片；其上有 `::after` 光学透镜层（弧形顶部高光、底部焦散、两侧亮边与内白环），当前标签字标会微微放大到 `1.075×` 并随镜片回弹就位。运行时测量当前激活标签的尺寸与位置，镜片以带轻微回弹的两段弹簧曲线滑动，并自动跟随布局变化、隐藏菜单项和插件卸载。v1.2.0 起，插件页的「已安装 / 插件市场 / 发现」直接装饰 SegmentedTabs 自带的滑动指示器，自动化任务页的「已开启 / 已暂停 / 已结束 / 全部」也套用同款毛玻璃轨道与实测透镜，状态仍由 DSH 的原生按钮与 ARIA 管理。
- **桌面半透明**：Windows 下由插件的 host 半段自动运行 [`windows-glass.ps1`](scripts/windows-glass.ps1)，只把当前 DSH 主窗口的 `WS_EX_LAYERED` 透明度设为 240/255。脚本从启动时起最多等 90 秒寻找 DSH 的主窗口，命中后还会在 18 秒稳定期内持续校对透明度；因此刚启动时窗口晚出现、被重建或样式被 Electron 重置都能自动补上，无需开关插件。**不截图、不录屏、不读取桌面内容**；禁用插件时立即取消等待并恢复原始 `0x200100` 窗口样式。macOS / Linux 或脚本执行失败时自动跳过，CSS 玻璃仍正常。
- **毛玻璃层次**：框架 → 侧栏（90%→82% 银白 + 38px backdrop blur）→ 对话/DOM 表面 → 浮空顶栏、Composer、弹窗与气泡；每层各有内缘高光和接触阴影。桌面透出程度由窗口 α 与各层 CSS 透明度叠加，结果为“隐约可见”。
- **Composer**：28px 圆角、34px backdrop blur、双层白色内缘、底部深灰焦散、斜向镜面光扫和两级投影；发送键是黑/白双态的小镜片。
- **气泡与阅读层**：用户气泡为银灰 → 淡雾白的磨砂渐变，自定义 Markdown 代码、表格、引用和焦点环配色。没有蓝紫 tint。
- **工作区液态折叠**：侧栏里的工作区展开 / 收起时，会话行会纵向拉长再回弹滑落或压缩上浮，同时一块带弧形高光与接触阴影的临时毛玻璃透镜扫过行区域；工作区标题保持不动。只动画合成层的变换与透明度，浅深色均适用，`prefers-reduced-motion` 下跳过。展开沿用 DSH 的原生动画；收起会等 420ms 的玻璃折叠结束后再调用该行自己的 React 点击处理器，最终展开状态仍由 DSH 管理，禁用插件时撤销动画、内联样式与临时透镜。
- **动效**：其余仅交互过渡（0.15–0.28s）；没有循环动画；`prefers-reduced-motion` 下全部关闭。

完整 token、光学公式与类名映射见 [DESIGN.md](DESIGN.md)。

## 安装与开发

本机已经通过 DSH 插件管理器安装并启用 v1.2.3 最新版。重新安装时保持 `lib/`、`assets/` 与 `scripts/` 目录完整（`lib/` 已构建）。**Windows 桌面透出依赖 `lib/windows-glass.ps1`**，不要单独删除它。

```bash
cd dsh-theme-liqua-glass
node scripts/build.mjs   # src/runtime.js + src/liqua.css → lib/client.js，并复制 host 与 Windows helper
node scripts/check.mjs   # manifest / bundle / icon / 安全清洁检查
```

- **外观**：左下角账号菜单 → 设置 → 通用设置 → 外观（浅色 / 深色 / 跟随系统）。
- **停用**：插件页关闭开关；样式、14 个公开主题令牌、窗口透明度全部自动还原。
- **自定义**：修改 `src/liqua.css` 顶部的 `--lg-ink*`、`--lg-rail-bg`、`--lg-filter-bg`、`--lg-glass-bg` 等变量后重新 build。不要把任何彩色加回 token 即可保持无色玻璃。
- **桌面透明度**：修改 `scripts/windows-glass.ps1` 的 `-Alpha` 默认值与 `src/host.js` 中的 `240` 后重新 build；数值越高桌面越不明显，255 为不透明。
- **环境**：DSH `0.3.0-0`–`<0.4.0-0`，Windows 10/11 桌面版已实测；需要系统开启“透明效果”（设置 → 个性化 → 颜色）。Web 端只应用 CSS 玻璃层，不做窗口级半透明。

## 目录

```text
dsh-theme-liqua-glass/
├─ src/runtime.js          # 样式安装 + 14 个公开主题令牌（全为中性色）
├─ src/liqua.css           # 银白毛玻璃、筛选栏、Composer、气泡、弹窗等
├─ src/host.js             # Windows 桌面透出：自动施加 / 还原窗口 alpha
├─ scripts/windows-glass.ps1  # 无截屏、无外部依赖的窗口样式助手
├─ scripts/build.mjs / check.mjs
├─ lib/                    # 可直接安装的构建产物
├─ assets/icon.svg         # 中性银玻璃图标
├─ docs/previews/          # 实机截图
└─ README.md / README.en.md / DESIGN.md / CHANGELOG.md / LICENSE
```

## 已知边界

- Windows 原生层只让桌面**隐约透出**，不做 DWM 原生背后模糊；模糊与毛玻璃质感来自应用内的 CSS 层（`backdrop-filter`）。这种组合可避免在 Win11 上出现整窗发灰、拖动卡顿或文字发虚。
- 当前版本仍围绕 DSH 0.3.x 的 CSS Modules 类名编写；升级 DSH 大版本后可按 [DESIGN.md](DESIGN.md) 的维护表校对。
- 若插件页在补齐图标/说明后仍显示旧「包元信息错误」，点击右上角 **刷新** 即可重新读取清单。
- 若冷启动后桌面透出仍偶尔没出现，可查看 `%TEMP%\liqua-glass.log` 的最近几行（仅包含 helper/owner PID、窗口句柄、等待/套用状态和时间）；1.1.6 起脚本会等待并自动二次套用，不再是一次性 12 秒。

## 许可

MIT © 2026 Liqua Glass contributors · [LICENSE](LICENSE)
