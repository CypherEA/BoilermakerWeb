import { parseMarkdownPost } from '../utils/markdown.ts';

export interface TiberianEntry {
  readonly slug: string;
  readonly filename: string;
  readonly group: string;
  readonly title: string;
  readonly author: string;
  readonly tags: readonly string[];
  readonly summary: string;
  readonly readTime: string;
  readonly html: string;
}

const rawTiberianModules = import.meta.glob('./tiberian/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function deriveGroupAndSlug(filePath: string): {
  slug: string;
  filename: string;
  group: string;
} {
  const filename = filePath.split('/').pop() ?? filePath;
  const withoutExt = filename.replace(/\.md$/i, '');
  const slug = withoutExt.replace(/^\d{2}-/, '');

  let group = 'Tiberian Fictionverse';
  if (filename.startsWith('01-')) group = '01 · Portfolio Origin';
  else if (filename.startsWith('02-')) group = '02 · Canon of C&C';
  else if (filename.startsWith('03-')) group = '03 · Tiberium Parchments';
  else if (filename.startsWith('04-')) group = '04 · Mobility Doctrine';

  return { slug, filename, group };
}

export const TIBERIAN_ENTRIES: readonly TiberianEntry[] = Object.entries(rawTiberianModules)
  .map(([path, raw]) => {
    const { slug, filename, group } = deriveGroupAndSlug(path);
    const parsed = parseMarkdownPost(raw);
    return {
      slug,
      filename,
      group,
      title: parsed.meta.title,
      author: parsed.meta.author,
      tags: parsed.meta.tags,
      summary: parsed.meta.summary,
      readTime: parsed.readTime,
      html: parsed.html,
    };
  })
  .sort((a, b) => a.filename.localeCompare(b.filename));

export function getTiberianEntryBySlug(slug: string): TiberianEntry | undefined {
  return TIBERIAN_ENTRIES.find((entry) => entry.slug === slug);
}
