---
title: 关于
summary: 了解 Antigravity-Astro 的设计目标、核心能力与开源说明。
date: 2026-12-19
links:
  - name: 主题使用指南
    url: /posts/theme-guide/
    description: 配置站点、迁移内容并启用搜索、公式、评论与分析能力。
    icon: G
  - name: 系列专题
    url: /series/
    description: 按章节顺序阅读成体系的技术文章。
    icon: S
  - name: RSS 订阅
    url: /rss.xml
    description: 使用任意阅读器订阅最新文章。
    icon: R
---

# 关于本站与主题

**Antigravity-Astro** 是一套基于 Astro 7 构建的 MIT 开源技术博客主题。它采用克制、高信息密度的视觉系统，面向排障笔记、系统调优、服务器运维与系列专栏等长文写作场景。

## 阅读体验

文章页采用三栏文档式布局：左侧根据内容自动展示系列章节树或相关文章，中间提供高可读正文，右侧提供当前页面目录。窄屏设备会把上下文导航与目录折叠到正文上方，避免移动端横向挤压。

## 核心能力

- Markdown 与 MDX 内容集合，兼容 `date` / `pubDate`、`summary` / `description` 等常见 Frontmatter 写法。
- Pagefind 静态全文检索、分类与标签过滤，以及构建时生成的降级搜索索引。
- 代码块复制、Markdown 原文复制、KaTeX 数学公式、图片标题与无依赖 Lightbox。
- Giscus 评论、Umami / Google Analytics / Microsoft Clarity 分析与 RSS 输出。
- 明暗主题切换、系统主题跟随，以及首屏绘制前完成状态初始化。

## 开源说明

本主题以 MIT 协议开源。项目仅使用开源字体与自绘界面元素，不包含第三方品牌商标、Logo 或私有字体资源。你可以在 `src/config/site.ts` 与 `src/content/` 中替换全部站点内容。
