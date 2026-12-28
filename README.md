# calmlemon · A Small Magazine

正经地，做一些不正经的小事。

一本没什么用、但可能让你开心三分钟的电子杂志。这里有不太正经的文章、六个无伤大雅的小实验，以及大量一本正经的胡说八道。

## 本期内容

- **封面故事**：《论如何优雅地浪费三分钟》
- **小调查**：《一份不严谨的走神报告》
- **专栏**：《番茄的自我修养》
- **互动实验室**
  1. 红色按钮：写着“请勿按下”，还带累计次数和可下载的荣誉证书
  2. 三分钟呼吸练习：实际上只有 42 秒，结束后会说点风凉话
  3. 紧急装忙模式：一张看起来很厉害的假文档，可换周报、可复制
  4. 高情商嘴替：六种社交困境，两种语气，一键复制
  5. 今日人品检测：连接宇宙 Wi-Fi，然后扣你几分
  6. 小事轮盘：八个毫无压力的选项，把选择困难交给命运
- **calmlemon 通讯**：一个非常诚实的假订阅表单（不会发送、也不会保存邮箱）
- **邮件落地页**：`invite.html`，一张可以“撕开”的 calmlemon 体验券

## 语言 / Languages

支持 **English（默认）**、**简体中文**、**日本語**、**Español**。首页、文章正文、六个实验的动态提示与结果、证书（含下载 PNG）、页脚说明和邀请落地页均已翻译。

- 首次访问默认英文；右上角（邀请页为顶部）切换语言。
- 选择会写入浏览器 `localStorage`，在首页和邀请页之间保持。
- 可用 `?lang=en`、`?lang=zh`、`?lang=ja`、`?lang=es` 指定语言并分享。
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
