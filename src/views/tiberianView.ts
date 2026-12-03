import {
  getTiberianEntryBySlug,
  TIBERIAN_ENTRIES,
  type TiberianEntry,
} from '../content/tiberian.ts';
import { escapeHtml } from '../utils/dom.ts';

type TiberianFactionMode = 'hybrid' | 'gdi' | 'nod';

const FACTION_STORAGE_KEY = 'bmgrc.tiberian.faction';

const FACTION_META: Record<
  TiberianFactionMode,
  { readonly label: string; readonly uplink: string; readonly statusText: string }
> = {
  hybrid: {
    label: 'HYBRID // GDI + NOD',
    uplink: 'EVA-9 ⇄ CABAL JOINT DATALINK // PHILADELPHIA RELAY',
    statusText: 'ESTABLISHING BATTLEFIELD CONTROL',
  },
  gdi: {
    label: 'GDI · EVA-9',
    uplink: 'GDI ORBITAL COMMAND // EVA-9 INTELLIGENCE ARCHIVE',
    statusText: 'GDI BATTLEFIELD CONTROL ONLINE',
  },
  nod: {
    label: 'NOD · CABAL',
    uplink: 'BROTHERHOOD OF NOD // CABAL INNER SANCTUM ARCHIVE',
    statusText: 'CABAL NEURAL UPLINK ESTABLISHED',
  },
};

function readStoredFaction(): TiberianFactionMode {
  try {
    const val = window.sessionStorage.getItem(FACTION_STORAGE_KEY);
    if (val === 'gdi' || val === 'nod' || val === 'hybrid') return val;
  } catch {
    // Ignore storage access restrictions
  }
  return 'hybrid';
}

function storeFaction(mode: TiberianFactionMode): void {
  try {
    window.sessionStorage.setItem(FACTION_STORAGE_KEY, mode);
  } catch {
    // Ignore storage access restrictions
  }
}

