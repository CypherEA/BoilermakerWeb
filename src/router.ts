import type { RouteTab } from './config/site.ts';

export interface ParsedRoute {
  readonly tab: RouteTab;
  readonly sub: string;
  readonly slug: string;
}

export function parseHashRoute(rawHash: string = window.location.hash): ParsedRoute {
  const cleaned = decodeURIComponent(rawHash).replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { tab: 'home', sub: '', slug: '' };
  }

  const parts = cleaned.split('/').filter((p) => p.length > 0);
  const head = (parts[0] ?? 'home').toLowerCase();
  const sub = (parts[1] ?? '').toLowerCase();
  const slug = parts.slice(1).join('/');

  switch (head) {
    case 'games':
      return { tab: 'games', sub: sub || 'psycho-drive', slug };
    case 'realms':
    case 'relatio':
      if (sub === 'tiberian') {
        return { tab: 'realms', sub: 'tiberian', slug: parts.slice(2).join('/') };
      }
      return { tab: 'realms', sub: sub || 'cyber-center', slug };
    case 'cyber':
      return { tab: 'cyber', sub, slug };
    case 'tiberian':
      return { tab: 'realms', sub: 'tiberian', slug: parts.slice(1).join('/') };
    case 'blog':
      return { tab: 'blog', sub, slug };
    case 'contact':
      return { tab: 'contact', sub, slug };
    case 'privacy':
      return { tab: 'privacy', sub, slug };
    default:
      return { tab: 'home', sub: '', slug: '' };
  }
}

export function navigateTo(hash: string): void {
  if (window.location.hash === hash) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    return;
  }
  window.location.hash = hash;
}
