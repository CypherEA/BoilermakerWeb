import {
  DRIVER_ARCHETYPES,
  GESTURE_TIERS,
  RAGE_STAGES,
  type DriverCategory,
  type RageStageConfig,
} from '../../config/games.ts';
import { escapeHtml } from '../../utils/dom.ts';

interface PresetOption {
  readonly value: number;
  readonly label: string;
}

const PRESETS: readonly PresetOption[] = [
  { value: 0, label: '0% Calm' },
  { value: 25, label: '25% Squash' },
  { value: 50, label: '50% Fling' },
  { value: 75, label: '75% Slice' },
  { value: 100, label: '100% MAX RAGE' },
];

type FilterOption = 'All' | DriverCategory;

const FILTER_OPTIONS: ReadonlyArray<{ readonly id: FilterOption; readonly label: string }> = [
  { id: 'All', label: `All (${DRIVER_ARCHETYPES.length})` },
  { id: 'Courteous & Standard', label: 'Courteous & Standard (6)' },
  { id: 'Disruptive', label: 'Disruptive (3)' },
  { id: 'Reckless', label: 'Reckless (3)' },
  { id: 'Aggressive', label: 'Aggressive (3)' },
];

function getStageForEnergy(energy: number): RageStageConfig {
  return (
    RAGE_STAGES.find((stage) => energy >= stage.min && energy <= stage.max) ??
    RAGE_STAGES[RAGE_STAGES.length - 1]
  );
}

function renderGestureCards(energy: number): string {
  const isMaxRage = energy >= 100;

  return GESTURE_TIERS.map((tier) => {
    const unlocked = energy >= tier.threshold;
    const statusText = unlocked
      ? isMaxRage
        ? 'OVERDRIVE FREE'
        : 'UNLOCKED'
      : `LOCKED · ${tier.threshold}%`;
    const costText = isMaxRage ? '0% FREE' : `-${tier.cost}% Energy`;

    return `
      <article
        class="gesture-card ${unlocked ? 'is-unlocked' : 'is-locked'}"
        style="--tier-accent: ${escapeHtml(tier.accentColor)};"
      >
        <div class="gesture-card__head">
          <span class="gesture-card__tier">Tier ${tier.tier}</span>
          <span class="gesture-card__status">${escapeHtml(statusText)}</span>
        </div>
        <h3 class="gesture-card__name">${escapeHtml(tier.name)}</h3>
        <div class="gesture-card__input">${escapeHtml(tier.input)}</div>
        <p class="gesture-card__desc">${escapeHtml(tier.description)}</p>
        <div class="gesture-card__footer">
          <span>${escapeHtml(tier.thresholdLabel)}</span>
          <span class="gesture-card__cost ${isMaxRage ? 'is-free' : ''}">${escapeHtml(costText)}</span>
        </div>
      </article>
    `;
  }).join('');
}