export function renderTiberianView(mount: HTMLElement, requestedSlug: string): void {
  let activeEntry: TiberianEntry =
    (requestedSlug ? getTiberianEntryBySlug(requestedSlug) : undefined) ?? TIBERIAN_ENTRIES[0];
  let activeFaction: TiberianFactionMode = readStoredFaction();

  const render = (): void => {
    const activeIdx = TIBERIAN_ENTRIES.findIndex((e) => e.slug === activeEntry.slug);
    const prevEntry = activeIdx > 0 ? TIBERIAN_ENTRIES[activeIdx - 1] : undefined;
    const nextEntry =
      activeIdx >= 0 && activeIdx < TIBERIAN_ENTRIES.length - 1
        ? TIBERIAN_ENTRIES[activeIdx + 1]
        : undefined;
    const factionInfo = FACTION_META[activeFaction];

    const filledSegments = Math.max(
      1,
      Math.round(((activeIdx + 1) / TIBERIAN_ENTRIES.length) * 10)
    );
    const segmentsHtml = Array.from({ length: 10 }, (_, idx) => {
      const stateClass = idx < filledSegments ? 'is-active' : '';
      return `<span class="tib-tx-seg ${stateClass}"></span>`;
    }).join('');

    const factionButtonsHtml = (['hybrid', 'gdi', 'nod'] as const)
      .map(
        (mode) => `
          <button
            type="button"
            class="tib-mode-btn"
            data-tib-faction="${mode}"
            aria-pressed="${mode === activeFaction ? 'true' : 'false'}"
          >
            <span class="tib-mode-btn__led" aria-hidden="true"></span>
            <span>${escapeHtml(FACTION_META[mode].label)}</span>
          </button>
        `
      )
      .join('');

    const sidebarHtml = TIBERIAN_ENTRIES.map((entry, idx) => {
      const code = String(idx + 1).padStart(2, '0');
      return `
        <button
          type="button"
          class="tib-nav-btn"
          data-tiberian-slug="${escapeHtml(entry.slug)}"
          aria-current="${entry.slug === activeEntry.slug ? 'true' : 'false'}"
        >
          <span class="tib-nav-btn__top">
            <span class="tib-nav-btn__kicker">[${code}] ${escapeHtml(entry.group)}</span>
            <span class="tib-nav-btn__led" aria-hidden="true"></span>
          </span>
          <span class="tib-nav-btn__title">${escapeHtml(entry.title)}</span>
        </button>
      `;
    }).join('');

    const tagsHtml = activeEntry.tags
      .map((tag) => `<span class="tib-tag">${escapeHtml(tag)}</span>`)
      .join('');

    mount.innerHTML = `
      <section
        class="spa-view-enter tib-shell"
        data-faction="${activeFaction}"
        aria-label="Tiberian Fictionverse Encyclopedia"
      >
        <header class="tib-loading-banner">
          <div class="tib-radar" aria-hidden="true">
            <span class="tib-radar__ring tib-radar__ring--outer"></span>
            <span class="tib-radar__ring tib-radar__ring--inner"></span>
            <span class="tib-radar__crosshair"></span>
            <span class="tib-radar__sweep"></span>
            <span class="tib-radar__blip"></span>
          </div>

          <div class="tib-banner-core">
            <div class="tib-banner-uplink">
              <span class="tib-tiberium-dot" aria-hidden="true"></span>
              <span>${escapeHtml(factionInfo.uplink)}</span>
            </div>
            <h1 class="tib-banner-title">Tiberian Fictionverse Encyclopedia</h1>
            <p class="tib-banner-sub">
              C&amp;C lore I wrote for PlanetCNC, Westwood, and EA (1999–2014).
            </p>
            <div class="tib-tx-strip" aria-hidden="true">
              <span class="tib-tx-label">${escapeHtml(factionInfo.statusText)} // SEC ${String(activeIdx + 1).padStart(2, '0')}/${String(TIBERIAN_ENTRIES.length).padStart(2, '0')}</span>
              <div class="tib-tx-segments">${segmentsHtml}</div>
            </div>
          </div>

          <div class="tib-banner-actions">
            <div class="tib-mode-switch" role="group" aria-label="Console faction interface mode">
              ${factionButtonsHtml}
            </div>
            <a class="tib-bevel-btn" href="#/games/archive">← Older Projects</a>
          </div>
        </header>

        <div class="tib-hazard-trim" aria-hidden="true"></div>

        <div class="tib-workspace">
          <aside class="tib-sidebar" aria-label="Encyclopedia chapters">
            <div class="tib-sidebar__header">
              <span>DATABANK INDEX</span>
              <span class="tib-sidebar__count">${String(TIBERIAN_ENTRIES.length).padStart(2, '0')} FILES</span>
            </div>
            <div class="tib-sidebar__list">
              ${sidebarHtml}
            </div>
          </aside>

          <article class="tib-reader" id="tiberian-detail-pane">
            <div class="tib-reader__bar">
              <span class="tib-phase-pill">${escapeHtml(activeEntry.group)}</span>
              <div class="tib-tags">${tagsHtml}</div>
            </div>

            <h2 class="tib-reader__title">${escapeHtml(activeEntry.title)}</h2>
            <div class="tib-reader__meta">
              <span>FILE://${escapeHtml(activeEntry.slug.toUpperCase())}</span>
              <span>·</span>
              <span>${escapeHtml(activeEntry.readTime)}</span>
              <span>·</span>
              <span>SOURCE // ${escapeHtml(activeEntry.author)}</span>
            </div>

            <div class="blog-prose tib-prose">
              ${activeEntry.html}
            </div>

            <nav class="tib-reader__pager" aria-label="Chapter navigation">
              ${
                prevEntry
                  ? `<button type="button" class="tib-bevel-btn" data-tiberian-slug="${escapeHtml(prevEntry.slug)}">◄ PREV // ${escapeHtml(prevEntry.title)}</button>`
                  : '<span></span>'
              }
              ${
                nextEntry
                  ? `<button type="button" class="tib-bevel-btn tib-bevel-btn--primary" data-tiberian-slug="${escapeHtml(nextEntry.slug)}">NEXT // ${escapeHtml(nextEntry.title)} ►</button>`
                  : '<span></span>'
              }
            </nav>
          </article>
        </div>

        <dialog class="tib-lightbox" id="tib-lightbox" aria-label="Archival image viewer">
          <div class="tib-lightbox__frame">
            <div class="tib-lightbox__bar">
              <span class="tib-lightbox__status">EVA/CABAL ARCHIVAL SCAN // FULL RESOLUTION</span>
              <button type="button" class="tib-bevel-btn" id="tib-lightbox-close">✕ CLOSE</button>
            </div>
            <div class="tib-lightbox__viewport" id="tib-lightbox-viewport"></div>
            <p class="tib-lightbox__caption" id="tib-lightbox-caption"></p>
          </div>
        </dialog>
      </section>
    `;

    const chapterButtons = Array.from(
      mount.querySelectorAll<HTMLButtonElement>('[data-tiberian-slug]')
    );
    for (const btn of chapterButtons) {
      btn.addEventListener('click', () => {
        const slug = btn.dataset.tiberianSlug;
        const next = slug ? getTiberianEntryBySlug(slug) : undefined;
        if (next) {
          activeEntry = next;
          window.history.replaceState(null, '', `#/realms/tiberian/${next.slug}`);
          render();
          const detailPane = mount.querySelector<HTMLElement>('#tiberian-detail-pane');
          if (detailPane) detailPane.scrollTop = 0;
        }
      });
    }

    const factionButtons = Array.from(
      mount.querySelectorAll<HTMLButtonElement>('[data-tib-faction]')
    );
    for (const btn of factionButtons) {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.tibFaction;
        if (mode === 'hybrid' || mode === 'gdi' || mode === 'nod') {
          activeFaction = mode;
          storeFaction(mode);
          render();
        }
      });
    }

    const lightbox = mount.querySelector<HTMLDialogElement>('#tib-lightbox');
    const lightboxViewport = mount.querySelector<HTMLElement>('#tib-lightbox-viewport');
    const lightboxCaption = mount.querySelector<HTMLElement>('#tib-lightbox-caption');
    const lightboxClose = mount.querySelector<HTMLButtonElement>('#tib-lightbox-close');

    if (lightbox && lightboxViewport && lightboxCaption) {
      const zoomButtons = Array.from(
        mount.querySelectorAll<HTMLButtonElement>('[data-lightbox-src]')
      );
      for (const zBtn of zoomButtons) {
        zBtn.addEventListener('click', () => {
          const src = zBtn.dataset.lightboxSrc;
          const alt = zBtn.dataset.lightboxAlt ?? '';
          if (!src) return;
          const img = document.createElement('img');
          img.id = 'tib-lightbox-img';
          img.src = src;
          img.alt = alt;
          lightboxViewport.replaceChildren(img);
          lightboxCaption.textContent = alt;
          lightbox.showModal();
        });
      }

      const clearLightbox = (): void => {
        lightboxViewport.replaceChildren();
        lightboxCaption.textContent = '';
      };

      lightbox.addEventListener('close', clearLightbox);

      if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
          lightbox.close();
        });
      }

      lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
          lightbox.close();
        }
      });
    }
  };

  render();
}
