// Nelson's own blog posts, newest first. Only add text Nelson wrote or supplied;
// never draft articles on his behalf.

export type Post = {
  /** URL segment: /blog/<slug> */
  slug: string;
  title: string;
  /** e.g. "12 Oct 2026" */
  date: string;
  /** one or two sentences shown on the blog list */
  summary: string;
  /** paragraphs, in order */
  body: string[];
  /** where the piece first appeared, if anywhere (e.g. a LinkedIn article) */
  originalUrl?: string;
};

export const posts: Post[] = [];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
