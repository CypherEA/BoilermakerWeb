import { SITE_CONFIG } from './site.ts';

export type ReleasePhase = 'alpha' | 'closed-beta' | 'open-beta';

export type EditionId = 'chase' | 'flat' | 'ego';

export interface PhaseMeta {
  readonly id: ReleasePhase;
  readonly badgeLabel: string;
  readonly livePillText: string;
  readonly heroEyebrow: string;
  readonly heroHeadlineAccent: string;
  readonly primaryCtaLabel: string;
  readonly announcementText: string;
  readonly roadmapActiveIndex: 0 | 1 | 2;
}

export interface SignupConfig {
  readonly endpointUrl: string;
  readonly mailtoFallback: string;
  readonly discordUrl: string;
}

export interface SupportConfig {
  readonly patreonUrl: string;
  readonly buyMeACoffeeUrl: string;
  readonly headline: string;
  readonly description: string;
}

export interface EditionConfig {
  readonly id: EditionId;
  readonly name: string;
  readonly shortName: string;
  readonly subtitle: string;
  readonly tagline: string;
  readonly description: string;
  readonly packageId: string;
  readonly versionTag: string;
  readonly versionCode: number;
  readonly trackRole: 'Primary Edition' | 'Cockpit Edition';
  readonly perspective: string;
  readonly controls: string;
  readonly logo: string;
  readonly icon: string;
  readonly banner: string;
  readonly playStoreUrl: string;
  readonly accentColor: string;
  readonly highlights: readonly string[];
}

export interface GestureTierConfig {
  readonly tier: 1 | 2 | 3 | 4 | 5;
  readonly name: string;
  readonly threshold: number;
  readonly thresholdLabel: string;
  readonly cost: number;
  readonly input: string;
  readonly description: string;
  readonly accentColor: string;
}

export interface RageStageConfig {
  readonly stage: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  readonly range: string;
  readonly min: number;
  readonly max: number;
  readonly title: string;
  readonly color: string;
  readonly effectNote: string;
}

export type DriverCategory =
  | 'Courteous & Standard'
  | 'Disruptive'
  | 'Reckless'
  | 'Aggressive';

export interface DriverArchetypeConfig {
  readonly id: string;
  readonly name: string;
  readonly category: DriverCategory;
  readonly vibeLabel: string;
  readonly sparkLabel: string;
  readonly behavior: string;
  readonly accentColor: string;
}

export interface RoadmapPhaseConfig {
  readonly id: ReleasePhase;
  readonly index: 0 | 1 | 2;
  readonly title: string;
  readonly statusLabel: string;
  readonly summary: string;
  readonly milestones: readonly string[];
}

export const PHASE_META: Record<ReleasePhase, PhaseMeta> = {
  alpha: {
    id: 'alpha',
    badgeLabel: 'CLOSED ALPHA',
    livePillText: 'CLOSED ALPHA · CHASE & FLAT v8 · EGO v7',
    heroEyebrow: 'ANDROID CLOSED ALPHA · 3 EDITIONS',
    heroHeadlineAccent: 'TELEKINETIC ROAD RAGE',
    primaryCtaLabel: 'REQUEST ALPHA ACCESS',
    announcementText:
      'Closed Alpha is live on Android. Try Chase, Flat, or Ego — or install all three.',
    roadmapActiveIndex: 0,
  },
  'closed-beta': {
    id: 'closed-beta',
    badgeLabel: 'CLOSED BETA',
    livePillText: 'CLOSED BETA · INVITES OPEN',
    heroEyebrow: 'ANDROID CLOSED BETA',
    heroHeadlineAccent: 'WEAPONIZED FRUSTRATION',
    primaryCtaLabel: 'JOIN CLOSED BETA',
    announcementText: 'Closed Beta invite waves are open on Google Play Testing.',
    roadmapActiveIndex: 1,
  },
  'open-beta': {
    id: 'open-beta',
    badgeLabel: 'OPEN BETA',
    livePillText: 'OPEN BETA · PUBLIC TEST',
    heroEyebrow: 'ANDROID OPEN BETA',
    heroHeadlineAccent: 'SHATTER THE GRIDLOCK',
    primaryCtaLabel: 'PLAY OPEN BETA',
    announcementText: 'Open Beta is live for everyone on Android.',
    roadmapActiveIndex: 2,
  },
};

