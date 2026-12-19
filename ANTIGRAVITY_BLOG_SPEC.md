# Antigravity 风格 Astro 博客主题改造与复刻规范（Design & Implementation Spec）

> **目标读者**：负责评估、架构设计或直接编码实现的本地编程 AI（Codex / Antigravity / Claude Code / Cursor 等）。  
> **参考样式源**：`https://antigravity.google/docs/`（实测底层为 `Astro v7.4.8` + `Starlight v0.41.5`）  
> **目标迁移博客**：`梦随乡兮`（`https://imsxx.com/`，当前使用 Astro + `astro-narrow` 主题，内容以硬件/系统排障、服务器运维、自建服务、Google/AI 工具实操为主）

---

## 1. 核心目标与红线约束

### 1.1 目标
1:1 复刻 Google Antigravity Docs 的**视觉设计系统、三栏文档阅读质感与高频交互组件**，但**彻底剥离文档站点的路由束缚**，改造为一套原生适合技术博客（文章流、系列专题、标签、归档、关于、RSS）的**纯 Astro 博客主题**。

### 1.2 严守红线（必读）
- **只借样式，不搬品牌**：严禁复制 Google / Antigravity 的 Logo、图标素材、文案、截图或受版权限制的 `Google Sans` / `Google Sans Flex` 字体文件。
- **技术路线锁定（默认路线 A）**：采用**纯 Astro 自定义主题 + Astro Content Collections**（不强行套用 Starlight 路由），确保完全掌控首页、归档、标签、系列与 RSS 结构，同时可无缝兼容旧博客的 Markdown Frontmatter。
  - *评估分支*：若用户后续明确需要“左侧无限层级 Wiki 知识库 + 博客双轨制”，执行 AI 应在动手前向用户确认是否切换为 `Starlight + starlight-blog` 混合方案。
- **先查后改（如接入旧博客仓库）**：若要在现有博客仓库内改造，动手前必须先只读盘点旧仓库的 `src/content/` Frontmatter 字段、URL 路由规则（防止 SEO 死链）与依赖版本，对齐后再开始写代码。
- **零外部运行时重依赖**：保持静态优先（SSG），搜索使用 **Pagefind** 构建时索引，交互岛（搜索弹层、主题切换、Tabs、Copy Markdown）优先使用轻量原生 JS / Web Components 或按需水合，避免引入笨重前端框架。

---

## 2. 视觉设计系统（实测提取自 Antigravity Docs CSS）

以下色板、圆角、间距与布局尺寸均从线上 `https://antigravity.google/docs/` 样式表实测提取，直接作为 `src/styles/tokens.css` 的基准变量。

### 2.1 色板与明暗主题（`[data-theme="light"]` / `[data-theme="dark"]`）

支持 `Dark / Light / Auto` 三态切换（`Auto` 跟随 `prefers-color-scheme`，切换结果写入 `localStorage`，并在 `<head>` 内联防闪烁脚本）。

```css
:root {
  /* 基础灰阶与强调色（实测值） */
  --palette-grey-0: #ffffff;
  --palette-grey-10: #f8f9fc;
  --palette-grey-15: #f0f1f5;
  --palette-grey-20: #eff2f7;
  --palette-grey-50: #e6eaf0;
  --palette-grey-100: #e1e6ec;
  --palette-grey-200: #cdd4dc;
  --palette-grey-300: #b2bbc5;
  --palette-grey-400: #b7bfd9;
  --palette-grey-800: #45474d;
  --palette-grey-900: #2f3034;
  --palette-grey-1000: #212226;
  --palette-grey-1100: #18191d;
  --palette-grey-1200: #121317;
  --palette-blue-600: #3279f9;

  /* 圆角与间距（实测值） */
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 36px;
  --radius-pill: 9999px;

  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 36px;
  --space-2xl: 48px;

  /* 布局尺寸（实测值） */
  --nav-height: 7rem;              /* 双层顶栏总高度（112px） */
  --nav-height-banner: 9.5rem;     /* 开启顶部公告条时的总高度（152px） */
  --sidebar-width: 15.5rem;        /* 左侧栏宽度（248px，宽屏可扩展至 18.75rem） */
  --toc-width: 15rem;              /* 右侧 On this page 目录宽度 */
  --content-width: 52rem;          /* 正文阅读区最大宽度（可按需调至 56rem） */
  --wide-width: 72rem;             /* 首页/专题总览宽幅容器 */
}

/* 亮色模式 */
:root,
:root[data-theme="light"] {
  --bg-page: #ffffff;
  --bg-nav: #ffffff;
  --bg-sidebar: #ffffff;
  --bg-surface: #f8f9fc;
  --bg-surface-hover: #eff2f7;
  --bg-code-inline: #edeef3;
  --text-primary: #121317;
  --text-secondary: #45474d;
  --text-muted: #555962;
  --border-subtle: #e6eaf0;
  --border-strong: #cdd4dc;
  --accent: #3279f9;
  --accent-soft: #eff2f7;
  --accent-strong: #212226;
}

/* 暗色模式 */
:root[data-theme="dark"] {
  --bg-page: #121317;
  --bg-nav: #121317;
  --bg-sidebar: #18191d;
  --bg-surface: #1b1c20;
  --bg-surface-hover: #24262b;
  --bg-chip: #24262b;
  --bg-chip-hover: #2e3036;
  --bg-code-inline: #212226;
  --text-primary: #e8eaed;
  --text-secondary: #b2bbc5;
  --text-muted: #888c96;
  --border-subtle: rgba(230, 234, 240, 0.12);
  --border-strong: rgba(230, 234, 240, 0.32);
  --accent: #8ab4f8;
  --accent-brand: #3279f9;
  --accent-soft: rgba(50, 121, 249, 0.15);
  --accent-strong: #e6eaf0;
  --modal-shadow: 0 1px 2px rgba(0, 0, 0, 0.4),
                  0 16px 40px -8px rgba(0, 0, 0, 0.55),
                  0 40px 80px -24px rgba(0, 0, 0, 0.6);
}
```

