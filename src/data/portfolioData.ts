export interface SkillItem {
  id: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'web-design' | 'ai-automation' | 'lead-generation';
}

export interface ProjectItem {
  id: string;
  title: string;
  tags: string[];
  description: string;
  extendedDetails: string;
  highlights: string[];
  link: string;
  /**
   * Swap this path with '/assets/projects/<filename>' once you add custom screenshots.
   * If omitted or unavailable, the card renders a soft sky-blue gradient fallback.
   */
  imageSrc: string;
  imageAlt: string;
  isConcept?: boolean;
  featured?: boolean;
}

export const ABOUT_DATA = {
  heading: 'About me',
  lead: 'I design fast, trustworthy websites and connect them to automation systems that bring in qualified client calls.',
  bio: 'Working as a freelance web designer, AI automation builder, and lead generation specialist, I focus on clarity, calm visual hierarchy, and measurable conversion. Every site is structured around one goal: helping visitors understand your offer quickly and book a conversation with zero friction.',
  skills: [
    { id: 'web-design', label: 'Web Design' },
    { id: 'ai-automation', label: 'AI Automation' },
    { id: 'graphic-design', label: 'Graphic Design' },
    { id: 'microsoft-365', label: 'Microsoft 365' },
  ] satisfies SkillItem[],
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'service-web-design',
    title: 'Web Design',
    description:
      'Clean, responsive websites crafted with clear hierarchy and integrated booking flows that turn visitors into clients.',
    icon: 'web-design',
  },
  {
    id: 'service-ai-automation',
    title: 'AI Automation',
    description:
      'Custom AI workflows connecting your inbox, calendar, and CRM to eliminate manual follow-ups and save hours weekly.',
    icon: 'ai-automation',
  },
  {
    id: 'service-lead-generation',
    title: 'Lead Generation',
    description:
      'Focused landing experiences and outreach funnels built to attract high-intent prospects and fill your discovery calendar.',
    icon: 'lead-generation',
  },
];

/**
 * Single data array for all featured portfolio projects — edit or reorder here.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'lumiere-beauty-studio',
    title: 'Lumière Beauty Studio',
    tags: ['Booking System', 'Salon Website', 'Firebase'],
    description:
      'Luxury beauty salon website with online appointment booking and an admin dashboard, built with Google AI Studio and Firebase.',
    extendedDetails:
      'Designed and built a full-stack salon presence featuring treatment discovery, live slot selection backed by Firestore, and a streamlined staff dashboard for managing daily appointments.',
    highlights: [
      'Real-time online appointment scheduling',
      'Dedicated admin dashboard with status management',
      'Clean editorial layout tailored for luxury beauty',
    ],
    link: 'https://lumaire-lyart.vercel.app/',
    imageSrc: '/assets/aistudio/Lumi_re_Beauty_Website_Workspace_6859d36c.png',
    imageAlt: 'Lumière Beauty Studio website and appointment booking interface preview',
    isConcept: false,
    featured: true,
  },
  {
    id: 'nora-vale',
    title: 'Nora Vale',
    tags: ['Portfolio', 'Web Design'],
    description:
      'Clean, minimal portfolio website for a product and web designer, with case studies, writing section and contact form.',
    extendedDetails:
      'An editorial portfolio concept emphasizing generous whitespace, crisp project framing, structured case-study reading, and an effortless inquiry flow.',
    highlights: [
      'Minimalist grid showcasing selected case studies',
      'Integrated writing & journal section',
      'Responsive typography and direct contact workflow',
    ],
    link: 'https://abrarplus.site/nora%20vale.html',
    imageSrc: '/assets/aistudio/1_6b2ea16a.JPG',
    imageAlt: 'Nora Vale minimalist product designer portfolio layout preview',
    isConcept: true,
    featured: false,
  },
  {
    id: 'brightsmile-dental',
    title: 'BrightSmile Dental',
    tags: ['Clinic Website', 'Online Booking', 'Animation'],
    description:
      'Animated dental clinic website with treatment-based appointment booking, before/after slider, dentist profiles and pricing plans.',
    extendedDetails:
      'A conversion-focused healthcare concept combining reassuring sky-blue tones, interactive treatment selection, a before-and-after comparison slider, and transparent pricing plans.',
    highlights: [
      'Treatment-based online appointment booking',
      'Interactive before/after results slider',
      'Dentist team profiles and clear pricing tiers',
    ],
    link: 'https://abrarplus.site/brightsmile.html',
    imageSrc: '/assets/aistudio/brightsmile_a1dbc135.jpg',
    imageAlt: 'BrightSmile Dental clinic website with treatment booking preview',
    isConcept: true,
    featured: false,
  },
];

export const FOOTER_DATA = {
  tagline: 'Designing clear digital experiences and booking-ready systems.',
  socials: [
    { label: 'Email Abrar', href: 'mailto:abrarplus26@gmail.com', key: 'email' as const },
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
};
