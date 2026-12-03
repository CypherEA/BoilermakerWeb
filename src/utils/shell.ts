import { NAV_ITEMS, SITE_CONFIG, type RouteTab } from '../config/site.ts';
import { renderCoffeeLink } from './coffee.ts';
import { byId, escapeHtml } from './dom.ts';

export function renderSiteHeader(activeTab: RouteTab): string {
  const desktopLinks = NAV_ITEMS.map((item) => {
    const activeClass = item.id === activeTab ? ' is-active' : '';
    const ariaCurrent = item.id === activeTab ? ' aria-current="page"' : '';
    const tooltipAttrs = item.tooltip
      ? ` title="${escapeHtml(item.tooltip)}" data-tooltip="${escapeHtml(item.tooltip)}"`
      : '';
    return `<a class="nav-link${activeClass}" href="${escapeHtml(item.hash)}"${ariaCurrent}${tooltipAttrs}>${escapeHtml(item.label)}</a>`;
  }).join('');

  const mobileLinks = NAV_ITEMS.map((item) => {
    const activeClass = item.id === activeTab ? ' is-active' : '';
    const ariaCurrent = item.id === activeTab ? ' aria-current="page"' : '';
    const titleAttr = item.tooltip ? ` title="${escapeHtml(item.tooltip)}"` : '';
    const hintHtml = item.tooltip
      ? ` <span class="mobile-nav-link__hint">(${escapeHtml(item.tooltip)})</span>`
      : '';
    return `<a class="mobile-nav-link${activeClass}" href="${escapeHtml(item.hash)}"${ariaCurrent}${titleAttr}>${escapeHtml(item.label)}${hintHtml}</a>`;
  }).join('');

  return `
    <a class="skip-link" href="#app-main">Skip to content</a>

    <header class="site-header" id="top">
      <div class="container navbar">
        <a class="brand" href="#/" aria-label="${escapeHtml(SITE_CONFIG.brandName)} Home">
          <img
            class="brand__icon"
            src="${escapeHtml(SITE_CONFIG.logoEmblem)}"
            alt="Boilermaker GRC emblem"
            width="38"
            height="38"
          />
          <span class="brand__text">
            <span class="brand__name">BOILERMAKER GRC</span>
            <span class="brand__sub">${escapeHtml(SITE_CONFIG.brandTagline)}</span>
          </span>
        </a>

        <nav class="nav-desktop" aria-label="Primary navigation">
          ${desktopLinks}
          <a class="btn btn--primary btn--sm" id="nav-cta" href="#/contact">Contact</a>
        </nav>

        <button
          type="button"
          class="nav-toggle"
          id="mobile-nav-toggle"
          aria-expanded="false"
          aria-controls="mobile-nav-drawer"
          aria-label="Open navigation menu"
        >
          <span class="nav-toggle__line"></span>
          <span class="nav-toggle__line"></span>
          <span class="nav-toggle__line"></span>
        </button>
      </div>

      <div class="mobile-drawer" id="mobile-nav-drawer" hidden>
        <div class="container mobile-drawer__inner">
          <nav class="mobile-drawer__links" aria-label="Mobile navigation">
            ${mobileLinks}
            <a class="mobile-nav-link${activeTab === 'contact' ? ' is-active' : ''}" href="#/contact">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  `;
}

export function renderSiteFooter(): string {
  return `
    <footer class="site-footer">
      <div class="container footer-bar">
        <span>© 2026 Boilermaker GRC · ${escapeHtml(SITE_CONFIG.ownerName)}</span>
        <div class="footer-bar__links">
          <a href="https://dommonitor.boilermakergrc.com/" target="_blank" rel="noopener noreferrer">Domain Monitor ↗</a>
          <a href="https://tempsurvey.boilermakergrc.com/" target="_blank" rel="noopener noreferrer">Maturity Sunburst ↗</a>
          <a href="${escapeHtml(SITE_CONFIG.linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href="${escapeHtml(SITE_CONFIG.youtubeUrl)}" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
          ${renderCoffeeLink('Buy Me a Coffee', 'footer-coffee-btn')}
          <a href="mailto:${escapeHtml(SITE_CONFIG.email)}">${escapeHtml(SITE_CONFIG.email)}</a>
          <a href="#/privacy">Privacy</a>
        </div>
      </div>
    </footer>
  `;
}

export function renderShell(activeTab: RouteTab): void {
  const headerMount = byId('site-header-mount');
  if (headerMount) {
    headerMount.innerHTML = renderSiteHeader(activeTab);
  }

  const footerMount = byId('site-footer-mount');
  if (footerMount && !footerMount.hasChildNodes()) {
    footerMount.innerHTML = renderSiteFooter();
  }

  initNavigation();
}

function initNavigation(): void {
  const toggleBtn = byId<HTMLButtonElement>('mobile-nav-toggle');
  const drawer = byId<HTMLElement>('mobile-nav-drawer');

  const setDrawerOpen = (open: boolean): void => {
    if (!toggleBtn || !drawer) return;
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.hidden = !open;
  };

  toggleBtn?.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setDrawerOpen(!isExpanded);
  });

  drawer?.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest('a')) {
      setDrawerOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn?.getAttribute('aria-expanded') === 'true') {
      setDrawerOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && toggleBtn?.getAttribute('aria-expanded') === 'true') {
      setDrawerOpen(false);
    }
  });
}
