import type { YouTubeVideoItem } from '../utils/youtube.ts';

export interface ShowCharacter {
  readonly name: string;
  readonly role: string;
  readonly summary: string;
}

export const CYBER_CENTER_SHOW = {
  title: 'THE CYBER CENTER',
  format: 'Workplace Drama · 6–8 Episodes × 60′',
  status: 'IN DEVELOPMENT',
  logline:
    'When a state-sponsored cyberattack breaches a major defense contractor, the young, under-appreciated team at its Cyber Center discovers the real enemy isn’t the one inside the network — it’s the institution that made the attack inevitable.',
  tone: 'The Newsroom meets Zero Day, with the institutional dread of Kathryn Bigelow’s A House of Dynamite.',
  acts: [
    {
      label: 'THE PLEDGE',
      text: 'At Kestrel Aerospace & Defense, the CSOC is a glass box full of twenty-somethings who hold the legal obligation to protect a defense contractor — and none of the authority to do it. Their director, Nate Foster, is sharp, weary, and drowning in institutional knowledge no one wants to hear.',
    },
    {
      label: 'THE TURN',
      text: 'A state-sponsored breach hits Kestrel’s Autonomous Vehicle Division through an unpatched gateway. The CSOC mobilizes; AVD locks them out, steals their intel, and weaponizes HR complaints. The clock runs while everyone argues jurisdiction.',
    },
    {
      label: 'THE PRESTIGE',
      text: 'Nate and Alex Mercer finally breach AVD’s defenses — not the hackers’, their own company’s. Inside they find negligence baked into policy, vulnerabilities requested by executives, and a cover-up already in motion.',
    },
  ],
  whyNow:
    'Nation-state cyberattacks hit the news every morning and vanish by lunch. Nobody sees the twenty-three-year-old analyst who spotted it first or the director told to stand down.',
  whyMe:
    'TV always shows a hoodie typing green code in the dark. Real cybersecurity is fighting your own company’s ego and HR department for permission to put out the fire. Before becoming a CISO, I was a CSOC Director and Incident Manager who lived the breach behind Season 1.',
  characters: [
    {
      name: 'NATE FOSTER',
      role: 'CSOC Director',
      summary:
        'Sharp, weary, twice-exceptional. The reluctant leader who hates politics but has to play them.',
    },
    {
      name: 'ALEX MERCER',
      role: 'Shift Supervisor',
      summary:
        'Headstrong, fiercely competent enforcer. Acts when diplomacy fails — and diplomacy fails a lot.',
    },
    {
      name: 'WYATT REED',
      role: 'CISO',
      summary:
        'Profane, protective bull in a china shop running a quiet long game to claim real authority.',
    },
    {
      name: 'RILEY QUINN',
      role: 'Rookie Analyst',
      summary:
        'Twenty years old, two months in, first to spot the anomaly. Still has hope. Give it a minute.',
    },
    {
      name: 'PRESTON WEBB',
      role: 'Head of IT, AVD',
      summary:
        'Smart, territorial, terrified HQ will swallow his fiefdom whole.',
    },
  ] as readonly ShowCharacter[],
  narrativeCsocHighlights: [
    {
      title: 'Season 1 Episodes & Beat Sheets',
      detail:
        'Writers’ room drafts covering Strickland Lockout, Hostile Ground (Parts 1 & 2), Monday Morning Hangover, and The Blind Run.',
    },
    {
      title: 'CSOC & DSDE Grounding',
      detail:
        'Every procedure on screen comes from SOPs I wrote for real SOCs, paired with DSDE incident response playbooks.',
    },
    {
      title: 'AI Scene Tests',
      detail:
        'AI-made scene tests and English/Hebrew pitch materials, so you can see it before anyone shoots it.',
    },
  ],
} as const;

export const FEATURED_TEASER: YouTubeVideoItem = {
  id: 'JH3dnFXQAMM',
  title: 'The Cyber Center - Full Teaser',
  duration: '2:54',
  category: 'cyber-center',
  format: 'video',
  note: 'Series proof-of-concept teaser — Kestrel CSOC, the breach, and the turf war.',
  watchUrl: 'https://www.youtube.com/watch?v=JH3dnFXQAMM',
};