export const SIGNUP_CONFIG: SignupConfig = {
  endpointUrl: '',
  mailtoFallback: 'cypherea@gmail.com',
  discordUrl: '',
};

export const SUPPORT_CONFIG: SupportConfig = {
  patreonUrl: '',
  buyMeACoffeeUrl: SITE_CONFIG.buyMeACoffeeUrl,
  headline: 'Back the Project',
  description:
    "It's one guy and a laptop. A coffee helps.",
};

export const EDITIONS: readonly EditionConfig[] = [
  {
    id: 'chase',
    name: 'Psycho Drive: Chase',
    shortName: 'Chase',
    subtitle: 'Third-Person',
    tagline: 'Over-the-car chase camera built for speed.',
    description:
      'Trailing chase view framing traffic ahead so you can steer clean and launch cars with quick touch strikes.',
    packageId: 'com.CypherEA.PsychicRoadRage.Chase',
    versionTag: 'Alpha v8',
    versionCode: 8,
    trackRole: 'Primary Edition',
    perspective: 'Third-Person Chase',
    controls: 'Wheel + pedals, touch traffic',
    logo: './assets/logos/Logo_Chase.png',
    icon: './assets/icons/Icon_Chase_512.png',
    banner: './assets/generated/banner-chase.png',
    playStoreUrl: '',
    accentColor: '#9E00FF',
    highlights: [
      'Smooth trailing camera for weaving',
      'On-screen steering wheel + pedals',
      'Clean forward sightlines for combos',
    ],
  },
  {
    id: 'flat',
    name: 'Psycho Drive: Flat',
    shortName: 'Flat',
    subtitle: 'Top-Down',
    tagline: 'Overhead view built for multi-car touch combos.',
    description:
      'See every lane from straight above. Bridges turn see-through underneath so your touch canvas stays unobstructed.',
    packageId: 'com.CypherEA.PsychicRoadRage.TopDown',
    versionTag: 'Alpha v8',
    versionCode: 8,
    trackRole: 'Primary Edition',
    perspective: 'Top-Down Overhead',
    controls: 'Wheel + pedals, full-road gestures',
    logo: './assets/logos/Logo_Flat.png',
    icon: './assets/icons/Icon_Flat_512.png',
    banner: './assets/generated/banner-flat.png',
    playStoreUrl: '',
    accentColor: '#00E5FF',
    highlights: [
      'Spot cutters in every lane',
      'See-through highway overpasses',
      'Wide canvas for chain reactions',
    ],
  },
  {
    id: 'ego',
    name: 'Psycho Drive: Ego',
    shortName: 'Ego',
    subtitle: 'First-Person',
    tagline: 'Behind the wheel — every cutoff is personal.',
    description:
      'First-person cockpit view putting tailgaters and brake-checkers right in front of your windshield.',
    packageId: 'com.CypherEA.PsychicRoadRage.FirstPerson',
    versionTag: 'Alpha v7',
    versionCode: 7,
    trackRole: 'Cockpit Edition',
    perspective: 'First-Person Cockpit',
    controls: 'Wheel + pedals, windshield strikes',
    logo: './assets/logos/Logo_Ego.png',
    icon: './assets/icons/Icon_Ego_512.png',
    banner: './assets/generated/banner-ego.png',
    playStoreUrl: '',
    accentColor: '#FF0099',
    highlights: [
      'Face-to-face cockpit view',
      'Interactive wheel & pedals',
      'Close-range windshield strikes',
    ],
  },
];

