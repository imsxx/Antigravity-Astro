import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { siteConfig } from '../config/site';
import { getChronologicalPosts, getPostDate, getPostSummary, getPostUrl } from '../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getChronologicalPosts();
  return rss({
    title: siteConfig.rssTitle,
    description: siteConfig.description,
    site: context.site || siteConfig.siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: getPostDate(post),
      description: getPostSummary(post),
      link: getPostUrl(post),
      categories: [post.data.category, ...post.data.tags].filter((category): category is string =>
        Boolean(category),
      ),
    })),
    customData: `<language>${siteConfig.lang}</language>`,
  });
}
