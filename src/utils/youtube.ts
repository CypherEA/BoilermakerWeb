import { escapeHtml } from './dom.ts';

export interface YouTubeVideoItem {
  readonly id: string;
  readonly title: string;
  readonly duration: string;
  readonly category: 'cyber-center' | 'craft-ai';
  readonly format: 'video' | 'short';
  readonly note: string;
  readonly watchUrl: string;
}

export function getYoutubeThumbUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
}

export function renderLiteYoutubeEmbed(
  video: YouTubeVideoItem,
  featured = false
): string {
  const thumbUrl = getYoutubeThumbUrl(video.id);
  const badgeText =
    video.format === 'short' ? 'YOUTUBE SHORT' : `VIDEO · ${video.duration}`;

  return `
    <article class="video-card ${featured ? 'video-card--featured' : ''}">
      <div class="yt-lite" data-yt-id="${escapeHtml(video.id)}" data-yt-title="${escapeHtml(video.title)}">
        <img
          class="yt-lite__thumb"
          src="${escapeHtml(thumbUrl)}"
          alt="${escapeHtml(video.title)} video thumbnail"
          loading="lazy"
        />
        <div class="yt-lite__scrim" aria-hidden="true"></div>
        <button
          type="button"
          class="yt-lite__play"
          aria-label="Play ${escapeHtml(video.title)} via privacy-enhanced YouTube embed"
        >
          <svg viewBox="0 0 68 48" width="58" height="42" aria-hidden="true">
            <path
              d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26Z"
              fill="rgba(225, 29, 72, 0.92)"
            />
            <path d="M45 24 27 14v20" fill="#ffffff" />
          </svg>
        </button>
      </div>
      <div class="video-card__body">
        <div class="video-card__meta">
          <span class="video-card__badge">${escapeHtml(badgeText)}</span>
          <a
            class="video-card__ext"
            href="${escapeHtml(video.watchUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >YouTube ↗</a>
        </div>
        <h3 class="video-card__title">${escapeHtml(video.title)}</h3>
        <p class="video-card__note">${escapeHtml(video.note)}</p>
      </div>
    </article>
  `;
}

export function initLiteYoutubeEmbeds(root: ParentNode = document): void {
  root.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const playBtn = target.closest<HTMLButtonElement>('.yt-lite__play');
    if (!playBtn) return;

    const container = playBtn.closest<HTMLElement>('.yt-lite');
    const videoId = container?.dataset.ytId;
    const videoTitle = container?.dataset.ytTitle ?? 'YouTube video';
    if (!container || !videoId) return;

    const iframe = document.createElement('iframe');
    iframe.className = 'yt-lite__iframe';
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    iframe.title = videoTitle;
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;

    container.replaceChildren(iframe);
    container.classList.add('is-playing');
  });
}
