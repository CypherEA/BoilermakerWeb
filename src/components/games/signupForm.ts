import {
  EDITIONS,
  RELEASE_CONFIG,
  SIGNUP_CONFIG,
  getActivePhaseMeta,
  type EditionConfig,
  type EditionId,
} from '../../config/games.ts';
import { escapeHtml, prefersReducedMotion } from '../../utils/dom.ts';

export interface SignupController {
  readonly preselectEdition: (id: EditionId) => void;
}

interface SignupSubmission {
  readonly email: string;
  readonly editions: readonly EditionConfig[];
  readonly device: string;
  readonly note: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getTrackStatusLabel(edition: EditionConfig): string {
  if (edition.playStoreUrl.trim().length > 0) {
    return 'Play Testing Active';
  }
  switch (RELEASE_CONFIG.currentPhase) {
    case 'alpha':
      return 'Internal / Closed Testing';
    case 'closed-beta':
      return 'Closed Beta Track';
    case 'open-beta':
      return 'Open Beta Track';
  }
}

function buildInviteSummaryText(data: SignupSubmission): string {
  const phase = getActivePhaseMeta();
  const editionLines = data.editions
    .map((ed) => `- ${ed.name} (${ed.versionTag}) -> ${ed.packageId}`)
    .join('\n');

  return [
    `Psycho Drive Tester Request [${phase.badgeLabel}]`,
    `Email: ${data.email}`,
    `Selected Editions:\n${editionLines}`,
    `Android Device: ${data.device || 'Not specified'}`,
    `Note / Channel: ${data.note || 'None'}`,
  ].join('\n\n');
}

function buildMailtoHref(data: SignupSubmission): string {
  const phase = getActivePhaseMeta();
  const editionNames = data.editions.map((ed) => ed.shortName).join(' + ');
  const subject = `[Psycho Drive ${phase.badgeLabel}] Tester Request — ${editionNames}`;
  const body = buildInviteSummaryText(data);
  return `mailto:${encodeURIComponent(SIGNUP_CONFIG.mailtoFallback)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

function renderPackageCards(): string {
  return EDITIONS.map((edition) => {
    const statusLabel = getTrackStatusLabel(edition);
    const linkAction =
      edition.playStoreUrl.trim().length > 0
        ? `<a
             class="btn btn--secondary btn--sm"
             href="${escapeHtml(edition.playStoreUrl)}"
             target="_blank"
             rel="noopener noreferrer"
           >Open Play Track</a>`
        : `<button
             type="button"
             class="btn btn--ghost btn--sm"
             data-quick-check="${escapeHtml(edition.id)}"
           >Select</button>`;

    return `
      <div class="package-card" style="--pkg-accent: ${escapeHtml(edition.accentColor)};">
        <img
          class="package-card__icon"
          src="${escapeHtml(edition.icon)}"
          alt="${escapeHtml(edition.shortName)} Android launcher icon"
          width="52"
          height="52"
          loading="lazy"
        />
        <div class="package-card__body">
          <div class="package-card__top">
            <strong class="package-card__name">${escapeHtml(edition.name)}</strong>
            <span class="package-card__status">${escapeHtml(statusLabel)}</span>
          </div>
          <div class="package-card__meta">
            <span>${escapeHtml(edition.versionTag)} · ${escapeHtml(edition.perspective)}</span>
            ${linkAction}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

export function initSignupForm(mount: HTMLElement): SignupController {
  const activePhase = getActivePhaseMeta();

  const editionCheckboxesHtml = EDITIONS.map(
    (edition) => `
      <label class="edition-check" style="--check-accent: ${escapeHtml(edition.accentColor)};">
        <input
          type="checkbox"
          name="editions"
          value="${escapeHtml(edition.id)}"
          data-edition-checkbox="${escapeHtml(edition.id)}"
        />
        <span>
          <span class="edition-check__title">${escapeHtml(edition.shortName)}</span>
          <span class="edition-check__sub">
            ${escapeHtml(edition.versionTag)} · ${escapeHtml(edition.subtitle)}
          </span>
        </span>
      </label>
    `
  ).join('');

  mount.innerHTML = `
    <div class="signup-layout">
      <div class="signup-card" id="signup-card-box">
        <form class="signup-form" id="alpha-signup-form" novalidate>
          <div class="field">
            <label class="field__label" for="signup-email">
              Google Play Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              class="field__input"
              id="signup-email"
              name="email"
              type="email"
              required
              autocomplete="email"
              placeholder="you@gmail.com (Google Play account email)"
            />
            <span class="field__hint">
              Used to whitelist your Google account on Google Play Internal / Closed Testing tracks.
            </span>
          </div>

          <div class="field">
            <div class="editions-select-head">
              <span class="field__label">Select Edition Track(s) *</span>
              <button
                type="button"
                class="btn btn--ghost btn--sm"
                id="select-all-editions-btn"
              >
                Select All 3 Editions
              </button>
            </div>
            <div class="edition-checks" role="group" aria-label="Choose Psycho Drive editions">
              ${editionCheckboxesHtml}
            </div>
          </div>

          <div class="field">
            <label class="field__label" for="signup-device">
              Android Device Model <span class="field__hint">(Optional)</span>
            </label>
            <input
              class="field__input"
              id="signup-device"
              name="device"
              type="text"
              maxlength="120"
              placeholder="e.g. Pixel 8 Pro, Galaxy S24, Nothing Phone (2)"
            />
          </div>

          <div class="field">
            <label class="field__label" for="signup-note">
              Tester Note or Preferred Feedback Channel <span class="field__hint">(Optional)</span>
            </label>
            <textarea
              class="field__textarea"
              id="signup-note"
              name="note"
              maxlength="500"
              placeholder="Discord handle, Android OS version, or camera preference..."
            ></textarea>
          </div>

          <div class="form-error" id="signup-error" role="alert" hidden></div>

          <button type="submit" class="btn btn--primary btn--block" id="signup-submit-btn">
            ${escapeHtml(activePhase.primaryCtaLabel)}
          </button>
        </form>

        <div class="signup-confirmation" id="signup-confirmation" hidden></div>
      </div>

      <aside class="tracks-panel" aria-label="Google Play Testing Packages">
        <h3 class="tracks-panel__title">Google Play Testing Tracks</h3>
        <p class="tracks-panel__subtitle">
          Each edition ships as its own Android app so you can install one or play all three side-by-side during ${escapeHtml(activePhase.badgeLabel)}.
        </p>
        <div class="package-cards">
          ${renderPackageCards()}
        </div>
      </aside>
    </div>
  `;

  const cardBox = mount.querySelector<HTMLElement>('#signup-card-box');
  const form = mount.querySelector<HTMLFormElement>('#alpha-signup-form');
  const emailInput = mount.querySelector<HTMLInputElement>('#signup-email');
  const deviceInput = mount.querySelector<HTMLInputElement>('#signup-device');
  const noteInput = mount.querySelector<HTMLTextAreaElement>('#signup-note');
  const errorBox = mount.querySelector<HTMLElement>('#signup-error');
  const submitBtn = mount.querySelector<HTMLButtonElement>('#signup-submit-btn');
  const selectAllBtn = mount.querySelector<HTMLButtonElement>('#select-all-editions-btn');
  const confirmationBox = mount.querySelector<HTMLElement>('#signup-confirmation');

  const checkboxes = Array.from(
    mount.querySelectorAll<HTMLInputElement>('[data-edition-checkbox]')
  );

  const showError = (message: string | null): void => {
    if (!errorBox) return;
    if (!message) {
      errorBox.hidden = true;
      errorBox.textContent = '';
      return;
    }
    errorBox.textContent = message;
    errorBox.hidden = false;
  };

  const getCheckedEditions = (): EditionConfig[] => {
    const selectedIds = new Set(
      checkboxes.filter((box) => box.checked).map((box) => box.value as EditionId)
    );
    return EDITIONS.filter((edition) => selectedIds.has(edition.id));
  };

  const renderConfirmation = (data: SignupSubmission, mode: 'webhook' | 'mailto'): void => {
    if (!form || !confirmationBox) return;

    const packageListHtml = data.editions
      .map(
        (ed) =>
          `<li><strong>${escapeHtml(ed.name)}</strong> (${escapeHtml(ed.versionTag)})</li>`
      )
      .join('');

    const discordButtonHtml =
      SIGNUP_CONFIG.discordUrl.trim().length > 0
        ? `<a
             class="btn btn--secondary btn--md"
             href="${escapeHtml(SIGNUP_CONFIG.discordUrl)}"
             target="_blank"
             rel="noopener noreferrer"
           >Join Tester Discord</a>`
        : '';

    const badgeText =
      mode === 'webhook' ? 'REQUEST TRANSMITTED' : 'INVITE SUMMARY READY';
    const headingText =
      mode === 'webhook'
        ? 'You are queued for Psycho Drive testing.'
        : 'Send or copy your tester request below.';
    const helperCopy =
      mode === 'webhook'
        ? 'Your edition picks and device info were sent. Watch your Google Play email inbox for your invite.'
        : `Click below to open a pre-filled email to ${escapeHtml(
            SIGNUP_CONFIG.mailtoFallback
          )} or copy your request summary.`;

    const mailtoButtonHtml =
      mode === 'mailto'
        ? `<a class="btn btn--primary btn--md" href="${escapeHtml(
            buildMailtoHref(data)
          )}">Send Pre-Filled Email</a>`
        : '';

    confirmationBox.innerHTML = `
      <span class="signup-confirmation__badge">${escapeHtml(badgeText)}</span>
      <h3 class="signup-confirmation__title">${escapeHtml(headingText)}</h3>
      <p class="section-subtitle">${helperCopy}</p>
      <div class="signup-confirmation__summary">
        <div><strong>Google Play Email:</strong> ${escapeHtml(data.email)}</div>
        <div>
          <strong>Selected Editions:</strong>
          <ul class="edition-highlights" style="margin-top: 0.4rem;">
            ${packageListHtml}
          </ul>
        </div>
        ${
          data.device
            ? `<div><strong>Android Device:</strong> ${escapeHtml(data.device)}</div>`
            : ''
        }
        ${data.note ? `<div><strong>Note:</strong> ${escapeHtml(data.note)}</div>` : ''}
      </div>
      <div class="signup-confirmation__actions">
        ${mailtoButtonHtml}
        <button type="button" class="btn btn--secondary btn--md" id="copy-invite-summary-btn">
          Copy Invite Summary
        </button>
        ${discordButtonHtml}
        <button type="button" class="btn btn--ghost btn--md" id="edit-signup-btn">
          Edit Request
        </button>
      </div>
    `;

    form.hidden = true;
    confirmationBox.hidden = false;

    const copyBtn = confirmationBox.querySelector<HTMLButtonElement>('#copy-invite-summary-btn');
    const editBtn = confirmationBox.querySelector<HTMLButtonElement>('#edit-signup-btn');
    const summaryText = buildInviteSummaryText(data);

    copyBtn?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(summaryText);
        copyBtn.textContent = 'Copied Summary!';
        window.setTimeout(() => {
          copyBtn.textContent = 'Copy Invite Summary';
        }, 2200);
      } catch {
        copyBtn.textContent = 'Copy Unavailable — Use Email';
      }
    });

