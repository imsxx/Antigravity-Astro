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
  title: 'Antigravity Astro Theme',
  shortTitle: 'Antigravity Blog',
  description:
    '一套基于 Astro 7 的开源博客主题，融合 Antigravity 首页视觉、杂志型博客列表与单栏沉浸阅读、超宽屏悬浮目录、时间线归档与静态全文搜索。',
  author: 'Your Name',
  lang: 'zh-CN',
  siteUrl: 'https://example.com',
  base: '/',
  logo: '',
  githubUrl: 'https://github.com/imsxx/Antigravity-Astro-Theme',
  rssTitle: 'Antigravity Astro Theme RSS',
  hero: {
    eyebrow: 'Antigravity',
    title: '轻盈克制的现代 Astro 博客主题',
    description:
      '融合杂志型双列博客列表、1000px 单栏沉浸阅读、超宽屏透明悬浮目录、时间线归档与 Pagefind 全文检索，适合技术博客、深度长文与系列专题。',
  },
  announcement: {
    enabled: true,
    id: 'v1-1-release',
    badge: 'v1.1',
    text: 'Antigravity-Astro-Theme v1.1 发布：博客列表与详情页全面升级为杂志型布局，支持超宽屏悬浮目录与统一封面兜底',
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
    pageSize: 8,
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
