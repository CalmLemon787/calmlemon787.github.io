# calmlemon · A Small Magazine

**Seriously unserious little things.**

calmlemon is a small digital magazine with no practical purpose — except making your next three minutes a little more enjoyable. It collects unserious essays, harmlessly silly experiments, and a generous amount of perfectly straight-faced nonsense.

## What's Inside

- **Cover Story** — *How to Waste Three Minutes Beautifully*
- **Tiny Survey** — *A Thoroughly Unscientific Daydreaming Report*
- **Column** — *The Self-Cultivation of a Tomato*
- **Playground — six harmless experiments**
  1. **The Red Button** — says “Do not press,” counts how many times you press it anyway, and hands out a downloadable honorary certificate on the fifth press
  2. **Three-Minute Breathing Exercise** — actually 42 seconds; ends with a mild roast
  3. **Emergency Busy Mode** — a fake, impressive-looking document with a regenerable weekly report
  4. **High-EQ Mouthpiece** — six social situations, two energy levels, copy-friendly replies
  5. **Today's Character Test** — connects to cosmic Wi-Fi and deducts points because you opened the test
  6. **The Minor-Things Wheel** — eight zero-pressure challenges; let fate handle your indecision
- **The Idle Letter** — a completely honest fake newsletter form (nothing is sent or stored)
- **Invitation Landing Page** — `invite.html`, a tear-open calmlemon Experience Ticket

## Languages

The site supports **English (default)**, **简体中文**, **日本語**, and **Español**.

- First visit defaults to English.
- Switch languages from the selector in the header (or at the top of the invitation page).
- The choice is remembered in `localStorage` across the homepage and invitation page.
- Override with `?lang=en`, `?lang=zh`, `?lang=ja`, or `?lang=es`.

Examples:

- `https://calmlemon787.github.io/` — English
- `https://calmlemon787.github.io/?lang=zh` — 简体中文
- `https://calmlemon787.github.io/invite.html?lang=en` — English invitation

All visible copy is localized, including articles, dynamic experiment results, the downloadable certificate, footer notes, and the invitation landing page.

## Tech & Privacy

- Pure static site: HTML, CSS, and vanilla JavaScript. No framework, no runtime build step, no external fonts, no third-party scripts.
- No registration, no login, no email collection, no analytics, and no network requests for user data.
- Only `localStorage` is used, for the language preference (`calmlemon_lang`) and total red-button presses (`mac_button_count`). Game records can be cleared from the Club Notes or Privacy panel.
- Every “test,” “score,” and “certificate” is for entertainment only and has no real-world validity.

## Local Preview

```bash
python3 -m http.server 8765 --bind 127.0.0.1
# Open http://127.0.0.1:8765/
```

## Tests

The test suite uses headless Chrome and the native DevTools Protocol; no dependencies are required.

```bash
python3 -m http.server 8765 --bind 127.0.0.1 &
node tests/smoke.mjs http://127.0.0.1:8765
node tests/i18n.mjs http://127.0.0.1:8765
```

- `smoke.mjs` checks the Chinese version across desktop and 390px mobile layouts, three articles, all six experiments, certificate PNG download, footer info panels, the fake newsletter form, the invitation page, and verifies there are no external requests or console errors.
- `i18n.mjs` checks all four languages: homepage, every experiment and mobile modal, invitation page, language switching and persistence, `?lang=` overrides, and localized certificate downloads.

## Project Structure

```text
.
├── index.html          # Homepage
├── styles.css          # All visual and responsive styling
├── app.js              # Experiments and modal system
├── i18n.js             # Language detection, fallback, URL and localStorage
├── locales.js          # Merged runtime locale bundle (English default)
├── locales/            # Source files for zh / en / ja / es
├── build_locales.py    # Merges locales/*.js into locales.js
├── invite.html         # Email invitation landing page
├── invite.js           # “Tear open the invitation” interaction
├── favicon.svg
├── og-cover.png
├── previews/           # Desktop and mobile screenshots
└── tests/
    ├── smoke.mjs
    └── i18n.mjs
```

## Design

Warm paper, tomato red, butter yellow, dark green, and a touch of cobalt; serif headlines, monospaced labels, hard shadows, and editorial collage. All illustrations are hand-written inline SVG/CSS — no external assets.
# calmlemon · A Small Magazine

**Seriously unserious little things.**

calmlemon is a small digital magazine with no practical purpose — except making your next three minutes a little more enjoyable. It collects unserious essays, harmlessly silly experiments, and a generous amount of perfectly straight-faced nonsense.

## What's Inside

- **Cover Story** — *How to Waste Three Minutes Beautifully*
- **Tiny Survey** — *A Thoroughly Unscientific Daydreaming Report*
- **Column** — *The Self-Cultivation of a Tomato*
- **Playground — six harmless experiments**
  1. **The Red Button** — says “Do not press,” counts how many times you press it anyway, and hands out a downloadable honorary certificate on the fifth press
  2. **Three-Minute Breathing Exercise** — actually 42 seconds; ends with a mild roast
  3. **Emergency Busy Mode** — a fake, impressive-looking document with a regenerable weekly report
  4. **High-EQ Mouthpiece** — six social situations, two energy levels, copy-friendly replies
  5. **Today's Character Test** — connects to cosmic Wi-Fi and deducts points because you opened the test
  6. **The Minor-Things Wheel** — eight zero-pressure challenges; let fate handle your indecision
