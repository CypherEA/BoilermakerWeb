import { parseMarkdownPost } from '../utils/markdown.ts';

export interface BlogPost {
  readonly slug: string;
  readonly filename: string;
  readonly title: string;
  readonly date: string;
  readonly formattedDate: string;
  readonly author: string;
  readonly tags: readonly string[];
  readonly summary: string;
  readonly banner: string;
  readonly readTime: string;
  readonly html: string;
}

const rawPostModules = import.meta.glob('./posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function deriveSlug(filePath: string): { slug: string; filename: string } {
  const filename = filePath.split('/').pop() ?? filePath;
  const withoutExt = filename.replace(/\.md$/i, '');
  const slug = withoutExt.replace(/^\d{4}-\d{2}-\d{2}-/, '');
  return { slug, filename };
}

function formatDisplayDate(isoDate: string): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const dateObj = new Date(Date.UTC(year, month, day));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dateObj);
}

export const BLOG_POSTS: readonly BlogPost[] = Object.entries(rawPostModules)
  .map(([path, raw]) => {
    const { slug, filename } = deriveSlug(path);
    const parsed = parseMarkdownPost(raw);
    return {
      slug,
      filename,
      title: parsed.meta.title,
      date: parsed.meta.date,
      formattedDate: formatDisplayDate(parsed.meta.date),
      author: parsed.meta.author,
      tags: parsed.meta.tags,
      summary: parsed.meta.summary,
      banner: parsed.meta.banner,
      readTime: parsed.readTime,
      html: parsed.html,
    };
  })
  .sort((a, b) => {
    const dateCmp = b.date.localeCompare(a.date);
    if (dateCmp !== 0) return dateCmp;
    return b.filename.localeCompare(a.filename);
  });

export function getAllBlogTags(): readonly string[] {
  const unique = new Set<string>();
  for (const post of BLOG_POSTS) {
    for (const tag of post.tags) {
      unique.add(tag);
    }
  }
  return Array.from(unique);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