### 2.2 字体体系（开源合规替换）
原站使用 `Google Sans Flex` / `Google Sans`，本项目必须替换为**无版权风险且中英混排表现优秀**的方案：
- **无衬线正文字体**：`"Plus Jakarta Sans", "Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, -apple-system, sans-serif`（建议优先使用系统字体或通过 `@fontsource-variable/plus-jakarta-sans` 自托管，不强依赖外部 CDN）。
- **等宽代码字体**：`ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace`。
- **正文字号与行高**：桌面端正文 `16px–17px`（原站 `--base-size: 17.5px`，中文环境建议 `16px`、行高 `1.75` 以保证长文排障记录的舒适度）；移动端 `15px`、行高 `1.7`。

### 2.3 页面切换动效
复刻原站的原生跨文档视图过渡：
```css
@view-transition {
  navigation: auto;
}
@media (prefers-reduced-motion: reduce) {
  @view-transition {
    navigation: none;
  }
}
```

---

## 3. 信息架构：文档站到博客站的 1:1 映射方案

文档站改造博客的核心是**消除“目录树与时间流冲突”的违和感**。具体映射如下：

| Antigravity Docs 原模块 | 博客改造后的对应模块 | 设计说明 |
| :--- | :--- | :--- |
| **顶部第一行（品牌 + 搜索框 + 按钮 + 主题/语言）** | **站点 Logo（`梦随乡兮`）+ `Ctrl+K` 搜索触发条 + GitHub/RSS 图标 + 明暗三态切换** | 去除非必要的 18 国语言切换器（若未来需要中英双语可预留插槽）；搜索框居中或偏左，显示 `搜索文章...` 与 `Ctrl K` 徽标。 |
| **顶部第二行（`Get started / Features / Commands / Learn / SDK`）** | **顶层频道导航：`首页` / `文章` / `系列` / `归档` / `标签` / `关于`** | 当前所在频道底部带高亮下划线；右侧可挂 `更新日志` 或 `RSS ↗` 轻量链接。 |
| **顶部可关闭公告条（`AnnouncementPill`）** | **置顶公告 / 最新重磅排障文横幅** | 可通过配置开关控制，带 `New` 胶囊标签与右侧关闭按钮（关闭状态写入 `sessionStorage`）。 |
| **文档首页 / `Learn` 卡片页** | **博客首页（无左侧栏，宽幅单栏 + 精选专题网格）** | **关键改造**：首页不显示文档左侧树。顶部为精简 Hero（站点名 + 一句话简介 + 2~3 个精选专题快捷卡片），下方为高信息密度文章流（标题、精炼摘要、日期、分类/标签胶囊、所属系列标识）。 |
| **文章详情页 — 左侧 Sidebar** | **智能上下文侧边栏（系列树 / 同类文章）** | **核心巧思**：<br>1. 若当前文章配置了 `series`（如“Windows 11 蓝屏排查”），左侧显示**该系列的完整章节树**（带当前项高亮）；<br>2. 若为独立单篇文章，左侧自动展示**同分类下的近期文章**，无缝承担“相关阅读”角色。<br>移动端折叠为顶部抽屉菜单。 |
| **文章详情页 — 右侧 `On this page`** | **常驻右侧文章大纲（TOC）** | 监听 `IntersectionObserver` 高亮当前阅读小节，支持平滑滚动；移动端折叠为顶栏下拉目录条。 |
| **正文标题区 `Copy Markdown / View Markdown`** | **保留该功能** | 标题下方左侧展示博客元信息（发布日期、更新日期、预估阅读时间、标签胶囊），右侧保留 `Copy Markdown`（一键复制原始 Markdown 源码，便于读者喂给 AI 或存本地笔记）与 `View Markdown`（打开 `/posts/<slug>.md` 纯文本端点）。 |

