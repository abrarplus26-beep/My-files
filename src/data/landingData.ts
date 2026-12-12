export interface HeroFlowStep {
  id: string;
  stepNumber: string;
  title: string;
  detail: string;
  channel: string;
}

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
  icon: 'booking' | 'voice' | 'instagram';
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
  headline: 'Stop losing bookings to missed calls and unanswered DMs',
  subtext:
    'I set up online booking, AI voice agents and Instagram DM automation for salons and med spas.',
  primaryCta: 'Book a Meeting',
  secondaryCta: 'See How It Works',
  flowCaption: 'Example flow · How a late inquiry turns into a booked visit',
  flowSteps: [
    {
      id: 'flow-incoming',
      stepNumber: '01',
      title: 'Call or DM',
      detail: 'A client calls while you are with a guest or sends an Instagram DM after hours.',
      channel: 'Phone or Instagram',
    },
    {
      id: 'flow-reply',
      stepNumber: '02',
      title: 'AI replies',
      detail: 'Your assistant answers right away, checks service questions, and shares open times.',
      channel: 'Instant response',
    },
    {
      id: 'flow-booked',
      stepNumber: '03',
      title: 'Appointment booked',
      detail: 'The client picks a slot on their phone and the visit lands on your calendar.',
      channel: 'Confirmed slot',
    },
  ] satisfies HeroFlowStep[],
};

export const PROBLEM_DATA = {
  heading: 'Where salon bookings quietly slip away',
  subheading:
    'When you and your team are hands-on with clients, slow replies send ready buyers to the next studio.',
  cards: [
    {
      id: 'problem-phone',
      index: '01',
      headline: "You're with a client and the phone rings",
      description:
        'You cannot stop mid-treatment to answer. Most callers will not leave a voicemail and will call another salon instead.',
    },
    {
      id: 'problem-dm',
      index: '02',
      headline: 'A DM arrives at 11pm',
      description:
        'Someone sees your reel at night and asks about pricing or open times. By morning, they have already booked somewhere else.',
    },
    {
      id: 'problem-steps',
      index: '03',
      headline: 'Booking takes too many steps',
      description:
        'Back-and-forth texts, broken mobile forms, or waiting for a callback make busy clients give up before picking a time.',
    },
  ] satisfies ProblemItem[],
};

export const SERVICES_DATA = {
  heading: 'What I set up for your business',
  subheading:
    'Three practical systems built around how US salon and med spa clients actually reach out and book.',
  items: [
    {
      id: 'service-booking',
      index: '01',
      title: 'Online Booking Systems',
      whatItDoes:
        'Gives your salon or med spa a fast, mobile-ready booking flow where clients pick their service, see real openings, and lock in a time.',
      whatOwnerGets:
        'A cleaner schedule, fewer back-and-forth texts, and bookings that come in while you focus on clients.',
      example:
        'Example: A visitor taps "Book" on their phone, chooses a HydraFacial, picks Thursday at 2:00 PM, and gets an instant confirmation.',
      icon: 'booking',
    },
    {
      id: 'service-voice',
      index: '02',
      title: 'AI Voice Agents',
      whatItDoes:
        'Answers incoming salon calls when you or your front desk cannot pick up, handles common questions, and guides callers to book.',
      whatOwnerGets:
        'Fewer missed calls during busy hours and a clear summary of every caller without checking messy voicemails.',
      example:
        'Example: A client calls during a color session asking for Saturday balayage openings. The voice agent answers, shares available times, and books the slot.',
      icon: 'voice',
    },
    {
      id: 'service-dm',
      index: '03',
      title: 'Instagram DM Automation',
      whatItDoes:
        'Replies to Instagram DMs right away, answers basic service questions, and sends your direct booking link inside the chat.',
      whatOwnerGets:
        'Late-night and weekend inquiries handled automatically instead of sitting unread in your inbox.',
      example:
        'Example: Someone messages "How much for lip filler and do you have Friday open?" at 11pm. The DM flow replies in seconds and sends your Friday booking link.',
      icon: 'instagram',
    },
  ] satisfies ServiceOffering[],
};

export const HOW_IT_WORKS_DATA = {
  heading: 'How it works',
  subheading: 'Simple setup from first conversation to live bookings.',
  steps: [
    {
      id: 'step-talk',
      stepNumber: '01',
      title: 'Talk',
      description:
        'We get on a quick call. You walk me through how clients reach out now and where calls or DMs get missed.',
    },
    {
      id: 'step-build',
      stepNumber: '02',
      title: 'Build',
      description:
        'I build your online booking flow, AI voice agent, or Instagram DM setup around your actual services and hours.',
    },
    {
      id: 'step-test',
      stepNumber: '03',
      title: 'Test',
      description:
        'We test calls, messages, and calendar slots together on a phone so every reply sounds right before clients use it.',
    },
    {
      id: 'step-live',
      stepNumber: '04',
      title: 'Go live',
      description:
        'We turn everything on. Missed calls and late DMs start turning into booked appointments.',
    },
  ] satisfies ProcessStep[],
};

export const TALK_TO_ME_DATA = {
  heading: 'Talk to me',
  intro:
    "I'm Abrar. I work directly with busy salon and med spa owners across the US to set up online booking, AI voice call handling, and Instagram DM replies that fit how you already run your shop.",
  promptLine:
    "Tell me how clients book with you now, and I'll show you where bookings may be slipping away.",
  ctaLabel: 'Book a Meeting',
};

export const FAQ_DATA = {
  heading: 'Questions salon owners ask',
  subheading: 'Straight answers before we get on a call.',
  items: [
    {
      id: 'faq-software',
      question: 'Will it work with my current booking software?',
      answer:
        'In many cases, yes. We can connect your voice and Instagram DM flows directly to your existing booking link or integrate with compatible calendars. [EDIT: List the specific salon/med spa software platforms you support directly, such as Vagaro, Boulevard, GlossGenius, Fresha, or Square.]',
    },
    {
      id: 'faq-fallback',
      question: "What if the AI can't answer?",
      answer:
        'If a caller or DM asks something unusual or needs human help, the AI stops guessing and hands the conversation to you or your front desk with the client details. [EDIT: Specify how your handoff alerts are sent — e.g., SMS, email, or call transfer to your front desk number.]',
    },
    {
      id: 'faq-transparency',
      question: "Will clients know it's AI?",
      answer:
        'Your setup can open with a clear, natural virtual assistant greeting or match the tone you prefer for your studio. [EDIT: Add your standard disclosure approach and voice/tone preference for client transparency.]',
    },
    {
      id: 'faq-timeline',
      question: 'How long does setup take?',
      answer:
        'Timeline depends on which systems we connect and how your calendar is set up today. We confirm the exact schedule on our call. [EDIT: Add your typical setup turnaround time here.]',
    },
  ] satisfies FaqItem[],
};

export const CONTACT_SECTION_DATA = {
  heading: 'Get in touch',
  subheading:
    'Send a message with details about your salon or med spa, or email directly at info@abrar1.site.',
  bookPromptTitle: 'Prefer to talk live?',
  bookPromptText:
    'Pick a time on my calendar to walk through your current booking flow.',
  bookCtaLabel: 'Book a Meeting',
};

export const FINAL_CTA_DATA = {
  heading: 'Ready to catch the bookings you have been missing?',
  subtext:
    'Pick a time on my calendar for a short meeting. No pressure, just a clear look at your booking flow.',
  ctaLabel: 'Book a Meeting',
};