export const GESTURE_TIERS: readonly GestureTierConfig[] = [
  {
    tier: 1,
    name: 'Tap / Bounce',
    threshold: 0,
    thresholdLabel: 'Always Ready',
    cost: 1,
    input: 'Single tap or hold',
    description: 'Pop annoying drivers straight off the asphalt.',
    accentColor: '#00E5FF',
  },
  {
    tier: 2,
    name: 'Bump / Squash',
    threshold: 20,
    thresholdLabel: 'Unlocks at 20%',
    cost: 5,
    input: 'Double tap',
    description: 'Slam a car flat into the pavement.',
    accentColor: '#00F3FF',
  },
  {
    tier: 3,
    name: 'Fling Airborne',
    threshold: 40,
    thresholdLabel: 'Unlocks at 40%',
    cost: 6,
    input: 'Drag & swipe',
    description: 'Grab a car and hurl it skyward.',
    accentColor: '#9E00FF',
  },
  {
    tier: 4,
    name: '2-Finger Slice',
    threshold: 60,
    thresholdLabel: 'Unlocks at 60%',
    cost: 7,
    input: 'Two-finger slash',
    description: 'Swipe across traffic with two fingers to slice cars in half.',
    accentColor: '#FF0099',
  },
  {
    tier: 5,
    name: '3-Finger Explode',
    threshold: 80,
    thresholdLabel: 'Unlocks at 80%',
    cost: 10,
    input: 'Three-finger spread',
    description: 'Detonate a psychic blast across nearby lanes.',
    accentColor: '#FF7300',
  },
];

export const RAGE_STAGES: readonly RageStageConfig[] = [
  { stage: 1, range: '0–12%', min: 0, max: 12, title: 'CALM DRIVER', color: '#00F3FF', effectNote: 'Tap / Bounce ready.' },
  { stage: 2, range: '13–25%', min: 13, max: 25, title: 'MILD ANNOYANCE', color: '#00E5FF', effectNote: 'Double-Tap Squash unlocks at 20%.' },
  { stage: 3, range: '26–37%', min: 26, max: 37, title: 'IRRITATED', color: '#AAFF00', effectNote: 'Traffic friction building.' },
  { stage: 4, range: '38–50%', min: 38, max: 50, title: 'HEATING UP', color: '#FFD700', effectNote: 'Drag & Fling unlocks at 40%.' },
  { stage: 5, range: '51–62%', min: 51, max: 62, title: 'ROAD RAGE', color: '#D000FF', effectNote: '2-Finger Slice unlocks at 60%.' },
  { stage: 6, range: '63–75%', min: 63, max: 75, title: 'PSYCHIC SURGE', color: '#9E00FF', effectNote: 'Energy surging.' },
  { stage: 7, range: '76–87%', min: 76, max: 87, title: 'SUPERCHARGED', color: '#FF6C00', effectNote: '3-Finger Explode unlocks at 80%.' },
  { stage: 8, range: '88–100%', min: 88, max: 100, title: 'MAX RAGE OVERLOAD', color: '#FF0055', effectNote: '100% triggers 5s slow-mo MAX RAGE: free powers & 10× score.' },
];

