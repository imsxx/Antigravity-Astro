export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface AnnouncementConfig {
  enabled: boolean;
  id: string;
  badge: string;
  text: string;
  linkText: string;
  href: string;
}

export interface FeaturedCard {
  badge: string;
  title: string;
  description: string;
  href: string;
}

export interface SiteConfig {
  title: string;
  shortTitle: string;
  description: string;
  author: string;
  lang: string;
  siteUrl: string;
  base: string;
  logo?: string;
  githubUrl: string;
  rssTitle: string;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  announcement: AnnouncementConfig;
  nav: NavLink[];
  navRight: NavLink[];
  featuredCards: FeaturedCard[];
  search: {
    placeholder: string;
    filters: string[];
    quickKeywords: string[];
    exploreCards: {
      title: string;
      description: string;
      href: string;
    }[];
  };
  home: {
    recentPostsCount: number;
  };
  pagination: {
    pageSize: number;
  };
  features: {
    katex: boolean;
    lightbox: boolean;
    copyMarkdown: boolean;
  };
  comments: {
    enabled: boolean;
    provider: 'giscus' | '';
    giscus: {
      repo: string;
      repoId: string;
      category: string;
      categoryId: string;
      mapping: string;
      strict: string;
      reactionsEnabled: string;
      emitMetadata: string;
      inputPosition: string;
      theme: string;
      lang: string;
    };
  };
  analytics: {
    provider: '' | 'umami' | 'google' | 'clarity';
    umami: {
      id: string;
      src: string;
      domains: string;
    };
    google: {
      id: string;
    };
    clarity: {
      id: string;
    };
  };
}

export const siteConfig: SiteConfig = {
  title: 'Antigravity Astro',
  shortTitle: 'Antigravity Blog',
  description:
    '一套基于 Astro 7 的开源技术博客主题，提供高信息密度排版、三栏文档阅读、静态全文搜索与完善的写作增强能力。',
  author: 'Your Name',
  lang: 'zh-CN',
  siteUrl: 'https://example.com',
  base: '/',
  logo: '',
  githubUrl: '',
  rssTitle: 'Antigravity Astro RSS',
  hero: {
    eyebrow: 'Astro Blog Theme',
    title: '文档级阅读体验的现代技术博客',
    description:
      '采用克制、高信息密度的设计系统，内置双层导航、分类检索、三栏阅读、系列目录与 Markdown 复制工具，适合技术笔记、排障记录和系列专题。',
  },
  announcement: {
    enabled: true,
    id: 'v1-release',
    badge: 'New',
    text: 'Antigravity-Astro v1.0 开源发布：文档级三栏阅读 + 分类搜索 + Copy Markdown',
    linkText: '查看使用指南',
    href: '/posts/theme-guide/',
  },
  nav: [
    { label: '首页', href: '/' },
    { label: '文章', href: '/posts/' },
    { label: '系列', href: '/series/' },
    { label: '归档', href: '/archives/' },
    { label: '标签', href: '/tags/' },
    { label: '关于', href: '/about/' },
  ],
  navRight: [{ label: 'RSS', href: '/rss.xml' }],
  featuredCards: [
    {
      badge: 'Guide',
      title: '从零配置这套主题',
      description: '了解双层导航、明暗色板、Pagefind 搜索与 Frontmatter 规范。',
      href: '/posts/theme-guide/',
    },
    {
      badge: 'Series',
      title: '系统排障实战系列',
      description: '体验文章页自动切换为系列章节树的文档级阅读流。',
      href: '/posts/windows-bsod-part-1/',
    },
    {
      badge: 'MDX',
      title: '内置 Tabs 与 Callout',
      description: '在技术长文中优雅切换多平台命令、标注根因结论与避坑提示。',
      href: '/posts/docker-compose-ops-playbook/',
    },
  ],
  search: {
    placeholder: '搜索文章、系列或标签...',
    filters: [],
    quickKeywords: ['蓝屏', 'Pagefind', 'Tabs', 'Markdown', 'Docker'],
    exploreCards: [
      {
        title: '主题快速上手',
        description: '5 分钟完成站点配置、导航定制与文章迁移',
        href: '/posts/theme-guide/',
      },
      {
        title: '系列专题总览',
        description: '以文档目录树形式连贯阅读成体系的长文',
        href: '/series/',
      },
      {
        title: '时间线归档',
        description: '按年份快速回溯所有技术文章与排障记录',
        href: '/archives/',
      },
      {
        title: '按标签检索',
        description: '通过高频技术关键词直达对应内容',
        href: '/tags/',
      },
    ],
  },
  home: {
    recentPostsCount: 8,
  },
  pagination: {
    pageSize: 10,
  },
  features: {
    katex: true,
    lightbox: true,
    copyMarkdown: true,
  },
  comments: {
    enabled: false,
    provider: 'giscus',
    giscus: {
      repo: '',
      repoId: '',
      category: '',
      categoryId: '',
      mapping: 'pathname',
      strict: '0',
      reactionsEnabled: '1',
      emitMetadata: '0',
      inputPosition: 'bottom',
      theme: 'preferred_color_scheme',
      lang: 'zh-CN',
    },
  },
  analytics: {
    provider: '',
    umami: {
      id: '',
      src: '',
      domains: '',
    },
    google: {
      id: '',
    },
    clarity: {
      id: '',
    },
  },
};

export const SITE = siteConfig;
export const ANNOUNCEMENT = siteConfig.announcement;
export const TOP_NAV = siteConfig.nav;
export const TOP_NAV_RIGHT = siteConfig.navRight;
export const SEARCH_CONFIG = siteConfig.search;
export const FEATURED_CARDS = siteConfig.featuredCards;
