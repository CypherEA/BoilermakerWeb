import { ROADMAP_PHASES, getActivePhaseMeta } from '../../config/games.ts';
import { escapeHtml } from '../../utils/dom.ts';

export function initRoadmap(mount: HTMLElement): void {
  const activeMeta = getActivePhaseMeta();
  const activeIdx = activeMeta.roadmapActiveIndex;

  const stepsHtml = ROADMAP_PHASES.map((phase) => {
    let stateClass = 'roadmap-step--upcoming';
    let stateText = 'UPCOMING';

    if (phase.index < activeIdx) {
      stateClass = 'roadmap-step--completed';
      stateText = 'COMPLETED';
    } else if (phase.index === activeIdx) {
      stateClass = 'roadmap-step--active';
      stateText = 'CURRENT PHASE';
    }

    const milestonesHtml = phase.milestones
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    return `
      <article class="roadmap-step ${stateClass}" aria-current="${phase.index === activeIdx ? 'step' : 'false'}">
        <div class="roadmap-step__top">
          <span class="roadmap-step__num">PHASE 0${phase.index + 1}</span>
          <span class="roadmap-step__state">${escapeHtml(stateText)}</span>
        </div>
        <h3 class="roadmap-step__title">${escapeHtml(phase.title)}</h3>
        <div class="roadmap-step__sub">${escapeHtml(phase.statusLabel)}</div>
        <p class="roadmap-step__summary">${escapeHtml(phase.summary)}</p>
        <ul class="roadmap-step__milestones">
          ${milestonesHtml}
        </ul>
      </article>
    `;
  }).join('');

  mount.innerHTML = `<div class="roadmap-grid">${stepsHtml}</div>`;
}
