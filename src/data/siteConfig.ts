export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brandName: 'ABRAR',
  fullName: 'Abrar',
  logoSrc: '/assets/aistudio/abrar1_in_Bold_White_Type_8f1f9511.png',
  faviconSrc: '/assets/aistudio/Minimal_Abrar1_Logo_and_Favicon_29e7c7fa.png',
  portraitSrc: '/assets/aistudio/Cool_Purple-Blue_Studio_Portrait_af9a85fe.png',
  portraitAlt: 'Portrait of Abrar, web designer',
  contactEmail: 'info@abrar1.site',
  adminEmail: 'abrarplus26@gmail.com',
  bookingUrl: 'https://cal.com/md-abrar-sahariar-rakib-axxydu/meeting',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const CONTACT_LINKS = {
  tagline: 'Custom web design, responsive builds, and redesigns built to turn visitors into clients.',
  socials: [
    { label: 'Email Abrar', href: 'mailto:info@abrar1.site', key: 'email' as const },
    {
      label: 'X',
      href: 'https://x.com/abrarshl6',
      key: 'x' as const,
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/abrar1.designer/',
      key: 'instagram' as const,
    },
  ],
} as const;
