import { escapeHtml } from '../../utils/dom.ts';
import {
  EDITIONS,
  type EditionConfig,
  type EditionId,
} from '../../config/games.ts';

type SpotlightTabId = EditionId;

interface SpotlightDetail {
  readonly id: SpotlightTabId;
  readonly tabLabel: string;
  readonly kicker: string;
  readonly heading: string;
  readonly summary: string;
  readonly specs: ReadonlyArray<{ readonly label: string; readonly value: string }>;
  readonly images: ReadonlyArray<{ readonly src: string; readonly alt: string; readonly caption: string }>;
}

const SPOTLIGHT_TABS: readonly SpotlightDetail[] = [
  {
    id: 'chase',
    tabLabel: 'Chase',
    kicker: 'PRIMARY EDITION · THIRD-PERSON',
    heading: 'Psycho Drive: Chase',
    summary:
      'Camera behind the car. Steer with the wheel and pedals, then tap, fling, or slice bad drivers out of the way.',
    specs: [
      { label: 'View Style', value: 'Third-Person Follow Camera' },
      { label: 'Driving Controls', value: 'On-Screen Steering Wheel + Pedals' },
      { label: 'Combat Flow', value: 'Clear forward sightlines' },
      { label: 'Current Build', value: 'Primary Edition · Alpha v8' },
    ],
    images: [
      {
        src: './assets/generated/banner-chase.png',
        alt: 'Psycho Drive Chase Edition key art showing third-person telekinetic highway action',
        caption: 'Psycho Drive: Chase — Camera behind the car',
      },
    ],
  },
  {
    id: 'flat',
    tabLabel: 'Flat',
    kicker: 'PRIMARY EDITION · TOP-DOWN',
    heading: 'Psycho Drive: Flat',
    summary:
      'Straight down, every lane in view. Overpasses turn see-through as you pass underneath so nothing blocks your fingers.',
    specs: [
      { label: 'View Style', value: 'Overhead Top-Down View' },
      { label: 'Smart Overpasses', value: 'Bridges turn see-through underneath' },
      { label: 'Combat Flow', value: 'Wide touch canvas across all lanes' },
      { label: 'Current Build', value: 'Primary Edition · Alpha v8' },
    ],
    images: [
      {
        src: './assets/generated/banner-flat.png',
        alt: 'Psycho Drive Flat Edition key art showing top-down radial psychic shockwaves',
        caption: 'Psycho Drive: Flat — Straight down, see every lane',
      },
    ],
  },
  {
    id: 'ego',
    tabLabel: 'Ego',
    kicker: 'COCKPIT EDITION · FIRST-PERSON',
    heading: 'Psycho Drive: Ego',
    summary:
      "You're in the seat. When someone cuts across your hood or brake-checks you, it's personal.",
    specs: [
      { label: 'View Style', value: 'First-Person Driver Perspective' },
      { label: 'Driving Controls', value: 'On-Screen Steering Wheel + Pedals' },
      { label: 'Combat Flow', value: 'Right through the windshield' },
      { label: 'Current Build', value: 'Cockpit Edition · Alpha v7' },
    ],
    images: [
      {
        src: './assets/generated/banner-ego.png',
        alt: 'Psycho Drive Ego Edition key art showing first-person highway psychic vortex',
        caption: 'Psycho Drive: Ego — From the driver seat',
      },
    ],
  },
];

function getEditionCtaLabel(edition: EditionConfig): string {
  if (edition.playStoreUrl.trim().length > 0) {
    return `Play ${edition.shortName} Test`;
  }
  return `Request ${edition.shortName} Invite`;
}

function renderEditionCard(edition: EditionConfig): string {
  const highlights = edition.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const ctaLabel = escapeHtml(getEditionCtaLabel(edition));
  const hasPlayUrl = edition.playStoreUrl.trim().length > 0;

  const ctaControl = hasPlayUrl
    ? `<a
        class="btn btn--primary btn--block edition-card__cta"
        href="${escapeHtml(edition.playStoreUrl)}"
        target="_blank"
        rel="noopener noreferrer"
      >${ctaLabel}</a>`
    : `<button
        type="button"
        class="btn btn--primary btn--block edition-card__cta"
        data-select-edition="${escapeHtml(edition.id)}"
      >${ctaLabel}</button>`;

  return `
    <article class="edition-card" style="--edition-accent: ${escapeHtml(edition.accentColor)};">
      <div class="edition-card__media">
        <img
          class="edition-card__banner"
          src="${escapeHtml(edition.banner)}"
          alt="${escapeHtml(edition.name)} gameplay banner"
          loading="lazy"
        />
        <div class="edition-card__media-scrim" aria-hidden="true"></div>
        <div class="edition-card__badges">
          <span class="badge-pill badge-pill--role">${escapeHtml(edition.trackRole)}</span>
          <span class="badge-pill badge-pill--version">${escapeHtml(edition.versionTag)}</span>
        </div>
      </div>

      <div class="edition-card__identity">
        <div class="edition-card__logo-frame">
          <img
            class="edition-card__logo"
            src="${escapeHtml(edition.logo)}"
            alt="${escapeHtml(edition.name)} official emblem logo"
            width="72"
            height="72"
            loading="lazy"
          />
        </div>
        <div class="edition-card__title-group">
          <h3 class="edition-card__name">${escapeHtml(edition.name)}</h3>
          <p class="edition-card__subtitle">${escapeHtml(edition.subtitle)}</p>
        </div>
      </div>

      <div class="edition-card__body">
        <p class="edition-card__description">${escapeHtml(edition.description)}</p>

        <dl class="edition-specs">
          <div class="edition-spec">
            <dt class="edition-spec__label">Perspective</dt>
            <dd class="edition-spec__value">${escapeHtml(edition.perspective)}</dd>
          </div>
          <div class="edition-spec">
            <dt class="edition-spec__label">Controls</dt>
            <dd class="edition-spec__value">${escapeHtml(edition.controls)}</dd>
          </div>
        </dl>

        <ul class="edition-highlights" aria-label="${escapeHtml(edition.name)} highlights">
          ${highlights}
        </ul>

        ${ctaControl}
      </div>
    </article>
  `;
}

