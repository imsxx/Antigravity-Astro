# Antigravity-Astro-Theme

一套基于 [Astro 7](https://astro.build/) 的现代开源博客主题，设计灵感源自 **Google Antigravity** 官网生态：

- **首页 `/`**：参考 Antigravity Landing，包含居中轻盈 Hero、高频主题墙、非对称系列展示、**右侧全出血最新文章轮播**（可拖拽进度条）以及**页脚反重力悬浮字标**。
- **文章列表 `/posts/`**：对齐 Antigravity Blog，顶部为 **Featured 双栏主推区**，下方为横向分类/标签 Tab 栏与 **2 列水平卡片网格**（每页 8 篇整齐成对，标题为主角，配右侧 `1:1` 封面）。
- **文章详情 `/posts/<slug>/`**：对齐 Antigravity Blog 单栏杂志阅读（`1000px` 居中宽幅正文 + `1120px` 破格宽幅封面与底部 3 列相关推荐），同时针对技术长文保留**超宽屏右侧透明轻悬浮目录（TOC）**与**折叠式系列章节条**。
- **时间线归档 `/archives/`**：参考 Antigravity Changelog，按年份折叠展开，配合右侧粘性「年份目录」快速回溯全站历史。

> **开源与版权说明**：本项目基于 MIT 协议开源，仅借鉴公开页面的视觉语言、排版比例与交互理念，并将其重构为原生 Astro 博客架构；仓库中**不包含**任何 Google / Antigravity 官方商标、Logo、私有字体或内容。西文无衬线字体使用开源自托管的 [`Plus Jakarta Sans`](https://fontsource.org/fonts/plus-jakarta-sans)。

## 核心特性

- **全站沉浸式蓝白氛围 + 明暗双主题**：顶部与底部均采用无分割线的浅蓝点阵渐变过渡；内置 `Dark / Light / Auto` 三态主题切换，状态在 `<head>` 内联脚本同步解析，零 FOUC 闪烁。
- **统一封面系统（`PostCover.astro`）**：
  - 文章在 frontmatter 配置 `cover` 时，支持在 Featured（`16:9`）、列表卡片（`1:1`）、首页轮播（`1:1`）、文章破格头图（`16:9`）与底部推荐卡（`16:9`）中展示真实封面图（自动适配 `base` 子路径与外部 URL）。
  - 未配置 `cover` 时，列表与推荐位自动降级为 4 套按 slug 哈希固定的浅蓝几何 CSS 底纹（网格 / 点阵 / 同心圆 / 斜纹），文章详情页则自动跳过占位头图、直入正文。
- **杂志型单栏阅读 + 实用长文增强**：
  - `1000px` 居中正文宽度，缓解宽表格与长代码块挤压；
  - 超宽屏（`>= 1480px`）在正文外侧透明悬浮显示目录，不挤占居中排版；窄屏自动折叠为正文上方目录抽屉；
  - 属于系列（`series`）的文章自动在正文上方显示可展开的系列章节条，底部 3 列推荐卡优先展示同系列文章；
  - 内置 AI 友好工具栏：`Copy Markdown` 与 `View Markdown`（静态生成 `/posts/<slug>.md` 纯文本端点），以及一键复制文章链接。
- **`Ctrl+K` 静态全文搜索**：构建时集成 **Pagefind**（中文分词 + 分类/标签过滤），`astro dev` 模式下自动降级为 `/search-index.json`，支持完整键盘导航与中文输入法组合态保护。
- **完整的 Markdown / MDX 技术写作管线**：
  - GitHub 风格 Alert（`> [!NOTE]` / `[!TIP]` / `[!IMPORTANT]` / `[!WARNING]` / `[!CAUTION]`，支持 `+/-` 折叠）；
  - KaTeX 数学公式（按需加载样式）、标题 hover `#` 锚点、Shiki 双主题代码块（语言标识 + 一键复制）、图片 `<figure>` 图注与原生 `<dialog>` 灯箱放大；
  - 内置 MDX 交互组件：跨块状态同步的 `<Tabs syncKey="..." />` 与 `<Callout />`。
- **博客外围能力开箱即用**：Giscus 评论（自动跟随明暗主题）、Umami / Google / Clarity 统计、`about.md` 关于页、RSS Feed、Sitemap，以及 `base` 子路径部署支持。

## 环境与快速开始

- Node.js `>= 22.23.4`（推荐 Node 24，见 `.nvmrc`）
- pnpm `10`（统一使用 `corepack pnpm`）

```bash
# 1. 安装依赖
corepack pnpm install

# 2. 启动本地开发服务器
corepack pnpm dev

# 3. 格式检查 & 类型检查
corepack pnpm format:check
corepack pnpm check

# 4. 生产构建（自动执行 astro build 并生成 Pagefind 索引）
corepack pnpm build

# 5. 本地预览生产产物
corepack pnpm preview
```

## 目录结构

```text
├── astro.config.ts               # Astro 7 配置（MDX、Sitemap、Unified Markdown 管线、Shiki 双主题）
├── biome.json                    # Biome 格式化配置
├── src/
│   ├── config/site.ts            # 站点信息、导航、公告条、搜索、分页、评论、统计与功能开关
│   ├── content.config.ts         # posts 与 pages Content Collections Schema
│   ├── content/
│   │   ├── posts/                # 博客文章（.md / .mdx）
│   │   └── pages/                # 独立页面（如 about.md）
│   ├── lib/rehype/               # 构建期 Rehype 插件（Alert、标题锚点、代码块壳子、图注灯箱、base 路径）
│   ├── layouts/
│   │   ├── BaseLayout.astro      # HTML 骨架、防闪烁脚本、顶栏、全站顶部/底部沉浸氛围、搜索弹层与灯箱
│   │   ├── ListLayout.astro      # 归档、系列、标签与关于页使用的 1000px 列表布局（可选右侧目录）
│   │   └── PostLayout.astro      # 文章详情杂志型单栏布局（破格封面、超宽屏悬浮 TOC、底部 3 列推荐）
│   ├── components/               # PostCover、PostsListing、TableOfContents、Header、Footer、SearchModal、Comments 等
│   ├── pages/                    # 首页、文章（含分页）、系列、归档、标签、关于、RSS、.md 端点、搜索索引
│   ├── utils/                    # 文章排序/关联工具与 base/tag URL 辅助函数
│   └── styles/                   # tokens.css（明暗色板与尺寸变量）、global.css、prose.css
└── public/
    └── favicon.svg
```

## Frontmatter 规范

`src/content/posts/` 同时兼容以下字段，方便从其他 Astro / Hugo 博客平滑迁移：

```yaml
---
title: '文章标题'
summary: '文章摘要'             # 也兼容 description（用于详情页导语与 SEO）
date: 2026-12-29               # 也兼容 pubDate
updated: 2026-12-30            # 可选，也兼容 updatedDate
category: '故障排查'            # 可选；存在 ≥2 个分类时在 /posts/ 显示分类 Tab
tags: ['Windows 11', '硬件排障']
series: 'Windows 蓝屏排查'      # 可选；配置后详情页自动展示系列章节条与同系列推荐
series_order: 1                # 可选，也兼容 seriesOrder
cover: '/images/posts/demo/cover.png' # 可选；不填时列表/推荐卡自动使用浅蓝几何底纹兜底
pinned: false                  # 可选；优先展示在 /posts/ 顶部 Featured 主推区
draft: false                   # 可选
katex: false                   # 可选；页面级 KaTeX 开关
toc: true                      # 可选；页面级目录开关
comments: true                 # 可选；页面级评论开关
lightbox: true                 # 可选；页面级图片灯箱开关
---
```

## 定制指南

1. **站点配置**：编辑 `src/config/site.ts`（站点名、域名、`base` 子路径、导航、公告条、分页 `pageSize`、Giscus 评论、统计等）。
2. **配色与宽度**：编辑 `src/styles/tokens.css` 中的 `--accent`、`--bg-*`、`--content-width`（默认 `62.5rem` / `1000px`）与 `--wide-width`。
3. **关于页与文章**：编辑 `src/content/pages/about.md` 和 `src/content/posts/` 下的 Markdown / MDX 文件。

## License

[MIT](./LICENSE)
