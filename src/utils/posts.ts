import { getCollection, type CollectionEntry } from 'astro:content';
import { slugifyTag, withBase } from './url';

export type BlogPost = CollectionEntry<'posts'>;

export function getPostDate(post: BlogPost): Date {
  return post.data.date ?? post.data.pubDate!;
}

export function getPostUpdatedDate(post: BlogPost): Date | undefined {
  return post.data.updated ?? post.data.updatedDate;
}

export function getPostSummary(post: BlogPost): string {
  return post.data.summary ?? post.data.description ?? '';
}

export function getPostSeriesOrder(post: BlogPost): number | undefined {
  return post.data.series_order ?? post.data.seriesOrder;
}

export function resolveToggle(
  flag: boolean | { enabled: boolean } | undefined,
  fallback: boolean,
): boolean {
  if (typeof flag === 'boolean') return flag;
  if (flag && typeof flag === 'object') return flag.enabled;
  return fallback;
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => {
    if (a.data.pinned !== b.data.pinned) {
      return a.data.pinned ? -1 : 1;
    }
    return getPostDate(b).valueOf() - getPostDate(a).valueOf();
  });
}

export async function getChronologicalPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => getPostDate(b).valueOf() - getPostDate(a).valueOf());
}

export function getPostSlug(post: BlogPost): string {
  return post.id.replace(/\.(md|mdx)$/i, '');
}

export function getPostUrl(post: BlogPost): string {
  return withBase(`/posts/${getPostSlug(post)}/`);
}

export function estimateReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const cleaned = body.replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ');
  const cjkChars = (cleaned.match(/[\u3400-\u9fff]/g) || []).length;
  const latinWords = (cleaned.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9_]+/g) || [])
    .length;
  return Math.max(1, Math.ceil(cjkChars / 380 + latinWords / 220));
}

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDateCN(date: Date): string {
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

export function getSeriesPosts(allPosts: BlogPost[], seriesName: string): BlogPost[] {
  return allPosts
    .filter((post) => post.data.series === seriesName)
    .sort((a, b) => {
      const orderA = getPostSeriesOrder(a) ?? 9999;
      const orderB = getPostSeriesOrder(b) ?? 9999;
      if (orderA !== orderB) return orderA - orderB;
      return getPostDate(a).valueOf() - getPostDate(b).valueOf();
    });
}

export function getAllSeriesMap(allPosts: BlogPost[]): Map<string, BlogPost[]> {
  const map = new Map<string, BlogPost[]>();
  for (const post of allPosts) {
    if (!post.data.series) continue;
    const list = map.get(post.data.series) ?? [];
    list.push(post);
    map.set(post.data.series, list);
  }
  for (const [key, list] of map.entries()) {
    list.sort((a, b) => {
      const orderA = getPostSeriesOrder(a) ?? 9999;
      const orderB = getPostSeriesOrder(b) ?? 9999;
      if (orderA !== orderB) return orderA - orderB;
      return getPostDate(a).valueOf() - getPostDate(b).valueOf();
    });
    map.set(key, list);
  }
  return map;
}

function sortByNewest(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => getPostDate(b).valueOf() - getPostDate(a).valueOf());
}

export function getRelatedPosts(
  allPosts: BlogPost[],
  current: BlogPost,
  limit = 10,
): { label: string; posts: BlogPost[] } {
  const currentSlug = getPostSlug(current);
  const others = allPosts.filter((post) => getPostSlug(post) !== currentSlug);

  if (current.data.category) {
    const sameCategoryPosts = sortByNewest(
      others.filter((post) => post.data.category === current.data.category),
    );
    if (sameCategoryPosts.length > 0) {
      return {
        label: `同分类：${current.data.category}`,
        posts: [current, ...sameCategoryPosts].slice(0, limit),
      };
    }
  }

  if (current.data.tags.length > 0) {
    const currentTags = new Set(current.data.tags);
    const ranked = others
      .map((post) => ({
        post,
        score: post.data.tags.reduce((total, tag) => total + (currentTags.has(tag) ? 1 : 0), 0),
      }))
      .filter(({ score }) => score > 0)
      .sort(
        (a, b) =>
          b.score - a.score || getPostDate(b.post).valueOf() - getPostDate(a.post).valueOf(),
      );

    if (ranked.length > 0) {
      return {
        label: '相关文章',
        posts: [current, ...ranked.map(({ post }) => post)].slice(0, limit),
      };
    }
  }

  return {
    label: '近期文章',
    posts: [current, ...sortByNewest(others)].slice(0, limit),
  };
}

export function getAllTagsMap(
  allPosts: BlogPost[],
): { slug: string; name: string; posts: BlogPost[] }[] {
  const grouped = new Map<string, { slug: string; name: string; posts: BlogPost[] }>();

  for (const post of allPosts) {
    for (const tag of post.data.tags) {
      const slug = slugifyTag(tag);
      const group = grouped.get(slug);
      if (group) {
        if (!group.posts.some((item) => getPostSlug(item) === getPostSlug(post))) {
          group.posts.push(post);
        }
      } else {
        grouped.set(slug, { slug, name: tag, posts: [post] });
      }
    }
  }

  return [...grouped.values()].sort(
    (a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, 'zh-CN'),
  );
}
