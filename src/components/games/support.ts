import { SUPPORT_CONFIG } from '../../config/games.ts';
import { escapeHtml } from '../../utils/dom.ts';

const PATREON_ICON = `
  <svg class="support-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
    <path d="M15.386 2.5a6.114 6.114 0 1 0 0 12.228 6.114 6.114 0 0 0 0-12.228ZM3.5 2.5h3.386v19H3.5v-19Z"/>
  </svg>
`;

const COFFEE_ICON = `
  <svg class="support-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
    <line x1="6" y1="2" x2="6" y2="4"/>
    <line x1="10" y1="2" x2="10" y2="4"/>
    <line x1="14" y1="2" x2="14" y2="4"/>
  </svg>
`;

function renderSupportAction(
  label: string,
  url: string,
  btnClass: string,
  iconSvg: string,
  platformName: string
): string {
  const trimmed = url.trim();
  if (trimmed.length > 0) {
    return `
      <a
        class="btn btn--lg ${btnClass}"
        href="${escapeHtml(trimmed)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${iconSvg}
        <span>${escapeHtml(label)}</span>
      </a>
    `;
  }

  return `
    <button
      type="button"
      class="btn btn--lg ${btnClass}"
      data-support-placeholder="${escapeHtml(platformName)}"
    >
      ${iconSvg}
      <span>${escapeHtml(label)}</span>
    </button>
  `;
}

export function initSupport(mount: HTMLElement): void {
  const patreonControl = renderSupportAction(
    'Support on Patreon',
    SUPPORT_CONFIG.patreonUrl,
    'btn--patreon',
    PATREON_ICON,
    'Patreon'
  );
  const coffeeControl = renderSupportAction(
    'Buy Me a Coffee',
    SUPPORT_CONFIG.buyMeACoffeeUrl,
    'btn--coffee',
    COFFEE_ICON,
    'Buy Me a Coffee'
  );

  mount.innerHTML = `
    <div class="support-card">
      <div class="support-card__copy">
        <span class="eyebrow">BACK INDIE DEVELOPMENT</span>
        <h2 class="section-title" id="support-heading">${escapeHtml(SUPPORT_CONFIG.headline)}</h2>
        <p class="section-subtitle">${escapeHtml(SUPPORT_CONFIG.description)}</p>
      </div>

      <div class="support-actions">
        ${patreonControl}
        ${coffeeControl}
      </div>

      <p class="support-notice" id="support-notice" role="status" aria-live="polite" hidden></p>
    </div>
  `;

  const notice = mount.querySelector<HTMLElement>('#support-notice');
  const placeholderButtons = Array.from(
    mount.querySelectorAll<HTMLButtonElement>('[data-support-placeholder]')
  );

  for (const btn of placeholderButtons) {
    btn.addEventListener('click', () => {
      if (!notice) return;
      const platform = btn.dataset.supportPlaceholder ?? 'Support';
      notice.textContent = `${platform} link is opening soon — sign up for the Alpha playtest above and I'll share it with testers first.`;
      notice.hidden = false;
    });
  }
}
