// src/utils/posts.ts
import type { CollectionEntry } from 'astro:content';

export type InfoPost = CollectionEntry<'info'>;

export function isPostPublished(post: InfoPost, now: Date = new Date()): boolean {
  if (post.data.draft) return false;
  const publishTime = Date.parse(post.data.pubDate);
  if (Number.isNaN(publishTime)) return false;
  return publishTime <= now.getTime();
}

export function getPublishedInfoPosts(posts: InfoPost[], now: Date = new Date()): InfoPost[] {
  return posts
    .filter((post) => isPostPublished(post, now))
    .sort((a, b) => Date.parse(b.data.pubDate) - Date.parse(a.data.pubDate));
}