export const DRIVER_ARCHETYPES: readonly DriverArchetypeConfig[] = [
  { id: 'polite-pioneer', name: 'Polite Pioneer', category: 'Courteous & Standard', vibeLabel: 'Model Driver', sparkLabel: 'Calm Flow', behavior: 'Leaves space and merges cleanly.', accentColor: '#00F3FF' },
  { id: 'yielding-yogi', name: 'Yielding Yogi', category: 'Courteous & Standard', vibeLabel: 'Zen Cruiser', sparkLabel: 'Calm Flow', behavior: 'Yields right-of-way and keeps a wide cushion.', accentColor: '#00F3FF' },
  { id: 'careful-cruiser', name: 'Careful Cruiser', category: 'Courteous & Standard', vibeLabel: 'Predictable', sparkLabel: 'Low Spark', behavior: 'Signals early before every lane change.', accentColor: '#00E5FF' },
  { id: 'ambient-flow-follower', name: 'Flow Follower', category: 'Courteous & Standard', vibeLabel: 'Traffic Pace', sparkLabel: 'Low Spark', behavior: 'Matches surrounding lane speed.', accentColor: '#00E5FF' },
  { id: 'distracted-navigator', name: 'Distracted Driver', category: 'Courteous & Standard', vibeLabel: 'Unpredictable', sparkLabel: 'Mild Spark', behavior: 'Drifts in lane and brakes late.', accentColor: '#AAFF00' },
  { id: 'methodical-lane-keeper', name: 'Lane Keeper', category: 'Courteous & Standard', vibeLabel: 'Steady', sparkLabel: 'Low Spark', behavior: 'Stays locked in one middle or right lane.', accentColor: '#00E5FF' },
  { id: 'left-lane-camper', name: 'Left-Lane Camper', category: 'Disruptive', vibeLabel: 'Lane Hog', sparkLabel: 'Medium Spark', behavior: 'Crawls in the fast lane and backs up traffic.', accentColor: '#FFD700' },
  { id: 'late-merge-opportunist', name: 'Late-Merge Cutter', category: 'Disruptive', vibeLabel: 'Queue Jumper', sparkLabel: 'Medium Spark', behavior: 'Cuts across solid lines at the last second.', accentColor: '#FFD700' },
  { id: 'elastic-velocity-oscillator', name: 'Speed Yo-Yo', category: 'Disruptive', vibeLabel: 'Traffic Jammer', sparkLabel: 'Medium Spark', behavior: 'Speeds up and slows down randomly.', accentColor: '#FFD700' },
  { id: 'high-speed-weaver', name: 'High-Speed Weaver', category: 'Reckless', vibeLabel: 'Zero Blinkers', sparkLabel: 'High Spark', behavior: 'Slaloms between lanes without signaling.', accentColor: '#FF7300' },
  { id: 'chronic-tailgater', name: 'Chronic Tailgater', category: 'Reckless', vibeLabel: 'Bumper Rider', sparkLabel: 'High Spark', behavior: 'Rides inches off bumpers flashing high beams.', accentColor: '#FF7300' },
  { id: 'shoulder-bypass-runner', name: 'Shoulder Runner', category: 'Reckless', vibeLabel: 'Rule Breaker', sparkLabel: 'High Spark', behavior: 'Blasts down the shoulder to skip traffic.', accentColor: '#FF7300' },
  { id: 'brake-checking-punisher', name: 'Brake-Check Punisher', category: 'Aggressive', vibeLabel: 'Road Bully', sparkLabel: 'Max Spark', behavior: 'Cuts in front and slams the brakes.', accentColor: '#FF0055' },
  { id: 'hyper-aggressive-gap-squeezer', name: 'Gap Squeezer', category: 'Aggressive', vibeLabel: 'Spiteful', sparkLabel: 'Max Spark', behavior: 'Dives into tiny gaps and blocks merges.', accentColor: '#FF0055' },
  { id: 'road-rage-blocker', name: 'Road-Rage Blocker', category: 'Aggressive', vibeLabel: 'Highway Menace', sparkLabel: 'Max Spark', behavior: 'Actively blocks passing cars.', accentColor: '#FF0055' },
];

