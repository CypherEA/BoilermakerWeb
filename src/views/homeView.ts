import { SITE_CONFIG, SUBDOMAINS } from '../config/site.ts';
import { escapeHtml } from '../utils/dom.ts';

export function renderHomeView(mount: HTMLElement): void {
  const subdomainsHtml = SUBDOMAINS.map((sub) => {
    const targetAttrs = sub.isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `
      <article class="subdomain-card">
        <div class="subdomain-card__top">
          <code class="subdomain-card__host">${escapeHtml(sub.displayHost)}</code>
          <span class="subdomain-card__status">${escapeHtml(sub.status)}</span>
        </div>
        <h3 class="subdomain-card__title">${escapeHtml(sub.name)}</h3>
        <p class="subdomain-card__desc">${escapeHtml(sub.summary)}</p>
        <div class="subdomain-card__actions">
          <a class="btn btn--secondary btn--sm" href="${escapeHtml(sub.url)}"${targetAttrs}>
            ${escapeHtml(sub.ctaLabel)}
          </a>
        </div>
      </article>
    `;
  }).join('');

  mount.innerHTML = `
    <section class="spa-view-enter" aria-label="Boilermaker GRC Overview">
      <div class="home-hero-card">
        <div class="brand-plate">
          <img
            class="brand-plate__img"
            src="${escapeHtml(SITE_CONFIG.logoFull)}"
            alt="Boilermaker GRC logo"
          />
        </div>

        <div class="home-hero-copy">
          <span class="eyebrow">MARK "CYPHER" KOTLYAR</span>
          <h1 class="home-hero-copy__title">
            GAMES · <span class="home-hero-copy__accent">REALMS</span> · CYBER
          </h1>
          <p class="home-hero-copy__lead">
          </p>
          <div class="home-hero-copy__actions">
            <a class="btn btn--primary btn--md" href="#/games">Games</a>
            <a class="btn btn--secondary btn--md" href="#/realms" title="TV, Games, Stories">Realms</a>
            <a class="btn btn--secondary btn--md" href="#/cyber">Cyber Consultancy</a>
            <a class="btn btn--ghost btn--md" href="#/contact">Contact</a>
          </div>
        </div>
      </div>

      <div class="pillars-grid">
        <article class="pillar-card">
          <span class="pillar-card__letter">G · GAMES</span>
          <h2 class="pillar-card__title">Game Development</h2>
          <p class="pillar-card__desc">
            <strong>Psycho Drive</strong> (Chase, Flat &amp; Ego in Closed Alpha),
            <strong>KRONOS RTT</strong> (DOTS Agents &amp; Technomage), and older projects from
            2016.
          </p>
          <div class="pillar-card__cta">
            <a class="btn btn--primary btn--sm" href="#/games">Open Games →</a>
          </div>
        </article>

        <article class="pillar-card">
          <span class="pillar-card__letter">R · REALMS</span>
          <h2 class="pillar-card__title">Narrative Worlds &amp; Fiction</h2>
          <p class="pillar-card__desc">
            <strong>The Cyber Center</strong> in development, pilot scenes and shorts on
            <code>@Cypher-ElectronicArtist</code>, and the <strong>Tiberian Fictionverse</strong>.
          </p>
          <div class="pillar-card__cta">
            <a class="btn btn--secondary btn--sm" href="#/realms">Open Realms →</a>
          </div>
        </article>

        <article class="pillar-card">
          <span class="pillar-card__letter">C · CYBER</span>
          <h2 class="pillar-card__title">Consultancy &amp; GRC</h2>
          <p class="pillar-card__desc">
            <strong>CISO as a Service</strong>, GRC, and <strong>Bank of Israel &amp;
            DSDE</strong> cyber regulation work.
          </p>
          <div class="pillar-card__cta">
            <a class="btn btn--secondary btn--sm" href="#/cyber">Open Cyber →</a>
          </div>
        </article>
      </div>

      <div class="subdomains-grid" aria-label="Boilermaker GRC Subdomains">
        ${subdomainsHtml}
      </div>
    </section>
  `;
}
