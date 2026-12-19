import type { APIRoute } from 'astro';
import { getChronologicalPosts, getPostSummary, getPostUrl } from '../utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getChronologicalPosts();
  const payload = posts.map((post) => ({
    title: post.data.title,
    description: getPostSummary(post),
    url: getPostUrl(post),
    category: post.data.category ?? '',
    tags: post.data.tags,
    series: post.data.series ?? '',
    body: (post.body || '').replace(/```[\s\S]*?```/g, ' ').slice(0, 1200),
  }));

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