- **The Idle Letter** — a completely honest fake newsletter form (nothing is sent or stored)
- **Invitation Landing Page** — `invite.html`, a tear-open calmlemon Experience Ticket

## Languages

The site supports **English (default)**, **简体中文**, **日本語**, and **Español**.

- First visit defaults to English.
- Switch languages from the selector in the header (or at the top of the invitation page).
- The choice is remembered in `localStorage` across the homepage and invitation page.
- Override with `?lang=en`, `?lang=zh`, `?lang=ja`, or `?lang=es`.

Examples:

- `https://calmlemon787.github.io/` — English
- `https://calmlemon787.github.io/?lang=zh` — 简体中文
- `https://calmlemon787.github.io/invite.html?lang=en` — English invitation

All visible copy is localized, including articles, dynamic experiment results, the downloadable certificate, footer notes, and the invitation landing page.

## Tech & Privacy

- Pure static site: HTML, CSS, and vanilla JavaScript. No framework, no runtime build step, no external fonts, no third-party scripts.
- No registration, no login, no email collection, no analytics, and no network requests for user data.
- Only `localStorage` is used, for the language preference (`calmlemon_lang`) and total red-button presses (`mac_button_count`). Game records can be cleared from the Club Notes or Privacy panel.
- Every “test,” “score,” and “certificate” is for entertainment only and has no real-world validity.

## Local Preview

```bash
python3 -m http.server 8765 --bind 127.0.0.1
# Open http://127.0.0.1:8765/
```

## Tests

The test suite uses headless Chrome and the native DevTools Protocol; no dependencies are required.

```bash
python3 -m http.server 8765 --bind 127.0.0.1 &
node tests/smoke.mjs http://127.0.0.1:8765
node tests/i18n.mjs http://127.0.0.1:8765
```

- `smoke.mjs` checks the Chinese version across desktop and 390px mobile layouts, three articles, all six experiments, certificate PNG download, footer info panels, the fake newsletter form, the invitation page, and verifies there are no external requests or console errors.
- `i18n.mjs` checks all four languages: homepage, every experiment and mobile modal, invitation page, language switching and persistence, `?lang=` overrides, and localized certificate downloads.

## Project Structure

```text
.
├── index.html          # Homepage
├── styles.css          # All visual and responsive styling
├── app.js              # Experiments and modal system
├── i18n.js             # Language detection, fallback, URL and localStorage
├── locales.js          # Merged runtime locale bundle (English default)
├── locales/            # Source files for zh / en / ja / es
├── build_locales.py    # Merges locales/*.js into locales.js
├── invite.html         # Email invitation landing page
├── invite.js           # “Tear open the invitation” interaction
├── favicon.svg
├── og-cover.png
├── previews/           # Desktop and mobile screenshots
└── tests/
    ├── smoke.mjs
    └── i18n.mjs
```

## Design

Warm paper, tomato red, butter yellow, dark green, and a touch of cobalt; serif headlines, monospaced labels, hard shadows, and editorial collage. All illustrations are hand-written inline SVG/CSS — no external assets.

- 例如：`https://calmlemon787.github.io/?lang=zh`、`https://calmlemon787.github.io/invite.html?lang=en`

## 技术与隐私

- 纯静态站点：HTML + CSS + 原生 JavaScript，无框架、无构建步骤、无外部字体、无第三方脚本。
- 不注册、不登录、不收集邮箱、不做访问统计、不发送任何网络请求。
- 只在本机 `localStorage` 保存语言偏好（`calmlemon_lang`）和红色按钮的累计按下次数（`mac_button_count`）；可在“俱乐部须知”或“隐私说明”中清空游戏记录。
- 所有“检测”“认证”“证书”均为娱乐内容，不具备真实效力。

## 本地预览

```bash
python3 -m http.server 8765 --bind 127.0.0.1
# 打开 http://127.0.0.1:8765/
```

## 测试

使用无头 Chrome 与原生 DevTools Protocol，无需安装依赖：

```bash
python3 -m http.server 8765 --bind 127.0.0.1 &
node tests/smoke.mjs http://127.0.0.1:8765
node tests/i18n.mjs http://127.0.0.1:8765
```

`smoke.mjs` 覆盖中文版桌面与 390px 手机布局、三篇文章、六个互动实验、证书 PNG 下载、页脚说明、假订阅表单、邮件落地页以及“无外部网络请求 / 无控制台报错”；`i18n.mjs` 逐一检查四种语言的首页、全部实验与移动端弹窗、邀请落地页、语言切换与记忆、`?lang=` 覆盖和证书下载文件名。

## 目录

```
.
├── index.html          # 主站
├── styles.css          # 全部视觉与响应式样式
├── app.js              # 互动实验与弹窗系统
├── i18n.js             # 语言管理、回退、URL 与 localStorage
├── locales.js          # 运行时合并语言包（英文默认）
├── locales/            # zh / en / ja / es 源文件；改完运行 build_locales.py
├── build_locales.py    # 把 locales/*.js 合并成 locales.js
├── invite.html         # 邮件专属落地页
├── invite.js           # “撕开邀请函”交互
├── favicon.svg
├── og-cover.png
├── previews/           # 桌面与手机截图
└── tests/
    ├── smoke.mjs
    └── i18n.mjs
```

## 设计

暖纸色、番茄红、黄油黄、墨绿与一点点钴蓝；宋体大标题、等宽小标签、硬阴影、编辑部式拼贴。所有插画均为手写内联 SVG/CSS，不包含任何外部素材。
