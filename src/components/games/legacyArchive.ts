import { LEGACY_GAMES } from '../../config/games.ts';
import { BLOG_POSTS } from '../../content/posts.ts';
import { escapeHtml } from '../../utils/dom.ts';

export function initLegacyArchive(mount: HTMLElement): void {
  const projectCardsHtml = LEGACY_GAMES.map((proj) => {
    const targetAttrs = proj.isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `
      <article class="steel-card">
        <span class="steel-card__kicker">${escapeHtml(proj.era)} · ${escapeHtml(proj.stack)}</span>
        <h3 class="steel-card__title">${escapeHtml(proj.name)}</h3>
        <p class="steel-card__body">${escapeHtml(proj.summary)}</p>
        <div style="margin-top: auto; padding-top: 0.35rem;">
          <a class="devlog-read-link" href="${escapeHtml(proj.linkHref)}"${targetAttrs}>
            ${escapeHtml(proj.linkLabel)}
          </a>
        </div>
      </article>
    `;
  }).join('');

  const archivePosts = BLOG_POSTS.filter((post) =>
    post.tags.includes('AI Psychology Archive')
  );

  const postsListHtml = archivePosts
    .map(
      (post) => `
      <article class="steel-card">
        <span class="steel-card__kicker">${escapeHtml(post.formattedDate)} · ${escapeHtml(post.readTime)}</span>
        <h4 class="steel-card__title">
          <a href="#/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a>
        </h4>
        <p class="steel-card__body">${escapeHtml(post.summary)}</p>
        <div style="margin-top: auto; padding-top: 0.35rem;">
          <a class="devlog-read-link" href="#/blog/${escapeHtml(post.slug)}">
            Read Archived Post →
          </a>
        </div>
      </article>
    `
    )
    .join('');

  mount.innerHTML = `
    <div class="grid-2">
      ${projectCardsHtml}
    </div>

    <div style="margin-top: 1.25rem;">
      <div class="blog-toolbar">
        <div>
          <span class="eyebrow">2016 ARCHIVE</span>
          <h3 class="archetypes-title">AI Psychology Blog</h3>
        </div>
        <a class="btn btn--secondary btn--sm" href="#/realms/tiberian">
          Tiberian Encyclopedia →
        </a>
      </div>
      <div class="grid-2">
        ${postsListHtml}
      </div>
    </div>
  `;
}
