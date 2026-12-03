import { BLOG_POSTS } from '../../content/posts.ts';
import { escapeHtml } from '../../utils/dom.ts';

export function initStory(mount: HTMLElement): void {
  const latest = BLOG_POSTS.filter((p) => p.tags.includes('Psycho Drive')).slice(0, 2);

  const cardsHtml = latest
    .map(
      (post) => `
      <article class="steel-card">
        <span class="steel-card__kicker">${escapeHtml(post.formattedDate)} · ${escapeHtml(post.readTime)}</span>
        <h4 class="steel-card__title">
          <a href="#/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a>
        </h4>
        <p class="steel-card__body">${escapeHtml(post.summary)}</p>
        <a class="devlog-read-link" href="#/blog/${escapeHtml(post.slug)}">Read →</a>
      </article>
    `
    )
    .join('');

  mount.innerHTML = `
    <div class="story-card">
      <div class="story-card__grid">
        <div>
          <span class="eyebrow">ORIGIN</span>
          <h3 class="section-title">16 Years Stuck in Traffic</h3>
          <p class="story-lead">
            Sixteen years ago, my 35-minute commute in Israeli traffic kept stretching past 90 minutes.
            Most of the jams came down to awful driver habits: no-blinker swerving, last-second off-ramp
            cutters, and brake-checks.
          </p>
          <blockquote class="story-quote">
            “What I wouldn’t give to have telekinesis — to squash these idiots like bugs or fling them off the road.”
          </blockquote>
          <div class="story-signoff">
            <div>
              <strong class="story-signoff__name">Mark "Cypher" Kotlyar</strong>
              <span class="story-signoff__role">Psycho Drive Creator</span>
            </div>
            <a class="btn btn--secondary btn--sm" href="#/blog/sixteen-years-in-traffic">
              Read Full Story →
            </a>
          </div>
        </div>

        <ol class="story-timeline" aria-label="Origin timeline">
          <li class="story-milestone">
            <span class="story-milestone__era">~2010 · THE COMMUTE</span>
            <h4 class="story-milestone__title">90+ Minutes in Gridlock</h4>
            <p class="story-milestone__text">Watching no-blinker weavers lock up three lanes.</p>
          </li>
          <li class="story-milestone">
            <span class="story-milestone__era">THE IDEA</span>
            <h4 class="story-milestone__title">Telekinesis Over Road Rage</h4>
            <p class="story-milestone__text">Turning commuter frustration into flick, squash, and fling powers.</p>
          </li>
          <li class="story-milestone">
            <span class="story-milestone__era">2026 · CLOSED ALPHA</span>
            <h4 class="story-milestone__title">Chase, Flat &amp; Ego Live</h4>
            <p class="story-milestone__text">15 driver types, 5 touch gestures, and three camera perspectives.</p>
          </li>
        </ol>
      </div>
    </div>

    <div class="grid-2" style="margin-top: 1rem;">
      ${cardsHtml}
    </div>
  `;
}
