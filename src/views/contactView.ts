import { SITE_CONFIG } from '../config/site.ts';
import { renderCoffeeLink } from '../utils/coffee.ts';
import { escapeHtml } from '../utils/dom.ts';

export function renderContactView(mount: HTMLElement): void {
  mount.innerHTML = `
    <section class="spa-view-enter" aria-label="Contact Mark Kotlyar">
      <div class="spa-header-bar">
        <div>
          <h1 class="spa-header-bar__title">Contact</h1>
          <p class="spa-header-bar__sub">
            Cyber consultancy, Bank of Israel / DSDE authoring, The Cyber Center, or game testing.
          </p>
        </div>
      </div>

      <div class="contact-grid">
        <div class="steel-card">
          <h2 class="steel-card__title">Direct Links</h2>
          <ul class="contact-links-list" style="margin-top: 0.4rem;">
            <li class="contact-link-item">
              <span>Email</span>
              <a href="mailto:${escapeHtml(SITE_CONFIG.email)}">${escapeHtml(SITE_CONFIG.email)}</a>
            </li>
            <li class="contact-link-item">
              <span>LinkedIn</span>
              <a href="${escapeHtml(SITE_CONFIG.linkedinUrl)}" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/mark-kotlyar-365b8a6/ ↗
              </a>
            </li>
            <li class="contact-link-item">
              <span>YouTube</span>
              <a href="${escapeHtml(SITE_CONFIG.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
                youtube.com/@Cypher-ElectronicArtist ↗
              </a>
            </li>
            <li class="contact-link-item">
              <span>Support · It's one guy and a laptop</span>
              <div style="margin-top: 0.25rem;">
                ${renderCoffeeLink('Buy Me a Coffee', 'btn btn--coffee btn--sm')}
              </div>
            </li>
          </ul>
        </div>

        <div class="signup-card">
          <form class="signup-form" id="spa-contact-form" novalidate>
            <div class="field">
              <label class="field__label" for="contact-topic">Topic</label>
              <select class="field__select" id="contact-topic" name="topic">
                <option value="Cyber Consultancy (vCISO / BOI / DSDE)">Cyber Consultancy (vCISO / BOI / DSDE)</option>
                <option value="The Cyber Center / Realms">The Cyber Center / Realms</option>
                <option value="Games (Psycho Drive / KRONOS RTT)">Games (Psycho Drive / KRONOS RTT)</option>
                <option value="General">General</option>
              </select>
            </div>
            <div class="field">
              <label class="field__label" for="contact-name">Name</label>
              <input class="field__input" id="contact-name" type="text" placeholder="Your name" />
            </div>
            <div class="field">
              <label class="field__label" for="contact-email">Email *</label>
              <input class="field__input" id="contact-email" type="email" required placeholder="you@domain.com" />
            </div>
            <div class="field">
              <label class="field__label" for="contact-message">Message *</label>
              <textarea class="field__textarea" id="contact-message" required placeholder="Short note..."></textarea>
            </div>
            <button type="submit" class="btn btn--primary btn--block">Open Email Draft →</button>
            <div class="support-notice" id="spa-contact-result" role="status" aria-live="polite" hidden></div>
          </form>
        </div>
      </div>
    </section>
  `;

  const form = mount.querySelector<HTMLFormElement>('#spa-contact-form');
  const result = mount.querySelector<HTMLElement>('#spa-contact-result');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!result) return;
    const topic = form.querySelector<HTMLSelectElement>('#contact-topic')?.value ?? 'Inquiry';
    const name = form.querySelector<HTMLInputElement>('#contact-name')?.value.trim() ?? '';
    const email = form.querySelector<HTMLInputElement>('#contact-email')?.value.trim() ?? '';
    const message = form.querySelector<HTMLTextAreaElement>('#contact-message')?.value.trim() ?? '';

    if (!email || !message) {
      result.textContent = 'Please add your email and a short message.';
      result.hidden = false;
      return;
    }

    const href = `mailto:${encodeURIComponent(SITE_CONFIG.email)}?subject=${encodeURIComponent(
      `[Boilermaker GRC · ${topic}] ${name || email}`
    )}&body=${encodeURIComponent(`From: ${name || 'Not specified'} (${email})\n\n${message}`)}`;

    result.innerHTML = `<a class="devlog-read-link" href="${escapeHtml(href)}">Send via your email client to ${escapeHtml(SITE_CONFIG.email)} →</a>`;
    result.hidden = false;
  });
}
