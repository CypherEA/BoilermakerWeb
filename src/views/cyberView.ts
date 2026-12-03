import { CYBER_SERVICES, CYBER_TOOLS } from '../config/cyber.ts';
import { SITE_CONFIG } from '../config/site.ts';
import { escapeHtml } from '../utils/dom.ts';

export function renderCyberView(mount: HTMLElement): void {
  const servicesHtml = CYBER_SERVICES.map(
    (svc) => `
      <article class="steel-card">
        <span class="steel-card__kicker">${escapeHtml(svc.badge)}</span>
        <h2 class="steel-card__title">${escapeHtml(svc.title)}</h2>
        <p class="steel-card__body">${escapeHtml(svc.summary)}</p>
        <ul class="edition-highlights" style="margin-top: 0.3rem;">
          ${svc.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
        </ul>
      </article>
    `
  ).join('');

  const toolsHtml = CYBER_TOOLS.map(
    (tool) => `
      <article class="steel-card">
        <div class="subdomain-card__top">
          <code class="subdomain-card__host">${escapeHtml(tool.host)}</code>
          <span class="subdomain-card__status">${escapeHtml(tool.accessType)}</span>
        </div>
        <h3 class="steel-card__title">${escapeHtml(tool.name)}</h3>
        <p class="steel-card__body">${escapeHtml(tool.summary)}</p>
        <ul class="edition-highlights">
          ${tool.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
        </ul>
        <div style="margin-top: auto; padding-top: 0.4rem;">
          <a
            class="btn btn--primary btn--sm"
            href="${escapeHtml(tool.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >${escapeHtml(tool.ctaLabel)}</a>
        </div>
      </article>
    `
  ).join('');

  mount.innerHTML = `
    <section class="spa-view-enter" aria-label="Cyber Consultancy">
      <div class="spa-header-bar">
        <div>
          <h1 class="spa-header-bar__title">Cyber Consultancy &amp; Tools</h1>
          <p class="spa-header-bar__sub">
            CISO as a Service, GRC, and Bank of Israel / DSDE cyber regulation authoring.
          </p>
        </div>
        <div class="home-hero-copy__actions" style="margin-top: 0;">
          <a class="btn btn--primary btn--sm" href="mailto:${escapeHtml(SITE_CONFIG.email)}?subject=Cyber%20Consultancy">
            Email ${escapeHtml(SITE_CONFIG.email)}
          </a>
          <a class="btn btn--secondary btn--sm" href="${escapeHtml(SITE_CONFIG.linkedinUrl)}" target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom: 1rem;">
        ${servicesHtml}
      </div>

      <div class="grid-2">
        ${toolsHtml}
      </div>
    </section>
  `;
}