function renderArchetypes(filter: FilterOption): string {
  const items =
    filter === 'All'
      ? DRIVER_ARCHETYPES
      : DRIVER_ARCHETYPES.filter((driver) => driver.category === filter);

  return items
    .map(
      (driver) => `
      <article
        class="archetype-card"
        style="--driver-accent: ${escapeHtml(driver.accentColor)};"
      >
        <div class="archetype-card__head">
          <h4 class="archetype-card__name">${escapeHtml(driver.name)}</h4>
          <span class="archetype-card__tier">${escapeHtml(driver.category)}</span>
        </div>
        <p class="archetype-card__behavior">${escapeHtml(driver.behavior)}</p>
        <div class="archetype-card__gains">
          <div class="gain-chip">
            Road Vibe
            <strong>${escapeHtml(driver.vibeLabel)}</strong>
          </div>
          <div class="gain-chip">
            Rage Spark
            <strong>${escapeHtml(driver.sparkLabel)}</strong>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

export function initRageSimulator(mount: HTMLElement): void {
  let energy = 45;
  let activeFilter: FilterOption = 'All';

  const presetButtonsHtml = PRESETS.map(
    (preset) => `
      <button
        type="button"
        class="preset-btn"
        data-rage-preset="${preset.value}"
      >${escapeHtml(preset.label)}</button>
    `
  ).join('');

  const filterButtonsHtml = FILTER_OPTIONS.map(
    (opt) => `
      <button
        type="button"
        class="filter-pill"
        data-driver-filter="${escapeHtml(opt.id)}"
        aria-pressed="${opt.id === activeFilter ? 'true' : 'false'}"
      >${escapeHtml(opt.label)}</button>
    `
  ).join('');

  const pipsHtml = RAGE_STAGES.map(
    (stage) => `
      <span
        class="rage-stage-pip"
        data-stage-pip="${stage.stage}"
        style="--pip-color: ${escapeHtml(stage.color)};"
        title="Stage ${stage.stage}: ${escapeHtml(stage.title)} (${escapeHtml(stage.range)})"
      ></span>
    `
  ).join('');

  mount.innerHTML = `
    <div class="rage-sim" id="powers-simulator">
      <div class="rage-sim__top">
        <div>
          <div class="rage-sim__meter-head">
            <label class="rage-sim__label" for="rage-energy-slider">
              Psychic Energy Simulator
            </label>
            <output class="rage-sim__readout" id="rage-energy-output" for="rage-energy-slider">
              45%
            </output>
          </div>
          <input
            type="range"
            id="rage-energy-slider"
            class="rage-slider"
            min="0"
            max="100"
            step="1"
            value="${energy}"
            aria-label="Simulate Psychic Energy percentage"
          />
          <div class="rage-presets" role="group" aria-label="Quick energy level presets">
            ${presetButtonsHtml}
          </div>
        </div>

        <div class="rage-stage-card" id="rage-stage-card" aria-live="polite">
          <div class="rage-stage-card__meta">
            <span class="rage-stage-badge" id="rage-stage-badge">STAGE 4 / 8</span>
            <span class="rage-stage-card__range" id="rage-stage-range">38–50%</span>
          </div>
          <h3 class="rage-stage-card__title" id="rage-stage-title">HEATING UP</h3>
          <p class="rage-stage-card__note" id="rage-stage-note"></p>
          <div class="rage-stage-dots" aria-hidden="true">${pipsHtml}</div>
        </div>
      </div>

      <div class="rage-alert-banner" id="rage-alert-banner" hidden>
        MAX RAGE ACTIVE · 5s SLOW-MO · 10× SCORE · FREE POWERS
      </div>

      <div class="gesture-grid" id="gesture-tiers-grid" aria-live="polite"></div>
    </div>

    <div class="archetypes-wrap">
      <div class="archetypes-header">
        <div>
          <h3 class="archetypes-title">Highway Drivers</h3>
          <p class="section-subtitle">
            Polite commuters alongside lane hogs, tailgaters, and brake-checkers.
          </p>
        </div>
        <div class="filter-pills" role="group" aria-label="Filter drivers by personality group">
          ${filterButtonsHtml}
        </div>
      </div>
      <div class="archetypes-grid" id="archetypes-grid"></div>
    </div>
  `;

  const simContainer = mount.querySelector<HTMLElement>('#powers-simulator');
  const slider = mount.querySelector<HTMLInputElement>('#rage-energy-slider');
  const output = mount.querySelector<HTMLOutputElement>('#rage-energy-output');
  const stageBadge = mount.querySelector<HTMLElement>('#rage-stage-badge');
  const stageRange = mount.querySelector<HTMLElement>('#rage-stage-range');
  const stageTitle = mount.querySelector<HTMLElement>('#rage-stage-title');
  const stageNote = mount.querySelector<HTMLElement>('#rage-stage-note');
  const alertBanner = mount.querySelector<HTMLElement>('#rage-alert-banner');
  const gestureGrid = mount.querySelector<HTMLElement>('#gesture-tiers-grid');
  const archetypesGrid = mount.querySelector<HTMLElement>('#archetypes-grid');

  const presetBtns = Array.from(mount.querySelectorAll<HTMLButtonElement>('[data-rage-preset]'));
  const stagePips = Array.from(mount.querySelectorAll<HTMLElement>('[data-stage-pip]'));
  const filterBtns = Array.from(mount.querySelectorAll<HTMLButtonElement>('[data-driver-filter]'));

  const syncSimulator = (nextEnergy: number): void => {
    energy = Math.max(0, Math.min(100, Math.round(nextEnergy)));
    const stage = getStageForEnergy(energy);
    const isMax = energy === 100;

    if (slider && slider.value !== String(energy)) {
      slider.value = String(energy);
    }
    if (output) output.textContent = `${energy}%`;
    if (stageBadge) stageBadge.textContent = `STAGE ${stage.stage} / ${RAGE_STAGES.length}`;
    if (stageRange) stageRange.textContent = stage.range;
    if (stageTitle) stageTitle.textContent = stage.title;
    if (stageNote) stageNote.textContent = stage.effectNote;

    if (simContainer) {
      if (isMax) {
        simContainer.setAttribute('data-rage', 'max');
      } else {
        simContainer.removeAttribute('data-rage');
      }
      simContainer.style.setProperty('--sim-accent', stage.color);
      simContainer.style.setProperty('--sim-border', `${stage.color}70`);
      simContainer.style.setProperty('--sim-bg-tint', `${stage.color}14`);
    }

    if (alertBanner) {
      alertBanner.hidden = !isMax;
    }

    for (const pip of stagePips) {
      const pipStage = Number(pip.dataset.stagePip ?? '0');
      pip.classList.toggle('is-lit', pipStage <= stage.stage);
    }

    for (const btn of presetBtns) {
      const presetVal = Number(btn.dataset.ragePreset ?? '-1');
      btn.classList.toggle('is-active', presetVal === energy);
    }

    if (gestureGrid) {
      gestureGrid.innerHTML = renderGestureCards(energy);
    }
  };

  const syncArchetypes = (filter: FilterOption): void => {
    activeFilter = filter;
    for (const btn of filterBtns) {
      const isPressed = btn.dataset.driverFilter === filter;
      btn.setAttribute('aria-pressed', isPressed ? 'true' : 'false');
    }
    if (archetypesGrid) {
      archetypesGrid.innerHTML = renderArchetypes(filter);
    }
  };

  slider?.addEventListener('input', () => {
    syncSimulator(Number(slider.value));
  });

  for (const btn of presetBtns) {
    btn.addEventListener('click', () => {
      syncSimulator(Number(btn.dataset.ragePreset ?? '0'));
    });
  }

  for (const btn of filterBtns) {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.driverFilter as FilterOption | undefined;
      if (filter) syncArchetypes(filter);
    });
  }

  syncSimulator(energy);
  syncArchetypes(activeFilter);
}
