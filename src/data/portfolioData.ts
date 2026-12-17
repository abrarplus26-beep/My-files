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
    tags: ['Salon Website', 'Online Booking', 'Los Angeles'],
    description:
      'Editorial beauty salon website featuring skin care, nails, brows, and hair treatments with an instant appointment booking flow.',
    extendedDetails:
      'Designed and built for Lumière Beauty Studio in Los Angeles, combining high-contrast editorial visuals, a first-visit glow package callout, categorized treatment menus, and direct online appointment booking.',
    highlights: [
      'Editorial hero section with first-visit glow offer callout',
      'Organized service showcase for Skin Care, Nails & Brows, and Hair Treatments',
      'Streamlined Book an Appointment flow built for mobile visitors',
    ],
    link: 'https://lumaire-lyart.vercel.app/',
    imageSrc: '/assets/aistudio/1__2__efc326e4.png',
    imageAlt: 'Lumière Beauty Studio salon website preview showing hero banner and services',
    isConcept: false,
    featured: true,
  },
  {
    id: 'saras-salon',
    title: "Sara's Salon",
    tags: ['Salon Website', 'Online Booking', 'Manchester'],
    description:
      'Warm hair and beauty salon website with Hair, Nails, Skin, and Bridal service discovery, team profiles, pricing, and client bookings.',
    extendedDetails:
      "Built for Sara's Salon to help visitors explore Hair, Nails, Skin, and Bridal services at a glance, browse gallery and team sections, and manage visits through Book Now and My Bookings flows.",
    highlights: [
      'Quick-browse service cards for Hair, Nails, Skin, and Bridal care',
      'Dedicated Book Appointment and My Bookings client experience',
      'Gallery, team, pricing, and brand story sections optimized for phones',
    ],
    link: 'https://sara-s-salon.ai.studio/',
    imageSrc: '/assets/aistudio/2_27513efa.jpg',
    imageAlt: "Sara's Salon website preview showing self-care hero and service categories",
    isConcept: false,
    featured: true,
  },
];

export const FOOTER_DATA = {
  tagline: 'Designing clear digital experiences and booking-ready systems.',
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
};
