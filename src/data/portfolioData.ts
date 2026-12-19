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
  lead: 'I design clean, fast, modern websites built to stand out on every screen and turn visitors into inquiries.',
  bio: 'Working as a freelance web designer, I focus on clarity, strong typography, responsive layouts, and smooth user flow. Every site is structured around one goal: helping visitors understand your business quickly and reach out with zero friction.',
  skills: [
    { id: 'web-design', label: 'Web Design' },
    { id: 'responsive-layout', label: 'Responsive Layouts' },
    { id: 'graphic-design', label: 'Visual Direction' },
    { id: 'redesign', label: 'Website Redesign' },
  ] satisfies SkillItem[],
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'service-web-design',
    title: 'Custom Website Design',
    description:
      'Clean, responsive websites crafted with clear hierarchy and sharp visual direction.',
    icon: 'web-design',
  },
  {
    id: 'service-ai-automation',
    title: 'Responsive Web Build',
    description:
      'Fast, mobile-ready front-end builds designed to load smoothly across phones, tablets, and desktops.',
    icon: 'ai-automation',
  },
  {
    id: 'service-lead-generation',
    title: 'Website Redesign',
    description:
      'Refreshed layouts and clearer calls to action that modernize older sites and improve inquiries.',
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
  tagline: 'Designing clear, modern, responsive websites.',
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
};
