import { escapeHtml } from './dom.ts';

export interface ParsedFrontmatter {
  readonly title: string;
  readonly date: string;
  readonly author: string;
  readonly tags: readonly string[];
  readonly summary: string;
  readonly banner: string;
  readonly sourceNote: string;
}

export interface ParsedMarkdownDocument {
  readonly meta: ParsedFrontmatter;
  readonly body: string;
  readonly html: string;
  readonly readTime: string;
}

const SAFE_URL_PROTOCOLS = /^(https?:\/\/|\.\/|\/|#)/i;

function sanitizeUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!SAFE_URL_PROTOCOLS.test(trimmed)) return null;
  return trimmed;
}

function buildFigureHtml(src: string, escapedAlt: string): string {
  const escapedSrc = escapeHtml(src);
  const captionHtml = escapedAlt
    ? `<figcaption class="md-figure__caption">${escapedAlt}</figcaption>`
    : '';
  const ariaLabel = escapedAlt ? `Expand image: ${escapedAlt}` : 'Expand image';
  return `<figure class="md-figure"><button type="button" class="md-figure__zoom" data-lightbox-src="${escapedSrc}" data-lightbox-alt="${escapedAlt}" aria-label="${ariaLabel}"><img src="${escapedSrc}" alt="${escapedAlt}" loading="lazy" /><span class="md-figure__badge" aria-hidden="true">[+] ZOOM // FULL RES</span></button>${captionHtml}</figure>`;
}

function formatInlineMarkdown(raw: string): string {
  const escaped = escapeHtml(raw);
  const withImages = escaped.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    (_match, alt: string, url: string) => {
      const safe = sanitizeUrl(url);
      if (!safe) return alt;
      return `<img class="md-inline-img" src="${escapeHtml(safe)}" alt="${alt.trim()}" loading="lazy" />`;
    }
  );

  const withLinks = withImages.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_match, label: string, url: string) => {
      const safe = sanitizeUrl(url);
      if (!safe) return label;
      const isExternal = /^https?:\/\//i.test(safe);
      const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${escapeHtml(safe)}"${targetAttrs}>${label}</a>`;
    }
  );

  return withLinks
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

export function renderMarkdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const blocks: string[] = [];
  let idx = 0;

  while (idx < lines.length) {
    const line = lines[idx];
    const trimmed = line.trim();

    if (trimmed.length === 0) {
      idx++;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const codeLines: string[] = [];
      idx++;
      while (idx < lines.length && !lines[idx].trim().startsWith('```')) {
        codeLines.push(lines[idx]);
        idx++;
      }
      if (idx < lines.length) idx++;
      blocks.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      blocks.push('<hr />');
      idx++;
      continue;
    }

    const imageMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageMatch) {
      const safe = sanitizeUrl(imageMatch[2]);
      if (safe) {
        blocks.push(buildFigureHtml(safe, escapeHtml(imageMatch[1].trim())));
      }
      idx++;
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = Math.min(4, Math.max(2, headingMatch[1].length + 1));
      blocks.push(`<h${level}>${formatInlineMarkdown(headingMatch[2])}</h${level}>`);
      idx++;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (idx < lines.length && lines[idx].trim().startsWith('>')) {
        quoteLines.push(lines[idx].trim().replace(/^>\s?/, ''));
        idx++;
      }
      blocks.push(`<blockquote><p>${formatInlineMarkdown(quoteLines.join(' '))}</p></blockquote>`);
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (idx < lines.length && /^[-*]\s+/.test(lines[idx].trim())) {
        items.push(`<li>${formatInlineMarkdown(lines[idx].trim().replace(/^[-*]\s+/, ''))}</li>`);
        idx++;
      }
      blocks.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (idx < lines.length && /^\d+\.\s+/.test(lines[idx].trim())) {
        items.push(`<li>${formatInlineMarkdown(lines[idx].trim().replace(/^\d+\.\s+/, ''))}</li>`);
        idx++;
      }
      blocks.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    const paragraphLines: string[] = [];
    while (idx < lines.length) {
      const nextTrimmed = lines[idx].trim();
      if (
        nextTrimmed.length === 0 ||
        nextTrimmed.startsWith('```') ||
        /^---+$/.test(nextTrimmed) ||
        /^!\[([^\]]*)\]\(([^)]+)\)$/.test(nextTrimmed) ||
        /^(#{1,4})\s+/.test(nextTrimmed) ||
        nextTrimmed.startsWith('>') ||
        /^[-*]\s+/.test(nextTrimmed) ||
        /^\d+\.\s+/.test(nextTrimmed)
      ) {
        break;
      }
      paragraphLines.push(nextTrimmed);
      idx++;
    }
    blocks.push(`<p>${formatInlineMarkdown(paragraphLines.join(' '))}</p>`);
  }

  return blocks.join('\n');
}

export function estimateReadTime(body: string): string {
  const words = body
    .replace(/[#>*_`[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length;
  const minutes = Math.max(1, Math.ceil(words / 190));
  return `${minutes} min read`;
}

export function parseMarkdownPost(raw: string): ParsedMarkdownDocument {
  const normalized = raw.replace(/\r\n?/g, '\n');
  const frontmatterMatch = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);

  const fields: Record<string, string> = {};
  let body = normalized;

  if (frontmatterMatch) {
    const headerLines = frontmatterMatch[1].split('\n');
    body = frontmatterMatch[2].trim();

    for (const line of headerLines) {
      const sepIdx = line.indexOf(':');
      if (sepIdx <= 0) continue;
      const key = line.slice(0, sepIdx).trim().toLowerCase();
      let val = line.slice(sepIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      fields[key] = val;
    }
  }

  const tags = (fields.tags ?? '')
    .split(',')
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0);

  return {
    meta: {
      title: fields.title || 'Untitled Entry',
      date: fields.date || '2026-11-26',
      author: fields.author || 'Mark "Cypher" Kotlyar',
      tags,
      summary: fields.summary || '',
      banner: fields.banner || '',
      sourceNote: fields.sourcenote || '',
    },
    body,
    html: renderMarkdownToHtml(body),
    readTime: estimateReadTime(body),
  };
}
