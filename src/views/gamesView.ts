import { initEditions } from '../components/games/editions.ts';
import { initFaq } from '../components/games/faq.ts';
import { initLegacyArchive } from '../components/games/legacyArchive.ts';
import { initRageSimulator } from '../components/games/rageSimulator.ts';
import { initRoadmap } from '../components/games/roadmap.ts';
import { initSignupForm } from '../components/games/signupForm.ts';
import { initStory } from '../components/games/story.ts';
import { initSupport } from '../components/games/support.ts';
import { getActivePhaseMeta, KRONOS_RTT, RELEASE_CONFIG, type EditionId } from '../config/games.ts';
import { BLOG_POSTS } from '../content/posts.ts';
import { renderCoffeeLink } from '../utils/coffee.ts';
import { escapeHtml } from '../utils/dom.ts';

type GamesTopTab = 'psycho-drive' | 'kronos' | 'archive';
type PsychoSubTab = 'editions' | 'powers' | 'story' | 'signup';
type KronosSubTab = 'overview' | 'dots' | 'technomage';

function normalizeGamesTab(sub: string): GamesTopTab {
  if (sub === 'kronos') return 'kronos';
  if (sub === 'archive') return 'archive';
  return 'psycho-drive';
}

export function renderGamesView(mount: HTMLElement, subRoute: string): void {
  let topTab: GamesTopTab = normalizeGamesTab(subRoute);
  let psychoSub: PsychoSubTab = 'editions';
  let kronosSub: KronosSubTab = 'overview';
  let pendingEdition: EditionId | null = null;

  const renderTop = (): void => {
    const topTabs: ReadonlyArray<{ id: GamesTopTab; label: string }> = [
      { id: 'psycho-drive', label: 'Psycho Drive' },
      { id: 'kronos', label: 'KRONOS RTT' },
      { id: 'archive', label: 'Older Projects' },
    ];

    const topButtonsHtml = topTabs
      .map(
        (t) => `
        <button
          type="button"
          class="spa-tab-btn"
          role="tab"
          data-games-tab="${t.id}"
          aria-selected="${t.id === topTab ? 'true' : 'false'}"
        >${escapeHtml(t.label)}</button>
      `
      )
      .join('');

    mount.innerHTML = `
      <section class="spa-view-enter" aria-label="Games Studio">
        <div class="spa-header-bar">
          <div>
            <h1 class="spa-header-bar__title">Games Studio</h1>
            <p class="spa-header-bar__sub">
              What I’m building now, and what I built before.
            </p>
          </div>
          <div class="spa-tabs" role="tablist" aria-label="Game projects">
            ${topButtonsHtml}
          </div>
        </div>
        <div id="games-panel-mount"></div>
      </section>
    `;

    const buttons = Array.from(mount.querySelectorAll<HTMLButtonElement>('[data-games-tab]'));
    for (const btn of buttons) {
      btn.addEventListener('click', () => {
        const next = btn.dataset.gamesTab as GamesTopTab | undefined;
        if (next && next !== topTab) {
          topTab = next;
          window.history.replaceState(null, '', `#/games/${next}`);
          renderTop();
        }
      });
    }

    const panel = mount.querySelector<HTMLElement>('#games-panel-mount');
    if (!panel) return;

    if (topTab === 'psycho-drive') renderPsychoDrive(panel);
    else if (topTab === 'kronos') renderKronosPanel(panel);
    else initLegacyArchive(panel);
  };

  const renderPsychoDrive = (panel: HTMLElement): void => {
    const phase = getActivePhaseMeta(RELEASE_CONFIG.currentPhase);
    const subTabs: ReadonlyArray<{ id: PsychoSubTab; label: string }> = [
      { id: 'editions', label: 'Editions' },
      { id: 'powers', label: 'Rage & Drivers' },
      { id: 'story', label: 'Origin & Roadmap' },
      { id: 'signup', label: 'Alpha Signup & FAQ' },
    ];

    const subBtnsHtml = subTabs
      .map(
        (s) => `
        <button
          type="button"
          class="filter-pill"
          data-pd-sub="${s.id}"
          aria-pressed="${s.id === psychoSub ? 'true' : 'false'}"
        >${escapeHtml(s.label)}</button>
      `
      )
      .join('');

    panel.innerHTML = `
      <div class="pd-banner-strip">
        <div>
          <span class="phase-badge">${escapeHtml(phase.badgeLabel)}</span>
          <strong style="margin-left: 0.6rem;">Psycho Drive</strong>
          <span class="section-subtitle" style="margin-left: 0.5rem;">${escapeHtml(phase.livePillText)}</span>
        </div>
        <button type="button" class="btn btn--primary btn--sm" id="pd-quick-signup">
          ${escapeHtml(phase.primaryCtaLabel)}
        </button>
      </div>

      <div class="spa-subtabs" role="group" aria-label="Psycho Drive sections">
        ${subBtnsHtml}
      </div>

      <div id="pd-content-mount"></div>
    `;

    panel.querySelector('#pd-quick-signup')?.addEventListener('click', () => {
      psychoSub = 'signup';
      renderPsychoDrive(panel);
    });

    const subBtns = Array.from(panel.querySelectorAll<HTMLButtonElement>('[data-pd-sub]'));
    for (const btn of subBtns) {
      btn.addEventListener('click', () => {
        const next = btn.dataset.pdSub as PsychoSubTab | undefined;
        if (next && next !== psychoSub) {
          psychoSub = next;
          renderPsychoDrive(panel);
        }
      });
    }

    const contentMount = panel.querySelector<HTMLElement>('#pd-content-mount');
    if (!contentMount) return;

    if (psychoSub === 'editions') {
      initEditions(contentMount, (editionId) => {
        pendingEdition = editionId;
        psychoSub = 'signup';
        renderPsychoDrive(panel);
      });
    } else if (psychoSub === 'powers') {
      initRageSimulator(contentMount);
    } else if (psychoSub === 'story') {
      contentMount.innerHTML = `<div id="pd-story-inner"></div><div id="pd-roadmap-inner"></div>`;
      const storyEl = contentMount.querySelector<HTMLElement>('#pd-story-inner');
      const roadEl = contentMount.querySelector<HTMLElement>('#pd-roadmap-inner');
      if (storyEl) initStory(storyEl);
      if (roadEl) initRoadmap(roadEl);
    } else {
      contentMount.innerHTML = `
        <div id="pd-signup-inner"></div>
        <div id="pd-support-inner"></div>
        <div id="pd-faq-inner"></div>
      `;
      const signupEl = contentMount.querySelector<HTMLElement>('#pd-signup-inner');
      const supportEl = contentMount.querySelector<HTMLElement>('#pd-support-inner');
      const faqEl = contentMount.querySelector<HTMLElement>('#pd-faq-inner');
      if (signupEl) {
        const ctrl = initSignupForm(signupEl);
        if (pendingEdition) {
          ctrl.preselectEdition(pendingEdition);
          pendingEdition = null;
        }
      }
      if (supportEl) initSupport(supportEl);
      if (faqEl) initFaq(faqEl);
    }
  };

  const renderKronosPanel = (panel: HTMLElement): void => {
    const subTabs: ReadonlyArray<{ id: KronosSubTab; label: string }> = [
      { id: 'overview', label: 'Overview & 4-Layer Grid' },
      { id: 'dots', label: 'DOTS Agents & Squad' },
      { id: 'technomage', label: 'Technomage (Lilach)' },
    ];

    const subBtnsHtml = subTabs
      .map(
        (s) => `
        <button
          type="button"
          class="filter-pill"
          data-kronos-sub="${s.id}"
          aria-pressed="${s.id === kronosSub ? 'true' : 'false'}"
        >${escapeHtml(s.label)}</button>
      `
      )
      .join('');

    panel.innerHTML = `
      <div class="pd-banner-strip">
        <div>
          <span class="phase-badge">${escapeHtml(KRONOS_RTT.status)}</span>
          <strong style="margin-left: 0.6rem;">${escapeHtml(KRONOS_RTT.title)}</strong>
          <span class="section-subtitle" style="margin-left: 0.5rem;">${escapeHtml(KRONOS_RTT.subtitle)}</span>
        </div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.65rem;">
          <span class="steel-card__kicker">${escapeHtml(KRONOS_RTT.verticalSlice)}</span>
          ${renderCoffeeLink('Buy Me a Coffee', 'btn btn--coffee btn--sm')}
        </div>
      </div>

      <div class="spa-subtabs" role="group" aria-label="KRONOS RTT sections">
        ${subBtnsHtml}
      </div>

      <div id="kronos-sub-mount"></div>
    `;

    const subBtns = Array.from(panel.querySelectorAll<HTMLButtonElement>('[data-kronos-sub]'));
    for (const btn of subBtns) {
      btn.addEventListener('click', () => {
        const next = btn.dataset.kronosSub as KronosSubTab | undefined;
        if (next && next !== kronosSub) {
          kronosSub = next;
          renderKronosPanel(panel);
        }
      });
    }

    const subMount = panel.querySelector<HTMLElement>('#kronos-sub-mount');
    if (!subMount) return;

    if (kronosSub === 'overview') {
      const kronosPosts = BLOG_POSTS.filter((p) => p.tags.includes('KRONOS RTT'));
      const kronosPostsHtml = kronosPosts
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

      subMount.innerHTML = `
        <div class="steel-card" style="margin-bottom: 1rem;">
          <p class="story-lead">${escapeHtml(KRONOS_RTT.tagline)}</p>
          <p class="steel-card__body">${escapeHtml(KRONOS_RTT.literaryOrigin)}</p>
        </div>
        <div class="grid-4">
          ${KRONOS_RTT.gridLayers
            .map(
              (layer) => `
            <article class="steel-card">
              <span class="steel-card__kicker">LAYER ${escapeHtml(layer.order)}</span>
              <h3 class="steel-card__title">${escapeHtml(layer.layer)}</h3>
              <p class="steel-card__body"><strong>${escapeHtml(layer.role)}</strong></p>
              <p class="steel-card__body">${escapeHtml(layer.effect)}</p>
            </article>
          `
            )
            .join('')}
        </div>
        ${
          kronosPosts.length > 0
            ? `<div class="grid-2" style="margin-top: 1rem;">${kronosPostsHtml}</div>`
            : ''
        }
      `;
    } else if (kronosSub === 'dots') {
      subMount.innerHTML = `
        <div class="grid-2">
          <article class="steel-card">
            <span class="steel-card__kicker">UNITY DOTS / ECS</span>
            <h3 class="steel-card__title">${escapeHtml(KRONOS_RTT.dotsArchitecture.title)}</h3>
            <p class="steel-card__body">${escapeHtml(KRONOS_RTT.dotsArchitecture.summary)}</p>
            <ul class="edition-highlights" style="margin-top: 0.4rem;">
              ${KRONOS_RTT.dotsArchitecture.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
            </ul>
          </article>
          <div style="display: grid; gap: 0.75rem;">
            ${KRONOS_RTT.squad
              .map(
                (m) => `
              <article class="steel-card">
                <div style="display:flex; justify-content:space-between; gap:0.5rem;">
                  <span class="steel-card__kicker">${escapeHtml(m.role)}</span>
                  <span class="steel-card__kicker">${escapeHtml(m.codename)}</span>
                </div>
                <h4 class="steel-card__title">${escapeHtml(m.archetype)}</h4>
                <p class="steel-card__body">${escapeHtml(m.summary)}</p>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      `;
    } else {
      subMount.innerHTML = `
        <div class="steel-card" style="margin-bottom: 1rem;">
          <span class="steel-card__kicker">TECHNOMAGE · LILACH ("QARIN" / "SHAMS")</span>
          <p class="steel-card__body">${escapeHtml(KRONOS_RTT.technomageKit.telemetryNote)}</p>
        </div>
        <div class="grid-5">
          ${KRONOS_RTT.technomageKit.abilities
            .map(
              (ab) => `
            <article class="steel-card">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="phase-badge">${escapeHtml(ab.key)}</span>
                <span class="steel-card__kicker">${escapeHtml(ab.kind)}</span>
              </div>
              <h4 class="steel-card__title">${escapeHtml(ab.name)}</h4>
              <p class="steel-card__body">${escapeHtml(ab.description)}</p>
            </article>
          `
            )
            .join('')}
        </div>
      `;
    }
  };

  renderTop();
}