---

## 4. 核心交互组件规格

### 4.1 增强型全局搜索弹层（`Ctrl+K` / `Cmd+K`）
复刻 Antigravity 搜索弹层的视觉与交互层级：
- **底层索引**：使用 `pagefind`（构建后扫描 `dist/` 生成静态分片索引，支持中文分词）。
- **分类过滤胶囊（Filter Pills）**：弹层搜索框下方内置高频分类/标签快捷过滤条，例如：`全部`、`故障排查`、`Windows 11`、`服务器运维`、`Google & AI`、`自建服务`（由配置文件驱动，不写死）。
- **空状态面板**：未输入关键词时，展示「精选系列入口（2x2 卡片）」与「推荐搜索词（点击直接填入搜索）」。
- **键盘导航**：完整支持 `↑` / `↓` 切换高亮项、`Enter` 当前页跳转、`Ctrl/Cmd + Enter` 新标签页打开、`Esc` 关闭，并在弹层底部展示快捷键提示条。

### 4.2 正文 MDX / Markdown 增强组件
针对技术排障与运维文章高频场景，内置以下 4 类组件（视觉风格与原站一致）：
1. **多环境 / 多方案 `<Tabs>`**：支持同一篇文章内切换 `PowerShell / Bash`、`方案 A / 方案 B`，支持同组标签页状态同步（`syncKey`）。
2. **语义提示框 `<Callout>`**：支持 `note`（蓝）、`tip`（绿）、`caution`（橙）、`danger`（红）四种状态，适合标注「根因结论」「验证环境」「避坑警告」。
3. **代码块增强**：基于 Astro 内置 Shiki（或 Expressive Code），支持文件名标题栏、行高亮、diff 标记（`+` / `-`）与一键复制按钮。
4. **`Copy Markdown` 静态端点**：在构建时为每篇文章生成对应的纯文本 `.md` 路由（或内嵌压缩源文本），点击按钮即复制带 Frontmatter 或纯正文的 Markdown。

---

## 5. 数据模型（Astro Content Collections）

在 `src/content.config.ts` 中定义兼容现有博客迁移的 Schema，确保旧文章只需极少改动即可导入：

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default('折腾记录'),
    tags: z.array(z.string()).default([]),
    series: z.string().optional(),          // 所属系列名（有值时左侧栏自动切换为系列目录树）
    seriesOrder: z.number().optional(),     // 系列内排序权重
    draft: z.boolean().default(false),
    pinned: z.boolean().default(false),     // 是否在首页/公告条置顶
  }),
});

