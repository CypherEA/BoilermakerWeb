import { SITE_CONFIG } from '../config/site.ts';
import { escapeHtml } from './dom.ts';

export const COFFEE_ICON_SVG = `
  <svg class="coffee-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
    <line x1="6" y1="2" x2="6" y2="4"/>
    <line x1="10" y1="2" x2="10" y2="4"/>
    <line x1="14" y1="2" x2="14" y2="4"/>
  </svg>
`;

export function renderCoffeeLink(label: string, className: string): string {
  const url = SITE_CONFIG.buyMeACoffeeUrl.trim();
  const safeClass = escapeHtml(className);
  const safeLabel = escapeHtml(label);

  if (url.length > 0) {
    return `
      <a
        class="${safeClass}"
        href="${escapeHtml(url)}"
        target="_blank"
        rel="noopener noreferrer"
      >${COFFEE_ICON_SVG}<span>${safeLabel}</span></a>
    `;
  }

  return `
    <button
      type="button"
      class="${safeClass}"
      data-coffee-soon="true"
    >${COFFEE_ICON_SVG}<span>${safeLabel}</span></button>
  `;
}

let toastTimer: number | undefined;
let boundDocument = false;

function showCoffeeToast(): void {
  let toast = document.getElementById('coffee-soon-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'coffee-soon-toast';
    toast.className = 'coffee-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = 'Buy Me a Coffee link is opening soon — thanks for checking!';
  toast.hidden = false;
  toast.classList.add('is-visible');

  if (toastTimer !== undefined) {
    window.clearTimeout(toastTimer);
  }
  toastTimer = window.setTimeout(() => {
    toast?.classList.remove('is-visible');
    if (toast) toast.hidden = true;
  }, 3600);
}

export function initCoffeePlaceholders(): void {
  if (boundDocument) return;
  boundDocument = true;
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('[data-coffee-soon]')) {
      showCoffeeToast();
    }
  });
}
