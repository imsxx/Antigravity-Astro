import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { siteConfig } from './src/config/site';
import rehypeAlert from './src/lib/rehype/alert';
import rehypeBaseLinks from './src/lib/rehype/base-links';
import rehypeCodeBlockShell from './src/lib/rehype/code-block';
import rehypeHeadingAnchors from './src/lib/rehype/heading-anchor';
import rehypeImageFigure from './src/lib/rehype/image-figure';
import remarkDisplayMath from './src/lib/remark/display-math';

export default defineConfig({
  site: siteConfig.siteUrl,
  base: siteConfig.base,
  integrations: [mdx(), sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [
        ...(siteConfig.features.katex ? [remarkMath, remarkDisplayMath] : []),
      ] as never[],
      rehypePlugins: [
        ...(siteConfig.features.katex
          ? [[rehypeKatex, { throwOnError: false, errorColor: '#cc0000' }]]
          : []),
        rehypeAlert,
        rehypeHeadingAnchors,
        rehypeCodeBlockShell,
        rehypeImageFigure,
        rehypeBaseLinks,
      ] as never[],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-default',
      },
      defaultColor: false,
      wrap: false,
    },
  },
});
