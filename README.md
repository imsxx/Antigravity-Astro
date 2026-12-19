# Antigravity-Astro

一套复刻 **Google Antigravity Docs** 视觉设计体系与三栏文档阅读体验、并专为技术博客改造的开源 [Astro 7](https://astro.build/) 博客主题。

> **开源与版权说明**：本项目基于 MIT 协议开源，仅复刻与借鉴 Google Antigravity Docs 公开页面的排版骨架、配色比例与交互理念，并将其改造为原生博客架构；仓库中**不包含**任何 Google / Antigravity 官方商标、Logo、私有字体（`Google Sans`）或文档内容。无衬线西文字体使用开源的 [`Plus Jakarta Sans`](https://fontsource.org/fonts/plus-jakarta-sans) 自托管。

## 核心特性

- **双层吸顶导航 + 防闪烁公告条**：顶层聚合品牌、`Ctrl+K` 全局搜索与 `Dark / Light / Auto` 三态主题切换；第二层清晰切换 `首页 / 文章 / 系列 / 归档 / 标签 / 关于`。主题与公告条关闭状态均在 `<head>` 内联脚本同步解析，零 FOUC 闪烁。
- **首页宽幅单栏 + 分页文章流**：首页与列表页不强塞左侧目录树，保留博客的阅读节奏与精选专题入口；文章列表支持按 `pageSize` 自动分页。
- **文章详情页智能三栏**：
  - **左侧栏自动切换**：文章配置 `series` 时渲染该系列的有序章节目录树（`series_order` / `seriesOrder`）；独立文章则自动回退为同分类、同标签或近期文章。移动端自动折叠为正文上方的上下文导航抽屉。
  - **右侧常驻 `On this page`**：基于 `IntersectionObserver` 实时高亮当前阅读小节，移动端自动折叠为正文上方下拉目录。
  - **AI 友好工具栏**：内置 `Copy Markdown` 与 `View Markdown`（静态生成 `/posts/<slug>.md` 纯文本端点）。
- **增强型 `Ctrl+K` 分类/标签搜索弹层**：构建时集成 **Pagefind** 静态索引（支持中文分词、分类/标签过滤胶囊与空关键词筛选），`astro dev` 模式下自动降级到 `/search-index.json`，支持完整键盘导航（`↑` / `↓` / `Enter` / `Ctrl+Enter` / `Esc`）与中文输入法组合态保护。
- **技术写作完整管线**：
  - 构建期 Markdown / MDX 增强：GitHub 风格 Alert（`> [!NOTE]` / `[!TIP]` / `[!IMPORTANT]` / `[!WARNING]` / `[!CAUTION]`，支持 `+/-` 折叠）、KaTeX 数学公式（按需加载样式）、标题 hover `#` 锚点、Shiki 双主题代码块壳子（语言标识 + 零抖动一键复制）、图片 `<figure>` 图注与原生 `<dialog>` 灯箱放大。
  - MDX 交互组件：支持跨块状态同步的 `<Tabs syncKey="..." />` 与带图标的 `<Callout />`。
- **完整博客外围能力**：内置配置驱动的 **Giscus 评论**（自动跟随明暗主题切换）、**Umami / Google / Clarity 统计**、Content Collections 驱动的 `about.md` 关于页、RSS Feed、Sitemap，以及 `base` 子路径部署支持。

## 环境与快速开始

- Node.js `>= 22.23.4`（推荐 Node 24，见 `.nvmrc`）
- pnpm `10`（通过 `corepack pnpm` 调用）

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
├── biome.json                    # Biome 代码格式化配置
├── src/
│   ├── config/site.ts            # 站点信息、导航、公告条、搜索、分页、评论、统计与功能开关
│   ├── content.config.ts         # posts 与 pages Content Collections Schema
│   ├── content/
│   │   ├── posts/                # 博客文章（.md / .mdx）
│   │   └── pages/                # 独立页面（如 about.md）
│   ├── lib/rehype/               # 构建期 Rehype 插件（Alert、标题锚点、代码块壳子、图注灯箱、base 路径）
│   ├── layouts/
│   │   ├── BaseLayout.astro      # HTML 骨架、防闪烁脚本、双层顶栏、搜索弹层、灯箱与统计
│   │   ├── ListLayout.astro      # 首页、列表、系列、归档、标签使用的宽幅单栏布局
│   │   └── PostLayout.astro      # 文章详情三栏文档级布局（含移动端目录与系列抽屉）
│   ├── components/               # Header、SearchModal、ThemeSelect、PostSidebar、TableOfContents、Comments、Lightbox 等
│   ├── pages/                    # 首页、文章（含分页）、系列、归档、标签、关于、RSS、.md 端点、搜索索引
│   ├── utils/                    # 文章排序/关联工具与 base/tag URL 辅助函数
│   └── styles/                   # tokens.css（明暗色板）、global.css、prose.css
└── public/
    └── favicon.svg
```

## Frontmatter 规范

`src/content/posts/` 同时兼容以下字段（方便从其他 Astro/Hugo 博客平滑迁移）：

```yaml
---
title: '文章标题'
summary: '文章摘要'             # 也兼容 description
date: 2026-03-01               # 也兼容 pubDate
updated: 2026-03-05            # 可选，也兼容 updatedDate
category: '故障排查'            # 可选；不填时左侧栏自动按标签/近期文章回退
tags: ['Windows 11', '硬件排障']
series: 'Windows 蓝屏排查'      # 可选；配置后左侧栏自动切换为系列章节树
series_order: 1                # 可选，也兼容 seriesOrder
pinned: false                  # 可选；首页/文章列表置顶
draft: false                   # 可选
katex: false                   # 可选；页面级 KaTeX 开关
toc: true                      # 可选；页面级目录开关
comments: true                 # 可选；页面级评论开关
lightbox: true                 # 可选；页面级图片灯箱开关
---
```

## 定制指南

1. **站点配置**：编辑 `src/config/site.ts`（站点名、域名、`base` 子路径、导航、公告条、Giscus 评论、Umami 统计等）。
2. **配色与字号**：编辑 `src/styles/tokens.css` 中的 `--accent`、`--bg-*` 与 `--content-width`。
3. **关于页与文章**：编辑 `src/content/pages/about.md` 和 `src/content/posts/` 下的 Markdown/MDX 文件。

## License

[MIT](./LICENSE)