export const collections = { posts };
```

---

## 6. 建议目录结构

```text
├── astro.config.mjs          # Astro 配置（sitemap、mdx、shiki 主题、markdown 插件）
├── package.json
├── src/
│   ├── config/
│   │   └── site.ts           # 站点元数据、顶栏导航、公告条配置、搜索推荐词与分类胶囊
│   ├── content.config.ts     # Content Collections Schema
│   ├── content/
│   │   └── posts/            # 存放示例文章与迁移后的 Markdown/MDX
│   ├── layouts/
│   │   ├── BaseLayout.astro  # HTML 骨架、防闪烁主题脚本、双层 Header、搜索弹层、Footer
│   │   ├── ListLayout.astro  # 首页 / 列表 / 归档 / 标签 / 系列使用的宽幅无左侧栏布局
│   │   └── PostLayout.astro  # 文章详情页三栏布局（智能左侧栏 + 正文 + 右侧 TOC）
│   ├── components/
│   │   ├── Header.astro      # 双层导航 + 公告条 + 移动端抽屉触发器
│   │   ├── SearchModal.astro # Ctrl+K Pagefind 分类搜索弹层
│   │   ├── ThemeSelect.astro # Dark / Light / Auto 三态切换器
│   │   ├── PostSidebar.astro # 智能左侧栏（系列树 / 同分类文章）
│   │   ├── TableOfContents.astro # 右侧 On this page + 滚动高亮
│   │   ├── MarkdownActions.astro # Copy Markdown / View Markdown 按钮组
│   │   └── mdx/              # Tabs.astro、Callout.astro、CardGrid.astro
│   ├── pages/
│   │   ├── index.astro       # 博客首页（精选专题 + 最新文章流）
│   │   ├── posts/[...slug].astro      # 文章详情页
│   │   ├── posts/[...slug].md.ts      # 纯 Markdown 文本端点（供 View/Copy Markdown 使用）
│   │   ├── series/index.astro         # 系列专题总览
│   │   ├── archives/index.astro       # 按年份聚合的时间线归档
│   │   ├── tags/index.astro           # 标签云与筛选页
│   │   ├── tags/[tag].astro           # 单标签文章列表
│   │   ├── about.astro                # 关于页面
│   │   └── rss.xml.ts                 # RSS Feed
│   └── styles/
│       ├── tokens.css        # 第 2 节提取的明暗色板、圆角、间距、布局变量
│       ├── global.css        # 基础排版、View Transitions、滚动条与无障碍焦点样式
│       └── prose.css         # Markdown 正文排版（标题锚点、表格、代码块、引用块）
└── public/
    └── favicon.svg
```

---

## 7. 分阶段实施路线与验收标准（给执行 AI 的交付清单）

建议执行 AI 按以下三个阶段推进，每阶段完成后自检再进入下一阶段：

### Phase 1：工程底座与视觉设计系统
- **交付项**：初始化 Astro（TypeScript strict）工程；落地 `tokens.css`、`global.css`、`prose.css`；完成 `BaseLayout`、双层 `Header`、可关闭公告条、`ThemeSelect`（Dark/Light/Auto 无闪烁）与响应式移动端抽屉。
- **验收标准**：
  - 桌面端（1440px）与移动端（390px）切换明暗主题时，背景色、边框色、文字对比度均与第 2 节色值一致，无 FOUC 闪烁。
  - `npx astro check` 与 `npm run build` 均 0 报错通过。

### Phase 2：博客路由与三栏阅读体验
- **交付项**：配置 `content.config.ts` 并写入 3~4 篇覆盖不同场景的测试文章（包含 2 篇同系列文章 + 1 篇独立长文，覆盖代码块、表格、`<Tabs>`、`<Callout>`）；实现首页、文章详情三栏页（智能左侧栏 + 右侧 TOC 滚动高亮 + 上/下一篇）、系列页、归档页、标签页、关于页与 `/rss.xml`。
- **验收标准**：
  - 同系列文章左侧正确渲染系列章节树，独立文章左侧正确回退为同分类文章列表。
  - 右侧 TOC 随滚动准确高亮当前小节；点击锚点跳转不被 `7rem` 固定顶栏遮挡（正确设置 `scroll-margin-top`）。
  - `/rss.xml` 输出合法 XML。

### Phase 3：增强搜索与 Markdown 工具闭环
- **交付项**：集成 `pagefind` 构建脚本（`astro build && npx pagefind --site dist`），完成 `Ctrl+K` 分类搜索弹层（含分类胶囊过滤与完整键盘导航）；实现 `/posts/[...slug].md` 端点与标题区 `Copy Markdown / View Markdown` 按钮。
- **验收标准**：
  - 生产构建预览（`npm run preview`）下，按 `Ctrl+K` 可弹出搜索框，中文关键词能命中文章，点击分类胶囊可准确过滤结果，键盘 `↑/↓/Enter/Esc` 全部可用。
  - 点击 `Copy Markdown` 能成功复制文章原始 Markdown 文本并给出视觉成功反馈。

---

## 8. 交给执行 AI 时的协作要求

1. **评估优先**：执行 AI 读完本规范后，若发现当前本地目录非空或用户提供了旧博客仓库路径，**必须先做只读体检**，核对旧文章的 Frontmatter 字段名、路由结构（如 `/posts/xxx` vs `/blog/xxx`）及现有图片资源路径，确认兼容策略后再动代码。
2. **实测汇报**：每个阶段完成后，汇报实际执行的命令（`astro check`、`npm run build`、`pagefind` 输出索引条数）与页面实测结果，**暂不自动执行 `git commit` / `git push`**，待人工验收后再提交。
