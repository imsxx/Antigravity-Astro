import type { APIRoute } from 'astro';
import {
  formatDate,
  getChronologicalPosts,
  getPostDate,
  getPostSeriesOrder,
  getPostSlug,
  getPostSummary,
  getPostUpdatedDate,
} from '../../utils/posts';

export async function getStaticPaths() {
  const posts = await getChronologicalPosts();
  return posts.map((post) => ({
    params: { slug: getPostSlug(post) },
    props: { post },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const { post } = props as { post: Awaited<ReturnType<typeof getChronologicalPosts>>[number] };
  const summary = getPostSummary(post);
  const updated = getPostUpdatedDate(post);
  const seriesOrder = getPostSeriesOrder(post);
  const quote = (value: string) => JSON.stringify(value);
  const tags = post.data.tags.map(quote).join(', ');

  const frontmatter = [
    '---',
    `title: ${quote(post.data.title)}`,
    summary ? `summary: ${quote(summary)}` : null,
    `date: ${formatDate(getPostDate(post))}`,
    updated ? `updated: ${formatDate(updated)}` : null,
    post.data.category ? `category: ${quote(post.data.category)}` : null,
    `tags: [${tags}]`,
    post.data.series ? `series: ${quote(post.data.series)}` : null,
    seriesOrder !== undefined ? `series_order: ${seriesOrder}` : null,
    '---',
    '',
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  return new Response(`${frontmatter}${post.body || ''}`, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
