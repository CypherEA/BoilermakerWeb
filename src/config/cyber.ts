export interface CyberService {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
}

export interface CyberTool {
  readonly id: string;
  readonly name: string;
  readonly host: string;
  readonly url: string;
  readonly accessType: string;
  readonly summary: string;
  readonly features: readonly string[];
  readonly ctaLabel: string;
}

export const CYBER_SERVICES: readonly CyberService[] = [
  {
    id: 'vciso',
    badge: 'EXECUTIVE SECURITY',
    title: 'CISO as a Service',
    summary:
      'A CISO who has actually run a SOC floor during an incident.',
    deliverables: [
      'Security strategy & board risk reporting',
      'CSOC structure, shift playbooks & incident command',
      'Architecture & vendor security reviews',
    ],
  },
  {
    id: 'grc-frameworks',
    badge: 'GRC',
    title: 'GRC & Compliance',
    summary:
      'Get audit-ready without freezing the roadmap.',
    deliverables: [
      'ISO 27001, NIST SP 800-171, CMMC & EU CRA alignment',
      'Maturity assessments, control matrices & audit evidence',
    ],
  },
  {
    id: 'boi-dsde',
    badge: 'REGULATORY AUTHORING',
    title: 'Bank of Israel & DSDE',
    summary:
      "I've written cyber directives for the Bank of Israel and DSDE. I can write yours.",
    deliverables: [
      'Bank of Israel cyber defense directive compliance & policy authoring',
      'DSDE security & incident response procedure integration',
      'Hebrew / English QMS policies & SOP suites',
    ],
  },
];

export const CYBER_TOOLS: readonly CyberTool[] = [
  {
    id: 'dommonitor',
    name: 'Domain Monitor',
    host: 'dommonitor.boilermakergrc.com',
    url: 'https://dommonitor.boilermakergrc.com/',
    accessType: 'AUTHENTICATED APP',
    summary: 'Ongoing domain posture and exposure monitoring.',
    features: [
      'Email / Google authenticated client portal',
      'Domain, DNS & certificate tracking',
    ],
    ctaLabel: 'Open Domain Monitor ↗',
  },
  {
    id: 'tempsurvey',
    name: 'Maturity Sunburst SPA',
    host: 'tempsurvey.boilermakergrc.com',
    url: 'https://tempsurvey.boilermakergrc.com/',
    accessType: 'PUBLIC SPA',
    summary: 'Interactive maturity assessment tool with real-time Sunburst charts.',
    features: [
      'Editable criteria weights, scores & L1–L3 toggles',
      'CSV paste import & Save / Load JSON',
    ],
    ctaLabel: 'Launch Maturity Sunburst ↗',
  },
];
