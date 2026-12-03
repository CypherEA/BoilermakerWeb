import {
  BLOG_POSTS,
  getAllBlogTags,
  getBlogPostBySlug,
  type BlogPost,
} from '../content/posts.ts';
import { renderCoffeeLink } from '../utils/coffee.ts';
import { escapeHtml } from '../utils/dom.ts';

const ALL_TAG = 'All';

export function renderBlogView(mount: HTMLElement, requestedSlug: string): void {
  let activeTag = ALL_TAG;
  let activePost: BlogPost =
    (requestedSlug ? getBlogPostBySlug(requestedSlug) : undefined) ?? BLOG_POSTS[0];

  const render = (): void => {
    const tags = [ALL_TAG, ...getAllBlogTags()];
    const filtered =
      activeTag === ALL_TAG
        ? BLOG_POSTS
        : BLOG_POSTS.filter((p) => p.tags.includes(activeTag));

    if (!filtered.some((p) => p.slug === activePost.slug) && filtered.length > 0) {
      activePost = filtered[0];
    }

    const filtersHtml = tags
      .map((tag) => {
        const count =
          tag === ALL_TAG
            ? BLOG_POSTS.length
            : BLOG_POSTS.filter((p) => p.tags.includes(tag)).length;
        return `
          <button
            type="button"
            class="filter-pill"
            data-blog-tag="${escapeHtml(tag)}"
            aria-pressed="${tag === activeTag ? 'true' : 'false'}"
          >${escapeHtml(tag)} (${count})</button>
        `;
      })
      .join('');

    const sidebarHtml = filtered
      .map(
        (post) => `
        <button
          type="button"
          class="master-item-btn"
          data-blog-slug="${escapeHtml(post.slug)}"
          aria-current="${post.slug === activePost.slug ? 'true' : 'false'}"
        >
          <span class="master-item-btn__kicker">${escapeHtml(post.formattedDate)} · ${escapeHtml(post.readTime)}</span>
          <span class="master-item-btn__title">${escapeHtml(post.title)}</span>
        </button>
      `
      )
      .join('');

    const tagsHtml = activePost.tags
      .map((t) => `<span class="devlog-tag">${escapeHtml(t)}</span>`)
      .join('');

    mount.innerHTML = `
      <section class="spa-view-enter" aria-label="Blog and AI Psychology Archive">
        <div class="spa-header-bar">
          <div>
            <h1 class="spa-header-bar__title">Journal &amp; Archive</h1>
            <p class="spa-header-bar__sub">
              Devlogs, old essays, and things I needed to write down.
            </p>
          </div>
          <span class="blog-count">${filtered.length} ${filtered.length === 1 ? 'post' : 'posts'}</span>
        </div>

        <div class="spa-subtabs" role="group" aria-label="Filter posts by tag">
          ${filtersHtml}
        </div>

        <div class="master-detail">
          <aside class="master-sidebar" aria-label="Blog posts">
            ${sidebarHtml}
          </aside>

          <article class="detail-pane" id="blog-detail-pane">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.5rem;">
              <div class="devlog-tags">${tagsHtml}</div>
            </div>
            <h2 class="detail-pane__title">${escapeHtml(activePost.title)}</h2>
            <div class="detail-pane__meta">
              <time datetime="${escapeHtml(activePost.date)}">${escapeHtml(activePost.formattedDate)}</time>
              <span>·</span>
              <span>${escapeHtml(activePost.readTime)}</span>
              <span>·</span>
              <span>By ${escapeHtml(activePost.author)}</span>
            </div>
            <div class="blog-prose">
              ${activePost.html}
            </div>
            <div class="blog-coffee-strip">
              <span>Enjoyed the read? One guy and a laptop — a coffee helps.</span>
              ${renderCoffeeLink('Buy Me a Coffee', 'btn btn--coffee btn--sm')}
            </div>
          </article>
        </div>
      </section>
    `;

    const tagBtns = Array.from(mount.querySelectorAll<HTMLButtonElement>('[data-blog-tag]'));
    for (const btn of tagBtns) {
      btn.addEventListener('click', () => {
        const tag = btn.dataset.blogTag;
        if (tag) {
          activeTag = tag;
          render();
        }
      });
    }

    const postBtns = Array.from(mount.querySelectorAll<HTMLButtonElement>('[data-blog-slug]'));
    for (const btn of postBtns) {
      btn.addEventListener('click', () => {
        const slug = btn.dataset.blogSlug;
        const matched = slug ? getBlogPostBySlug(slug) : undefined;
        if (matched) {
          activePost = matched;
          window.history.replaceState(null, '', `#/blog/${matched.slug}`);
          render();
          const detailPane = mount.querySelector<HTMLElement>('#blog-detail-pane');
          if (detailPane) detailPane.scrollTop = 0;
        }
      });
    }
  };

  render();
}