export const YOUTUBE_VIDEOS: readonly YouTubeVideoItem[] = [
  FEATURED_TEASER,
  {
    id: 'gZ6hwcNcF7c',
    title: 'The PornHub Rule',
    duration: '1:24',
    category: 'cyber-center',
    format: 'video',
    note: 'CSOC scene study.',
    watchUrl: 'https://www.youtube.com/watch?v=gZ6hwcNcF7c',
  },
  {
    id: 'GrMF-pcbGIQ',
    title: 'The Ice Cube Crumbles',
    duration: '0:51',
    category: 'cyber-center',
    format: 'video',
    note: 'Incident pressure pre-vis.',
    watchUrl: 'https://www.youtube.com/watch?v=GrMF-pcbGIQ',
  },
  {
    id: 'hOoiVHCeSVU',
    title: 'Backdoor? Gross!',
    duration: '0:43',
    category: 'cyber-center',
    format: 'video',
    note: 'Night-shift discovery beat.',
    watchUrl: 'https://www.youtube.com/watch?v=hOoiVHCeSVU',
  },
  {
    id: 'I1jCmpdz2kk',
    title: "Now She's Yelling!",
    duration: '0:44',
    category: 'cyber-center',
    format: 'video',
    note: 'Jurisdictional fallout scene.',
    watchUrl: 'https://www.youtube.com/watch?v=I1jCmpdz2kk',
  },
  {
    id: 'dQlSR5Wuvmw',
    title: 'Riley and Alex find the Backdoor - Updated',
    duration: '0:44',
    category: 'cyber-center',
    format: 'video',
    note: 'Updated cut — tracing the AVD gateway.',
    watchUrl: 'https://www.youtube.com/watch?v=dQlSR5Wuvmw',
  },
  {
    id: 'peB6QZ8IdPc',
    title: 'Riley and Alex Find the Backdoor',
    duration: '0:43',
    category: 'cyber-center',
    format: 'video',
    note: 'First pass — Riley & Alex on shift.',
    watchUrl: 'https://www.youtube.com/watch?v=peB6QZ8IdPc',
  },
  {
    id: 'abDM2BQjxRo',
    title: 'AI For Deeper Writing',
    duration: '0:31',
    category: 'craft-ai',
    format: 'video',
    note: 'Stress-testing subtext and character psychology.',
    watchUrl: 'https://www.youtube.com/watch?v=abDM2BQjxRo',
  },
  {
    id: 'Aus2zxG85EY',
    title: 'Psychological Deconstruction',
    duration: '1:16',
    category: 'craft-ai',
    format: 'video',
    note: 'Character motive and institutional pressure.',
    watchUrl: 'https://www.youtube.com/watch?v=Aus2zxG85EY',
  },
  {
    id: 'AyXl7j0WgQM',
    title: 'The AI Dialectic - Part 1',
    duration: 'Short',
    category: 'craft-ai',
    format: 'short',
    note: 'Short on AI-assisted storytelling.',
    watchUrl: 'https://www.youtube.com/shorts/AyXl7j0WgQM',
  },
  {
    id: 'ofYGg7I3DO4',
    title: 'Psychological Deconstruction (Short)',
    duration: 'Short',
    category: 'craft-ai',
    format: 'short',
    note: 'Vertical cut.',
    watchUrl: 'https://www.youtube.com/shorts/ofYGg7I3DO4',
  },
  {
    id: 'IeP5x8ny988',
    title: 'LetMeKnow',
    duration: 'Short',
    category: 'craft-ai',
    format: 'short',
    note: 'Short-form piece on @Cypher-ElectronicArtist.',
    watchUrl: 'https://www.youtube.com/shorts/IeP5x8ny988',
  },
];

export const OTHER_WORKS = [
  {
    title: 'Tiberian Fictionverse Encyclopedia',
    badge: 'WESTWOOD / EA LORE',
    description:
      'Canon of Command & Conquer (used in Westwood’s Story Bible), Tiberium Parchments, and GDI/Nod Mobility Doctrine.',
    ctaLabel: 'Open Encyclopedia →',
    href: '#/realms/tiberian',
    isExternal: false,
  },
  {
    title: 'EA Command & Conquer Credits',
    badge: 'TW3 · KANE’S WRATH · C&C4',
    description:
      'Screenplay editing, story bible curation, gameplay feedback, and original lore contributions.',
    ctaLabel: 'Read Origin →',
    href: '#/realms/tiberian/origin',
    isExternal: false,
  },
  {
    title: 'AI Psychology & Devlogs',
    badge: 'JOURNAL',
    description:
      '2016 AI Psychology essays alongside Psycho Drive devlogs.',
    ctaLabel: 'Open Blog →',
    href: '#/blog',
    isExternal: false,
  },
] as const;