function renderSpotlightPanel(detail: SpotlightDetail): string {
  const specsHtml = detail.specs
    .map(
      (spec) => `
        <div class="spotlight__kv">
          <dt>${escapeHtml(spec.label)}</dt>
          <dd>${escapeHtml(spec.value)}</dd>
        </div>
      `
    )
    .join('');

  const imagesHtml = detail.images
    .map(
      (img) => `
        <figure class="spotlight__figure">
          <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy" />
          <figcaption class="spotlight__caption">${escapeHtml(img.caption)}</figcaption>
        </figure>
      `
    )
    .join('');

  return `
    <div
      class="spotlight__panel"
      role="tabpanel"
      id="spotlight-panel-${escapeHtml(detail.id)}"
      aria-labelledby="spotlight-tab-${escapeHtml(detail.id)}"
    >
      <div class="spotlight__visuals">
        ${imagesHtml}
      </div>

      <div class="spotlight__details">
        <span class="spotlight__kicker">${escapeHtml(detail.kicker)}</span>
        <h4 class="spotlight__heading">${escapeHtml(detail.heading)}</h4>
        <p class="spotlight__summary">${escapeHtml(detail.summary)}</p>
        <dl class="spotlight__kv-grid">
          ${specsHtml}
        </dl>
      </div>
    </div>
  `;
}

export function initEditions(
  mount: HTMLElement,
  onRequestEdition: (id: EditionId) => void
): void {
  let activeTab: SpotlightTabId = 'chase';

  const tabsHtml = SPOTLIGHT_TABS.map(
    (tab) => `
      <button
        type="button"
        class="tab-btn"
        role="tab"
        id="spotlight-tab-${escapeHtml(tab.id)}"
        aria-selected="${tab.id === activeTab ? 'true' : 'false'}"
        aria-controls="spotlight-panel-${escapeHtml(tab.id)}"
        data-spotlight-tab="${escapeHtml(tab.id)}"
      >${escapeHtml(tab.tabLabel)}</button>
    `
  ).join('');

  const initialDetail = SPOTLIGHT_TABS[0];

  mount.innerHTML = `
    <div class="editions-grid">
      ${EDITIONS.map(renderEditionCard).join('')}
    </div>

    <div class="spotlight" aria-label="Inside each edition">
      <div class="spotlight__header">
        <h3 class="spotlight__title">Inside Each Edition</h3>
        <div class="spotlight__tabs" role="tablist" aria-label="Choose edition spotlight">
          ${tabsHtml}
        </div>
      </div>
      <div id="spotlight-panel-container">
        ${renderSpotlightPanel(initialDetail)}
      </div>
    </div>
  `;

  const panelContainer = mount.querySelector<HTMLElement>('#spotlight-panel-container');
  const tabButtons = Array.from(mount.querySelectorAll<HTMLButtonElement>('[data-spotlight-tab]'));

  const selectTab = (nextId: SpotlightTabId): void => {
    const detail = SPOTLIGHT_TABS.find((item) => item.id === nextId);
    if (!detail || !panelContainer) return;

    activeTab = nextId;
    for (const btn of tabButtons) {
      const isSelected = btn.dataset.spotlightTab === nextId;
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    }
    panelContainer.innerHTML = renderSpotlightPanel(detail);
  };

  for (const btn of tabButtons) {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.spotlightTab as SpotlightTabId | undefined;
      if (tabId) selectTab(tabId);
    });

    btn.addEventListener('keydown', (event) => {
      const currentIdx = tabButtons.indexOf(btn);
      if (currentIdx < 0) return;

      let nextIdx = currentIdx;
      if (event.key === 'ArrowRight') nextIdx = (currentIdx + 1) % tabButtons.length;
      else if (event.key === 'ArrowLeft')
        nextIdx = (currentIdx - 1 + tabButtons.length) % tabButtons.length;
      else return;

      event.preventDefault();
      const targetBtn = tabButtons[nextIdx];
      const nextId = targetBtn?.dataset.spotlightTab as SpotlightTabId | undefined;
      if (targetBtn && nextId) {
        selectTab(nextId);
        targetBtn.focus();
      }
    });
  }

  mount.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const ctaBtn = target.closest<HTMLButtonElement>('[data-select-edition]');
    if (!ctaBtn) return;

    const editionId = ctaBtn.dataset.selectEdition as EditionId | undefined;
    if (editionId) {
      onRequestEdition(editionId);
    }
  });
}
