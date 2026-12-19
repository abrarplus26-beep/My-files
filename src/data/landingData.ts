export interface ProblemItem {
  id: string;
  index: string;
  headline: string;
  description: string;
}

export interface ServiceOffering {
  id: string;
  index: string;
  title: string;
  whatItDoes: string;
  whatOwnerGets: string;
  example: string;
  icon: 'design' | 'build' | 'redesign';
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_DATA = {
  headline: 'Websites designed to look sharp and win clients',
  subtext:
    'I design and build clean, fast, mobile-ready websites that make your business easy to trust and simple to contact.',
  primaryCta: 'Book a Meeting',
  secondaryCta: 'See How It Works',
};

export const PROBLEM_DATA = {
  heading: 'Why visitors leave most websites',
  subheading:
    'People decide in seconds whether your business feels trustworthy. A cluttered or slow site costs you real inquiries.',
  cards: [
    {
      id: 'problem-mobile',
      index: '01',
      headline: 'Your site looks outdated on phones',
      description:
        'Tiny text, awkward spacing, and slow loading make mobile visitors close the tab before they ever read what you offer.',
    },
    {
      id: 'problem-clarity',
      index: '02',
      headline: 'Visitors cannot tell what you do fast',
      description:
        'When services, visuals, and calls to action are buried in clutter, people leave and click on the next business instead.',
    },
    {
      id: 'problem-action',
      index: '03',
      headline: 'Taking the next step feels clunky',
      description:
        'Confusing menus, hidden contact buttons, and broken forms stop interested visitors from reaching out or booking a meeting.',
    },
  ] satisfies ProblemItem[],
};

export const SERVICES_DATA = {
  heading: 'Web design services',
  subheading:
    'Focused design and front-end build services structured around clarity, speed, and real client action.',
  items: [
    {
      id: 'service-custom-design',
      index: '01',
      title: 'Custom Website Design',
      whatItDoes:
        'Designs a clean, tailored layout with clear typography, strong visual hierarchy, and mobile-first screens built around your brand.',
      whatOwnerGets:
        'A modern website that looks distinct, communicates your offer immediately, and builds trust on desktop and phone.',
      example:
        'Example: A service business replaces a generic template with a bold homepage, clear service breakdown, and focused contact path.',
      icon: 'design',
    },
    {
      id: 'service-responsive-build',
      index: '02',
      title: 'Responsive Web Development',
      whatItDoes:
        'Turns approved designs into fast, responsive pages with smooth interactions, clean navigation, and working contact forms.',
      whatOwnerGets:
        'A finished, launch-ready website that loads cleanly across phones, tablets, and large screens without layout breaks.',
      example:
        'Example: Every section, image frame, popup preview, and inquiry form works smoothly on mobile screens right out of the box.',
      icon: 'build',
    },
    {
      id: 'service-redesign',
      index: '03',
      title: 'Website Redesign',
      whatItDoes:
        'Reworks an existing website with sharper structure, updated visual direction, better readability, and clearer calls to action.',
      whatOwnerGets:
        'A refreshed online presence that removes clutter and guides visitors smoothly toward contacting you.',
      example:
        'Example: An older multi-page site is tightened into a crisp editorial layout where visitors find your work and reach out in seconds.',
      icon: 'redesign',
    },
  ] satisfies ServiceOffering[],
};

export const HOW_IT_WORKS_DATA = {
  heading: 'How it works',
  subheading: 'A straightforward web design process from first meeting to launch.',
  steps: [
    {
      id: 'step-talk',
      stepNumber: '01',
      title: 'Talk',
      description:
        'We meet briefly to go over your business, your audience, and what your website needs to do.',
    },
    {
      id: 'step-design',
      stepNumber: '02',
      title: 'Design',
      description:
        'I map out the page structure, typography, colors, and responsive layouts built around your content.',
    },
    {
      id: 'step-build',
      stepNumber: '03',
      title: 'Build',
      description:
        'I build the site, polish mobile spacing, wire up forms and links, and test everything across screens.',
    },
    {
      id: 'step-launch',
      stepNumber: '04',
      title: 'Launch',
      description:
        'Your new website goes live cleanly so visitors can explore your work and reach out right away.',
    },
  ] satisfies ProcessStep[],
};

export const TALK_TO_ME_DATA = {
  heading: 'Talk to me',
  intro:
    "I'm Abrar, a web designer focused on clean layouts, strong typography, and responsive websites that feel sharp on every screen.",
  promptLine:
    "Show me your current website or idea, and I'll walk you through how we can make it clearer and stronger.",
  ctaLabel: 'Book a Meeting',
};

export const FAQ_DATA = {
  heading: 'Questions clients ask',
  subheading: 'Straight answers before we meet.',
  items: [
    {
      id: 'faq-platform',
      question: 'What tools or platforms do you build websites with?',
      answer:
        'It depends on what your site needs and how you plan to update it after launch. [EDIT: List your preferred web design platforms or stacks, such as Framer, Webflow, React, or WordPress.]',
    },
    {
      id: 'faq-edits',
      question: 'Can I request changes after launch?',
      answer:
        'Yes. You can update content yourself or reach out for design tweaks and new pages whenever your business grows. [EDIT: Specify whether post-launch support or monthly maintenance is included.]',
    },
    {
      id: 'faq-start',
      question: 'What do you need from me to get started?',
      answer:
        'Just a short brief about your business, any brand assets or photos you already have, and examples of styles you like. [EDIT: Add any specific onboarding checklist items you send new clients.]',
    },
    {
      id: 'faq-timeline',
      question: 'How long does a website project take?',
      answer:
        'Timeline depends on page count, custom sections, and how quickly content and feedback come together. We confirm the schedule during our meeting. [EDIT: Add your typical web design turnaround time here.]',
    },
  ] satisfies FaqItem[],
};

export const CONTACT_SECTION_DATA = {
  heading: 'Get in touch',
  subheading:
    'Send a message with details about your website project, or email directly at info@abrar1.site.',
  bookPromptTitle: 'Prefer to talk live?',
  bookPromptText:
    'Pick a time on my calendar to talk through your website design goals.',
  bookCtaLabel: 'Book a Meeting',
};

export const FINAL_CTA_DATA = {
  heading: 'Ready for a website that actually fits your brand?',
  subtext:
    'Pick a time on my calendar for a short meeting. No pressure, just a clear plan for your site.',
  ctaLabel: 'Book a Meeting',
};
