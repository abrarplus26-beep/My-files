export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brandName: 'ABRAR',
  fullName: 'Abrar',
  portraitSrc: '/assets/aistudio/Cool_Purple-Blue_Studio_Portrait_af9a85fe.png',
  portraitAlt: 'Portrait of Abrar, booking and AI automation specialist for salons and med spas',
  contactEmail: 'info@abrar1.site',
  adminEmail: 'abrarplus26@gmail.com',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const CONTACT_LINKS = {
  tagline: 'Online booking, AI voice agents, and Instagram DM automation for US salons and med spas.',
  socials: [
    { label: 'Email Abrar', href: 'mailto:info@abrar1.site', key: 'email' as const },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abrar-shahariar-95b956445/',
      key: 'linkedin' as const,
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/abrar1.designer/',
      key: 'instagram' as const,
    },
  ],
} as const;
