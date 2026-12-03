export type RouteTab =
  | 'home'
  | 'games'
  | 'realms'
  | 'cyber'
  | 'blog'
  | 'contact'
  | 'privacy';

export interface NavItem {
  readonly id: RouteTab;
  readonly label: string;
  readonly hash: string;
  readonly tooltip?: string;
}

export interface SubdomainItem {
  readonly id: string;
  readonly name: string;
  readonly url: string;
  readonly displayHost: string;
  readonly status: string;
  readonly summary: string;
  readonly ctaLabel: string;
  readonly isExternal: boolean;
}

export const SITE_CONFIG = {
  brandName: 'Boilermaker GRC',
  brandTagline: 'GAMES · REALMS · CYBER',
  etymologyNote:
    'Kotlyar means Boilermaker. Here, GRC stands for Games, Realms (narrative worlds and fiction), and Cyber.',
  ownerName: 'Mark "Cypher" Kotlyar',
  email: 'cypherea@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/mark-kotlyar-365b8a6/',
  youtubeUrl: 'https://www.youtube.com/@Cypher-ElectronicArtist',
  youtubeHandle: '@Cypher-ElectronicArtist',
  buyMeACoffeeUrl: '',
  location: 'Ashqelon, Israel',
  logoFull: './assets/brand/boilermaker-logo.png',
  logoEmblem: './assets/brand/boilermaker-emblem.png',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', hash: '#/' },
  { id: 'games', label: 'Games', hash: '#/games' },
  { id: 'realms', label: 'Realms', hash: '#/realms', tooltip: 'TV, Games, Stories' },
  { id: 'cyber', label: 'Cyber', hash: '#/cyber' },
  { id: 'blog', label: 'Blog', hash: '#/blog' },
];

export const SUBDOMAINS: readonly SubdomainItem[] = [
  {
    id: 'dommonitor',
    name: 'Domain Monitor',
    url: 'https://dommonitor.boilermakergrc.com/',
    displayHost: 'dommonitor.boilermakergrc.com',
    status: 'LIVE APP',
    summary: 'Domain posture and DNS monitoring portal.',
    ctaLabel: 'Open App ↗',
    isExternal: true,
  },
  {
    id: 'tempsurvey',
    name: 'Maturity Sunburst',
    url: 'https://tempsurvey.boilermakergrc.com/',
    displayHost: 'tempsurvey.boilermakergrc.com',
    status: 'PUBLIC SPA',
    summary: 'Interactive maturity survey with live Sunburst scoring and CSV/JSON.',
    ctaLabel: 'Launch Tool ↗',
    isExternal: true,
  },
  {
    id: 'games-subdomain',
    name: 'Old Blog & Projects',
    url: '#/games/archive',
    displayHost: 'games.boilermakergrc.com',
    status: 'ARCHIVED HERE',
    summary: 'Old projects and the 2016 blog.',
    ctaLabel: 'Open Archive →',
    isExternal: false,
  },
];
