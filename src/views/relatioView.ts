import {
  CYBER_CENTER_SHOW,
  FEATURED_TEASER,
  OTHER_WORKS,
  YOUTUBE_VIDEOS,
} from '../config/relatio.ts';
import { SITE_CONFIG } from '../config/site.ts';
import { escapeHtml } from '../utils/dom.ts';
import { initLiteYoutubeEmbeds, renderLiteYoutubeEmbed } from '../utils/youtube.ts';
import { renderTiberianView } from './tiberianView.ts';

type RealmsTab = 'cyber-center' | 'tiberian' | 'craft-lore';

const BEAT_NUMERALS = ['I', 'II', 'III'] as const;

function normalizeRealmsTab(sub: string): RealmsTab {
  if (sub === 'tiberian') return 'tiberian';
  if (sub === 'craft-lore' || sub === 'videos' || sub === 'other-works') {
    return 'craft-lore';
  }
  return 'cyber-center';
}

export function renderRelatioView(
  mount: HTMLElement,
  subRoute: string,
  entrySlug = ''
): void {
  let activeTab: RealmsTab = normalizeRealmsTab(subRoute);
  const activeSlug = entrySlug;

  const showScenes = YOUTUBE_VIDEOS.filter(
    (video) => video.category === 'cyber-center' && video.id !== FEATURED_TEASER.id
  );
  const craftVideos = YOUTUBE_VIDEOS.filter((video) => video.category === 'craft-ai');

  const renderShowTab = (): string => {
    const beatsHtml = CYBER_CENTER_SHOW.acts
      .map((act, idx) => {
        const numeral = BEAT_NUMERALS[idx] ?? String(idx + 1);
        return `
          <div class="realms-beat">
            <div class="realms-beat__kicker">${escapeHtml(numeral)} · ${escapeHtml(act.label)}</div>
            <p class="realms-beat__text">${escapeHtml(act.text)}</p>
          </div>
        `;
      })
      .join('');

    const castHtml = CYBER_CENTER_SHOW.characters
      .map(
        (c, idx) => `
          <div class="realms-cast-card${idx === CYBER_CENTER_SHOW.characters.length - 1 ? ' realms-cast-card--wide' : ''}">
            <div class="realms-cast-card__head">
              <span class="realms-cast-card__name">${escapeHtml(c.name)}</span>
              <span class="realms-cast-card__role">${escapeHtml(c.role)}</span>
            </div>
            <p class="realms-cast-card__bio">${escapeHtml(c.summary)}</p>
          </div>
        `
      )
      .join('');

    const bibleHtml = CYBER_CENTER_SHOW.narrativeCsocHighlights
      .map(
        (h) => `
          <li class="realms-bible-item">
            <strong>${escapeHtml(h.title)}:</strong>
            <span>${escapeHtml(h.detail)}</span>
          </li>
        `
      )
      .join('');

    const scenesHtml = showScenes.map((video) => renderLiteYoutubeEmbed(video)).join('');

    return `
      <div class="realms-hero">
        <div class="realms-hero__player">
          ${renderLiteYoutubeEmbed(FEATURED_TEASER, true)}
        </div>

        <div class="realms-hero__pitch">
          <div class="realms-status-line">
            <span class="realms-status-dot" aria-hidden="true"></span>
            <span>${escapeHtml(CYBER_CENTER_SHOW.format)} · ${escapeHtml(CYBER_CENTER_SHOW.status)}</span>
          </div>
          <h2 class="realms-show-title">${escapeHtml(CYBER_CENTER_SHOW.title)}</h2>
          <p class="realms-logline">${escapeHtml(CYBER_CENTER_SHOW.logline)}</p>
          <blockquote class="realms-tone">${escapeHtml(CYBER_CENTER_SHOW.tone)}</blockquote>
          <div class="realms-actions">
            <a
              class="realms-btn realms-btn--gold"
              href="mailto:${escapeHtml(SITE_CONFIG.email)}?subject=The%20Cyber%20Center"
            >
              Request Pitch Deck
            </a>
            <a
              class="realms-btn realms-btn--ghost"
              href="${escapeHtml(SITE_CONFIG.youtubeUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              @Cypher-ElectronicArtist ↗
            </a>
          </div>
        </div>
      </div>

      <div class="realms-beats" aria-label="Series story structure">
        ${beatsHtml}
      </div>

      <div class="realms-dossier-split">
        <div class="realms-cast-col">
          <h3 class="realms-section-label">Cast</h3>
          <div class="realms-cast-grid">
            ${castHtml}
          </div>
        </div>

        <aside class="realms-perspective-col" aria-label="Series context">
          <div class="realms-perspective-block">
            <h3 class="realms-section-label">Why Now</h3>
            <p class="realms-perspective-text">${escapeHtml(CYBER_CENTER_SHOW.whyNow)}</p>
          </div>
          <div class="realms-perspective-block realms-perspective-block--divided">
            <h3 class="realms-section-label">Why Me</h3>
            <p class="realms-perspective-text">${escapeHtml(CYBER_CENTER_SHOW.whyMe)}</p>
          </div>
          <div class="realms-perspective-block realms-perspective-block--divided">
            <h3 class="realms-section-label">Series Bible &amp; Pre-Vis</h3>
            <ul class="realms-bible-list">
              ${bibleHtml}
            </ul>
          </div>
        </aside>
      </div>

      <section class="realms-scenes" aria-label="Scene tests and pre-visualization clips">
        <div class="realms-scenes__head">
          <h3 class="realms-section-label">Scene Tests &amp; Pre-Vis</h3>
          <a
            class="realms-scenes__channel"
            href="${escapeHtml(SITE_CONFIG.youtubeUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            All clips on YouTube ↗
          </a>
        </div>
        <div class="video-gallery-grid">
          ${scenesHtml}
        </div>
      </section>
    `;
  };

  const renderCraftLoreTab = (): string => {
    const videosHtml = craftVideos.map((video) => renderLiteYoutubeEmbed(video)).join('');
    const worksHtml = OTHER_WORKS.map((work) => {
      const targetAttrs = work.isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `
        <article class="realms-lore-card">
          <div class="realms-lore-card__kicker">${escapeHtml(work.badge)}</div>
          <h3 class="realms-lore-card__title">${escapeHtml(work.title)}</h3>
          <p class="realms-lore-card__desc">${escapeHtml(work.description)}</p>
          <div class="realms-lore-card__cta">
            <a class="realms-btn realms-btn--ghost" href="${escapeHtml(work.href)}"${targetAttrs}>
              ${escapeHtml(work.ctaLabel)}
            </a>
          </div>
        </article>
      `;
    }).join('');

    return `
      <section class="realms-scenes" aria-label="Story craft videos and shorts">
        <div class="realms-scenes__head">
          <h2 class="realms-section-label">Story Craft &amp; Shorts</h2>
          <a
            class="realms-scenes__channel"
            href="${escapeHtml(SITE_CONFIG.youtubeUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            @Cypher-ElectronicArtist ↗
          </a>
        </div>
        <div class="video-gallery-grid">
          ${videosHtml}
        </div>
      </section>

      <section class="realms-lore-section" aria-label="Written worlds and lore archives">
        <h2 class="realms-section-label">Worlds, Lore &amp; Essays</h2>
        <div class="realms-lore-grid">
          ${worksHtml}
        </div>
      </section>
    `;
  };

  const render = (): void => {
    const tabs: ReadonlyArray<{ id: RealmsTab; label: string }> = [
      { id: 'cyber-center', label: 'The Cyber Center' },
      { id: 'tiberian', label: 'Tiberian Fictionverse' },
      { id: 'craft-lore', label: 'Shorts, Craft & Lore' },
    ];

    const bodyHtml =
      activeTab === 'cyber-center'
        ? renderShowTab()
        : activeTab === 'craft-lore'
          ? renderCraftLoreTab()
          : '';

    const shellClass =
      activeTab === 'tiberian'
        ? 'spa-view-enter realms-shell realms-shell--tiberian'
        : 'spa-view-enter realms-shell';

    mount.innerHTML = `
      <section class="${shellClass}" aria-label="Realms">
        <header class="realms-header">
          <div>
            <div class="realms-kicker">REALMS · NARRATIVE WORLDS AND FICTION</div>
            <h1 class="realms-title">Screening Room &amp; Worlds</h1>
          </div>

          <div class="realms-tabs" role="tablist" aria-label="Realms sections">
            ${tabs
              .map(
                (tab) => `
                <button
                  type="button"
                  class="realms-tab-btn"
                  role="tab"
                  data-realms-tab="${tab.id}"
                  aria-selected="${tab.id === activeTab ? 'true' : 'false'}"
                >${escapeHtml(tab.label)}</button>
              `
              )
              .join('')}
          </div>
        </header>

        <div id="realms-panel-mount">
          ${bodyHtml}
        </div>
      </section>
    `;

    const tabButtons = Array.from(mount.querySelectorAll<HTMLButtonElement>('[data-realms-tab]'));
    for (const btn of tabButtons) {
      btn.addEventListener('click', () => {
        const next = btn.dataset.realmsTab as RealmsTab | undefined;
        if (next && next !== activeTab) {
          activeTab = next;
          const nextHash =
            next === 'tiberian' && activeSlug
              ? `#/realms/tiberian/${activeSlug}`
              : `#/realms/${next}`;
          window.history.replaceState(null, '', nextHash);
          document.title =
            next === 'tiberian'
              ? 'Tiberian Fictionverse — Realms — Boilermaker GRC'
              : 'Realms — Boilermaker GRC';
          render();
        }
      });
    }

    const panelMount = mount.querySelector<HTMLElement>('#realms-panel-mount');
    if (panelMount) {
      if (activeTab === 'tiberian') {
        renderTiberianView(panelMount, activeSlug);
      } else {
        initLiteYoutubeEmbeds(panelMount);
      }
    }
  };

  render();
}