export const ROADMAP_PHASES: readonly RoadmapPhaseConfig[] = [
  {
    id: 'alpha',
    index: 0,
    title: 'Closed Alpha',
    statusLabel: 'Live Now',
    summary: 'Chase v8, Flat v8, and Ego v7 with all 5 powers, 4 traffic levels, and Mayhem mode.',
    milestones: ['4 difficulty levels + 4 traffic densities', 'All 5 gestures + 5s MAX RAGE', '15 AI driver personalities'],
  },
  {
    id: 'closed-beta',
    index: 1,
    title: 'Closed Beta',
    statusLabel: 'Next Wave',
    summary: 'Expanded invites, new highway layouts, and tuning from Alpha feedback.',
    milestones: ['Larger Android tester waves', 'More road interchanges', 'Balance & control polish'],
  },
  {
    id: 'open-beta',
    index: 2,
    title: 'Open Beta',
    statusLabel: 'Public Test',
    summary: 'Public Google Play access across all three perspectives.',
    milestones: ['Open Play Store Beta links', 'Score leaderboards', 'Final audio/visual polish'],
  },
];

export const HERO_BANNER = './assets/generated/hero-highway.png';

export const RELEASE_CONFIG = {
  currentPhase: 'alpha' as ReleasePhase,
  phaseMeta: PHASE_META,
  signup: SIGNUP_CONFIG,
  support: SUPPORT_CONFIG,
  editions: EDITIONS,
  gestureTiers: GESTURE_TIERS,
  rageStages: RAGE_STAGES,
  driverArchetypes: DRIVER_ARCHETYPES,
  roadmapPhases: ROADMAP_PHASES,
  heroBanner: HERO_BANNER,
} as const;

export function getActivePhaseMeta(phase: ReleasePhase = RELEASE_CONFIG.currentPhase): PhaseMeta {
  return PHASE_META[phase];
}

export interface KronosGridLayer {
  readonly order: string;
  readonly layer: string;
  readonly role: string;
  readonly effect: string;
}

export interface KronosSquadMember {
  readonly role: string;
  readonly codename: string;
  readonly archetype: string;
  readonly summary: string;
}

export interface TechnomageAbility {
  readonly key: string;
  readonly name: string;
  readonly kind: string;
  readonly description: string;
}

export const KRONOS_RTT = {
  title: 'KRONOS RTT',
  subtitle: 'Cyberpunk Real-Time Tactics · Unity DOTS / ECS',
  status: 'DESIGN & DOTS PROTOTYPING',
  tagline:
    'Commandos-style isometric real-time tactics against KRONOS — a predictive AI you defeat by blinding its sensors, relays, and power grid.',
  literaryOrigin:
    'Inspired by Dan Simmons’ Hyperion (the OCS:HTN tactical network that “dreams” war) and Project NIV.',
  verticalSlice: 'Vertical Slice: "Blackout Protocol" — 3-stage block takedown',
  gridLayers: [
    { order: '01', layer: 'Sensors', role: 'Cameras, LiDAR, biometric gates', effect: 'Spoofed by the Technomage with clean-room loops.' },
    { order: '02', layer: 'Comm Relays', role: 'Swarm sync & heatmap uplinks', effect: 'Severing relays breaks coordinated squads into isolated units.' },
    { order: '03', layer: 'Power Feeds', role: 'Sub-grid transformers & turrets', effect: 'Overloaded to trigger cascading block blackouts.' },
    { order: '04', layer: 'Data Centers', role: 'KRONOS Utility AI & Dreaming Fog', effect: 'Creates dead zones where KRONOS can no longer predict moves.' },
  ] as readonly KronosGridLayer[],
  dotsArchitecture: {
    title: 'DOTS Agents & Multi-Spectrum Stealth',
    summary:
      'Built on Unity DOTS / ECS ([BurstCompile], ISystem, IJobEntity) for dense city simulation, power/data propagation, and swarm-vs-friction AI.',
    highlights: [
      'ECS systems: GroundSanctuaryAuraSystem & KronosPerceptionSystem',
      'Three stealth layers: Optical, EM/Network, and Predictive Heatmap',
      'Dreaming Fog of War projects intercept paths until relays go dark',
      'Cutting uplinks turns synchronized swarms into uncoordinated patrols',
    ],
  },
  squad: [
    {
      role: 'Technomage',
      codename: 'Lilach · QARIN / SHAMS',
      archetype: 'Perception Warfare',
      summary:
        'Yemeni-heritage infiltrator wearing phased-array cyan hoop antennas and metamaterial circuit-filigree weave. Feeds KRONOS false telemetry.',
    },
    {
      role: 'Hacker',
      codename: 'Sub-Grid Specialist',
      archetype: 'Network Disruption',
      summary: 'Pings hidden nodes, hijacks smart-city utilities, and flips automated defenses.',
    },
    {
      role: 'Sniper',
      codename: 'Kinetic Overwatch',
      archetype: 'Hardware Sabotage',
      summary: 'Long-range sync takedowns on LoS relays and power transformers during blackouts.',
    },
  ] as readonly KronosSquadMember[],
  technomageKit: {
    telemetryNote:
      'Diegetic earpiece color tracks stealth state: Cyan (Masked), Magenta (Channeling), Red (Compromised).',
    abilities: [
      { key: 'Passive', name: 'Metamaterial Weave', kind: 'Stealth', description: 'Scatters LiDAR/thermal scans, delaying optical detection by +1.5s.' },
      { key: 'Q', name: 'Adversarial Halo', kind: 'Optical Spoof', description: 'Freezes a camera, turret, or drone cone with a 10s clean-room loop.' },
      { key: 'W', name: 'Ground-State Sanctuary', kind: 'Aura', description: 'Kneeling 4m mandala hiding squadmates from optical and thermal sweeps.' },
      { key: 'E', name: 'Mirage Injection', kind: 'AR Lure', description: 'Hacks a guard’s visor to project a decoy and pull units out of formation.' },
      { key: 'R', name: 'KRONOS Blindspot', kind: 'Ultimate', description: '8s double-ring telemetry blackout for loud Sniper/Hacker takedowns.' },
    ] as readonly TechnomageAbility[],
  },
} as const;

