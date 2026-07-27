/**
 * Single source of truth for all site copy.
 * Change it here and every section updates.
 *
 * Values marked TODO are not in the approved proposal — confirm before launch.
 */

export const org = {
  name: 'Stephen Akintayo Foundation',
  shortName: 'SAF',
  partner: 'Stephen Akintayo University',
  programme: 'Summer Tech & Creative Leadership Training',
  tagline:
    'Four weeks that turn teenagers from consumers of technology into creators of it.',
  email: 'TODO@stephenakintayofoundation.org', // TODO: still needed — shown in the footer
  phone: '+234 816 790 1719',
  venue: 'Joe Faraday, Off Banana Island Road, Ikoyi, Lagos',
  socials: [
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/stephenakintayofoundation',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/thestephenakintayofoundation',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/safoundation/',
    },
  ],
}

// The programme fee lives in shared/registration.js so the form, the API and
// the charge all read one number. Import FEE_NGN from there, not from here.

export const keyFacts = {
  duration: '4 weeks',
  schedule: '11:00 AM – 1:00 PM daily',
  ageRange: 'Ages 13 – 19',
  venue: 'Joe Faraday, Off Banana Island Road, Ikoyi',
  fee: '₦200,000 per participant',
  startDate: 'TODO: confirm start date',
  applicationDeadline: 'TODO: confirm deadline',
}

export const stats = [
  { value: '4', label: 'Weeks of intensive training' },
  { value: '8', label: 'Skill modules covered' },
  { value: '2hrs', label: 'Focused daily sessions' },
  { value: '13–19', label: 'Age range' },
]

/** The four approved curriculum pillars. */
export const pillars = [
  {
    id: 'video',
    icon: 'Clapperboard',
    title: 'Video Editing & AI Video Creation',
    summary:
      'From first cut to AI-generated scenes — the full modern video workflow.',
    points: [
      'Basics of video editing: cutting, timeline management and pacing',
      'Audio syncing and clean, listenable sound',
      'Generative AI video tools for concepting and scripting',
      'Auto-generated clips, visual effects and digital avatars',
    ],
  },
  {
    id: 'social',
    icon: 'Megaphone',
    title: 'Social Media Management & Content Creation',
    summary:
      'Understand the audience, then build something they actually come back for.',
    points: [
      'Audience psychology and content pillars',
      'Planning calendars across modern platforms',
      'Consistency, engagement tactics and storytelling',
      'Building a clean, deliberate digital footprint',
    ],
  },
  {
    id: 'web',
    icon: 'Code2',
    title: 'Web Development & Artificial Intelligence',
    summary:
      'Build real, responsive pages — with AI as a working partner, not a crutch.',
    points: [
      'How the internet actually works',
      'Clean, responsive pages with HTML, CSS and JavaScript',
      'Low-code frameworks for rapid building',
      'AI coding assistants to accelerate, troubleshoot and ship',
    ],
  },
  {
    id: 'speaking',
    icon: 'Mic',
    title: 'Public Speaking & Executive Communication',
    summary: 'The skill that makes every other skill on this list visible.',
    points: [
      'Overcoming stage fright and mastering non-verbal communication',
      'Structuring a compelling presentation',
      'Pitching ideas clearly and confidently',
      'Handling Q&A and commanding a room with presence',
    ],
  },
]

/** Additional high-interest tracks layered into the programme. */
export const electives = [
  {
    icon: 'Fingerprint',
    title: 'Personal Branding & Digital Footprint',
    body: 'Curate a positive, professional online presence, build a portfolio link and present well on digital platforms.',
  },
  {
    icon: 'ShoppingBag',
    title: 'Digital Entrepreneurship & E-Commerce',
    body: 'Package a digital skill into a micro-business — pricing, branding and selling online.',
  },
  {
    icon: 'PenLine',
    title: 'Creative Writing & AI-Assisted Storytelling',
    body: 'Structure narratives and write engaging scripts with AI as a brainstorming partner.',
  },
  {
    icon: 'Gamepad2',
    title: 'Introductory Game Design & Animation',
    body: 'Logic, motion design and basic character rigging through fun, visual tools.',
  },
]

/** Why the venue matters — from the facility showcase. */
export const facility = [
  {
    icon: 'Wifi',
    title: 'State-of-the-art infrastructure',
    body: 'Enterprise-grade high-speed internet, smart presentation boards and optimised acoustics for seamless, distraction-free learning.',
  },
  {
    icon: 'Layers',
    title: 'Collaborative creative studios',
    body: 'Dedicated media production zones, computer labs for coding and AI prototyping, and modern breakout spaces for group synergy.',
  },
  {
    icon: 'Building2',
    title: 'Inspiring corporate atmosphere',
    body: 'A prime Ikoyi business hub where participants are immersed in a real-world corporate and creative ecosystem from day one.',
  },
]

export const outcomes = [
  {
    icon: 'Award',
    title: 'A certificate of completion',
    body: 'Awarded on full attendance and a finished project — recognised by the Foundation and the University.',
  },
  {
    icon: 'Briefcase',
    title: 'A real portfolio',
    body: 'Every participant leaves with edited video, published content and a live web project they can show.',
  },
  {
    icon: 'Mic',
    title: 'The confidence to present',
    body: 'Each participant pitches their work publicly before the programme closes.',
  },
  {
    icon: 'Network',
    title: 'A peer network',
    body: 'Four weeks alongside ambitious teenagers building in the same direction.',
  },
]

export const faqs = [
  {
    q: 'Who is this programme for?',
    a: 'Teenagers aged 13 to 19. No prior tech experience is required — only curiosity and commitment. The curriculum starts from fundamentals in every module.',
  },
  {
    q: 'What does it cost?',
    a: '₦200,000 per participant, covering the full four weeks, all eight modules, facility access and materials. Payment is made securely online at the point of registration.',
  },
  {
    q: 'When do sessions run?',
    a: 'Daily from 11:00 AM to 1:00 PM at Joe Faraday, Off Banana Island Road, Ikoyi. The two-hour window is deliberate — focused, intensive and workable around the rest of a teenager’s summer.',
  },
  {
    q: 'Where exactly is the venue?',
    a: 'The SACI Holdings Office at Joe Faraday, Off Banana Island Road, Ikoyi, Lagos — a prime, high-accessibility business hub with computer labs, media zones and breakout spaces.',
  },
  {
    q: 'Does my child need to bring a laptop?',
    a: 'A laptop is recommended so participants can keep working between sessions, but the facility provides computer lab access for coding and AI prototyping during the programme.',
  },
  {
    q: 'What happens after I register?',
    a: 'You complete the form, pay securely online, and receive a confirmation email immediately with your registration reference. Venue logistics and the full daily schedule follow before the start date.',
  },
]

export const navLinks = [
  { label: 'Programme', href: '/#programme' },
  { label: 'Curriculum', href: '/#curriculum' },
  { label: 'Extras', href: '/#electives' },
  { label: 'Facility', href: '/#facility' },
  { label: 'FAQ', href: '/#faq' },
]
