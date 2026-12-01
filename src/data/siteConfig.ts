export interface ServiceDropdownItem {
  id: string;
  label: string;
  href: string;
  summary: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export const SITE_CONFIG = {
  brandName: 'ABRAR',
  fullName: 'Abrar',
  portraitSrc: '/assets/aistudio/Cool_Purple-Blue_Studio_Portrait_af9a85fe.png',
  portraitAlt: 'Studio portrait of Abrar, web designer and automation builder',
  cvUrl: '/assets/Abrar-CV.pdf',
  scriptTagline: 'Build Something Amazing',
  heroHeadline: 'Designing Digital Experiences.',
  heroSubline: 'Building better digital products.',
  heroDescription:
    'Freelance web designer helping service businesses convert more visitors with crisp interfaces, AI automation, and streamlined booking systems.',
  rotatingRoles: [
    'web designer',
    'automation builder',
    'lead-gen specialist',
  ],
  adminEmail: 'abrarplus26@gmail.com',
} as const;

export const SERVICE_DROPDOWN_ITEMS: ServiceDropdownItem[] = [
  {
    id: 'service-web-design',
    label: 'Web Design',
    href: '#service-web-design',
    summary: 'Conversion-focused sites & booking experiences',
  },
  {
    id: 'service-ai-automation',
    label: 'AI Automation',
    href: '#service-ai-automation',
    summary: 'Smart workflows that save hours every week',
  },
  {
    id: 'service-lead-generation',
    label: 'Lead Generation',
    href: '#service-lead-generation',
    summary: 'Targeted funnels built to book qualified calls',
  },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'services', label: 'Services', href: '#services', hasDropdown: true },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