export interface LegacyGameProject {
  readonly id: string;
  readonly name: string;
  readonly era: string;
  readonly stack: string;
  readonly summary: string;
  readonly linkLabel: string;
  readonly linkHref: string;
  readonly isExternal: boolean;
}

export const LEGACY_GAMES: readonly LegacyGameProject[] = [
  {
    id: 'project-niv',
    name: 'Project NIV (Nunc Id Vides)',
    era: '2016 · Unity RTS & AR/VR',
    stack: 'Unity · ECS · Google VR / Vuforia AR',
    summary:
      'RTS prototype inspired by Person of Interest’s “God Mode” and Attentional Resources Theory — the conceptual ancestor to KRONOS RTT.',
    linkLabel: 'Read Post →',
    linkHref: '#/blog/nunc-id-vides-nunc-ne-vides',
    isExternal: false,
  },
  {
    id: 'caracri',
    name: 'Caracri',
    era: '2016 · Turn-Based Strategy',
    stack: 'LibGDX · Web / Android / Desktop',
    summary: 'Cross-platform Go-inspired strategy game built with a friend on LibGDX.',
    linkLabel: 'Read Welcome Post →',
    linkHref: '#/blog/welcome-to-my-blog',
    isExternal: false,
  },
  {
    id: 'fort-triumph',
    name: 'Fort Triumph',
    era: '2016 · Tactics RPG',
    stack: 'Unity · Turn-Based Tactics',
    summary: 'Fantasy turn-based tactics RPG collaboration.',
    linkLabel: 'forttriumph.com ↗',
    linkHref: 'http://forttriumph.com/',
    isExternal: true,
  },
  {
    id: 'tiberian-fictionverse',
    name: 'Tiberian Fictionverse',
    era: '1999–2014 · C&C Lore',
    stack: 'Westwood / EA Story Bible',
    summary: 'Canon of Command & Conquer, Tiberium Parchments, and GDI/Nod Mobility Doctrine.',
    linkLabel: 'Open Encyclopedia →',
    linkHref: '#/realms/tiberian',
    isExternal: false,
  },
];
