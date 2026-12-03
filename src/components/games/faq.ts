import { escapeHtml } from '../../utils/dom.ts';

interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'ab-testing',
    question: 'What is the A/B testing between Chase, Flat, and Ego?',
    answer:
      "I don't know which camera is best yet. Chase (third-person), Flat (top-down), and Ego (cockpit) are all live in Alpha so you can help me find out.",
  },
  {
    id: 'play-all-three',
    question: 'Can I install and play all three editions on the same phone?',
    answer:
      'Yes. Chase, Flat, and Ego are separate Android apps, so all three install cleanly side-by-side on the same phone without replacing each other.',
  },
  {
    id: 'how-it-plays',
    question: 'How do driving and psychic powers work?',
    answer:
      'You steer freely with an on-screen steering wheel and gas & brake pedals while navigating crowded highways. Watching terrible drivers builds Psychic Energy, letting you tap, squash, fling, slice, or explode cars right off the road.',
  },
  {
    id: 'modes-and-traffic',
    question: 'What modes are already playable in the Closed Alpha?',
    answer:
      'All 5 touch powers, 10× slow-mo MAX RAGE mode, 4 traffic levels (from Light up to 135-car Gridlock), and 4 difficulty levels — including unlockable Mayhem mode — are live in Alpha right now.',
  },
  {
    id: 'release-progression',
    question: 'How does the Alpha move into Closed Beta and Open Beta?',
    answer:
      'Closed Alpha focuses on gameplay feel and A/B perspective feedback across early tester waves. Closed Beta opens wider invites, extra highway layouts, and power balance tuning, followed by Open Beta for public Google Play testing.',
  },
  {
    id: 'android-requirements',
    question: 'What Android phone do I need to join the playtest?',
    answer:
      'Any modern Android phone running Android 8.0 or newer with multi-touch support so you can pull off 2-finger Slice and 3-finger Explode powers.',
  },
];

export function initFaq(mount: HTMLElement): void {
  const itemsHtml = FAQ_ITEMS.map((item, idx) => {
    const isOpen = idx === 0;
    return `
      <div class="faq-item" data-faq-item data-open="${isOpen ? 'true' : 'false'}">
        <button
          type="button"
          class="faq-trigger"
          id="faq-trigger-${escapeHtml(item.id)}"
          aria-expanded="${isOpen ? 'true' : 'false'}"
          aria-controls="faq-panel-${escapeHtml(item.id)}"
        >
          <span>${escapeHtml(item.question)}</span>
          <span class="faq-trigger__icon" aria-hidden="true">+</span>
        </button>
        <div
          class="faq-panel"
          id="faq-panel-${escapeHtml(item.id)}"
          role="region"
          aria-labelledby="faq-trigger-${escapeHtml(item.id)}"
          ${isOpen ? '' : 'hidden'}
        >
          <p>${escapeHtml(item.answer)}</p>
        </div>
      </div>
    `;
  }).join('');

  mount.innerHTML = `<div class="faq-list">${itemsHtml}</div>`;

  const triggers = Array.from(mount.querySelectorAll<HTMLButtonElement>('.faq-trigger'));
  for (const trigger of triggers) {
    trigger.addEventListener('click', () => {
      const parent = trigger.closest<HTMLElement>('[data-faq-item]');
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!parent || !panel) return;

      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const nextExpanded = !expanded;

      trigger.setAttribute('aria-expanded', nextExpanded ? 'true' : 'false');
      parent.setAttribute('data-open', nextExpanded ? 'true' : 'false');
      panel.hidden = !nextExpanded;
    });
  }
}