    editBtn?.addEventListener('click', () => {
      confirmationBox.hidden = true;
      form.hidden = false;
      emailInput?.focus();
    });
  };

  selectAllBtn?.addEventListener('click', () => {
    for (const box of checkboxes) {
      box.checked = true;
    }
    showError(null);
  });

  mount.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const quickBtn = target.closest<HTMLButtonElement>('[data-quick-check]');
    if (!quickBtn) return;

    const id = quickBtn.dataset.quickCheck as EditionId | undefined;
    if (id) {
      preselectEdition(id);
    }
  });

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    showError(null);

    const email = emailInput?.value.trim() ?? '';
    if (!email || !EMAIL_PATTERN.test(email)) {
      showError('Please enter a valid Google Play email address so I can send a test invite.');
      emailInput?.focus();
      return;
    }

    const editions = getCheckedEditions();
    if (editions.length === 0) {
      showError('Please select at least one edition (Chase, Flat, or Ego) to test.');
      checkboxes[0]?.focus();
      return;
    }

    const submission: SignupSubmission = {
      email,
      editions,
      device: deviceInput?.value.trim() ?? '',
      note: noteInput?.value.trim() ?? '',
    };

    const endpoint = SIGNUP_CONFIG.endpointUrl.trim();
    if (endpoint.length === 0) {
      renderConfirmation(submission, 'mailto');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'TRANSMITTING REQUEST...';
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          phase: RELEASE_CONFIG.currentPhase,
          email: submission.email,
          editions: submission.editions.map((ed) => ({
            id: ed.id,
            name: ed.name,
            packageId: ed.packageId,
            versionTag: ed.versionTag,
          })),
          device: submission.device,
          note: submission.note,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      renderConfirmation(submission, 'webhook');
    } catch {
      showError(
        `Could not reach the signup endpoint right now. You can retry or email ${SIGNUP_CONFIG.mailtoFallback} directly.`
      );
      renderConfirmation(submission, 'mailto');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = activePhase.primaryCtaLabel;
      }
    }
  });

  const preselectEdition = (id: EditionId): void => {
    if (confirmationBox && form && !confirmationBox.hidden) {
      confirmationBox.hidden = true;
      form.hidden = false;
    }

    for (const box of checkboxes) {
      if (box.value === id) {
        box.checked = true;
      }
    }
    showError(null);

    const section = document.getElementById('pd-signup-inner') ?? document.getElementById('signup-card-box');
    section?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });

    if (cardBox) {
      cardBox.classList.remove('flash-highlight');
      void cardBox.offsetWidth;
      cardBox.classList.add('flash-highlight');
    }

    if (emailInput && emailInput.value.trim().length === 0) {
      emailInput.focus({ preventScroll: true });
    }
  };

  return { preselectEdition };
}
