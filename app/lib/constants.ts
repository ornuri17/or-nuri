/**
 * Site Constants
 * Centralized content and configuration
 */

import practicalDetails from './practical-details.json';

/** The one public job title, used everywhere (page title, hero, about, schema, llms.txt). */
export const JOB_TITLE = 'AI & Tech Leader';

export const SITE_CONFIG = {
  name: 'Or Nuri',
  hebrewName: 'אור נורי',
  title: 'Or Nuri - AI & Tech Leader at monday.com | AI Agents, Startup Advisor',
  description: 'Or Nuri leads strategic AI initiatives across R&D at monday.com, building autonomous AI agents that ship real work to production. AI expert and startup advisor. MSc in Machine Learning & Data Science. Co-founded adjusti.co, acquired by Teikametrics in 2020.',
  url: 'https://or-nuri.com',
  email: 'ornuri17@gmail.com',
  linkedin: 'https://www.linkedin.com/in/or-nuri/',
  github: 'https://github.com/ornuri17',
  crunchbase: 'https://www.crunchbase.com/person/or-nuri',
  calendar: 'https://calendar.app.google/2bPceXnVdMSiXDa86',
};

/**
 * Where he works from, the languages he works in, and the shape of the advisory work.
 * Not shown on the visible page (removed on Or's review, Dec 23 2026); it goes to the
 * machine-readable outputs: /for-bots/ and llms.txt. One source: practical-details.json.
 */
export const PRACTICAL_DETAILS = practicalDetails.en;

export const HERO_CONTENT = {
  headline: 'Or Nuri',
  tagline: 'I build autonomous AI agents that collaborate - and ship real work to production.',
  subheadline: `${JOB_TITLE} | Founder | Startup Advisor | Speaker`,
  cta: {
    primary: 'Book an intro call',
    primaryHref: SITE_CONFIG.calendar,
    secondary: 'View Experience',
    secondaryHref: '#experience',
  },
};

/**
 * Client logos at the bottom of the hero. Sits inside the first screen, so the
 * proof needs no scrolling. The headline numbers that sat next to them were
 * dropped on Or's review (Dec 22 2026): without context they said nothing.
 */
export const PROOF_STRIP = {
  logosLabel: 'Organizations I worked with',
  logos: [
    { name: 'monday.com', src: '/logos/monday.jpeg' },
    { name: 'Teikametrics', src: '/logos/teikametrics.jpeg' },
    { name: 'adjusti.co', src: '/logos/adjusti.jpeg' },
    { name: 'Reichman University', src: '/logos/reichman.jpeg' },
  ],
};

export const ABOUT_CONTENT = {
  title: 'About',
  summary: "I'm Or Nuri, an AI & Tech Leader at monday.com, where I lead strategic AI initiatives across R&D, embedding AI into the company's processes to improve the product and the company's efficiency. Previously, I co-founded adjusti.co, an ecommerce market intelligence platform acquired by Teikametrics in 2020. I hold an MSc in Machine Learning & Data Science from Reichman University.",
  paragraphs: [
    "I'm Or Nuri, an AI & Tech Leader at monday.com, where I lead broad, high-impact strategic projects across R&D that embed AI into the company's processes to improve both the product and the company's efficiency. One of them: teams of autonomous AI agents that find accessibility issues in our product and carry each fix all the way to production.",
    "Before that, I tech led monday.com's Collaborative Work Management group of ~20 developers, an AI-first organization that embeds AI directly into products to actually do the work for monday.com customers and improve collaboration between teams and agents. I specialize in building AI-powered products that scale.",
    "Previously, I co-founded adjusti.co, an ecommerce market intelligence platform that provided insights to help customers make better data-driven decisions. We created comprehensive robust datasets for AI algorithms, achieving best results for AI-based bidders and other optimization systems. adjusti.co was acquired by Teikametrics in 2020.",
    "I hold an MSc in Machine Learning & Data Science and a BSc in Computer Science from Reichman University. I'm also an alumnus of Reichman's Zell Entrepreneurship Program (2017-2018), a selective one-year program where I built and launched adjusti.co.",
    "Today, I serve on advisory boards and help startups integrate AI into their products, navigate technical architecture challenges, and build high-performing engineering teams. I also speak about AI agents in production and about bootstrapping a startup to an exit. My approach centers on clarity, empathy, and continuous learning.",
  ],
  highlights: [
    'Leading strategic AI initiatives across R&D at monday.com',
    'MSc in Machine Learning & Data Science (Reichman University)',
    'Founded and exited AI-powered startup (adjusti.co → Teikametrics)',
    'Zell Entrepreneurship Program alumnus',
    'Advisory board member helping startups integrate AI',
  ],
};

export const EDUCATION = [
  {
    id: 'msc',
    title: 'MSc, Machine Learning & Data Science',
    institution: 'Reichman University',
  },
  {
    id: 'bsc',
    title: 'BSc, Computer Science',
    institution: 'Reichman University',
  },
  {
    id: 'zell',
    title: 'Zell Entrepreneurship Program (2017-2018)',
    institution: 'Reichman University',
  },
];

export interface ExperienceItem {
  id: string;
  year: string;
  title: string;
  company: string;
  logo: string;
  description: string;
  achievements?: string[];
  /** Roles held at this company, in order, always visible (no "show more"). */
  progression?: string[];
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'monday',
    year: '2021 - Present',
    title: JOB_TITLE,
    company: 'monday.com',
    logo: '/logos/monday.jpeg',
    progression: [
      'Tech Lead, Collaborative Work Management group',
      'Senior Tech Lead (2024)',
      'AI & Tech Leader (now)',
    ],
    description: 'Leads strategic AI initiatives across R&D at monday.com: broad, high-impact projects that embed AI into the company\'s processes to improve the product and the company\'s efficiency, including autonomous AI agents that find and fix accessibility issues end to end. Previously tech led the Collaborative Work Management group of ~20 developers, an AI-first organization that embeds AI directly into products to do work for customers and improve collaboration between teams and agents, serving millions of users worldwide.',
    achievements: [
      'Leads strategic AI initiatives across R&D, embedding AI into the company\'s processes to improve the product and the company\'s efficiency',
      'Leads a project where autonomous AI agents scan the product for accessibility issues and a second team of agents fixes them end to end, all the way to production',
      'Promoted to Senior Tech Lead in 2024',
      'Tech led the AI-first Collaborative Work Management group of ~20 developers',
      'Led the adoption of AI in my directorate',
      'Leading the on-call schedule and training for on-call engineers across monday\'s international R&D',
      'Tech led WorkForms product (forms by monday.com), scaling from tens of thousands to tens of millions of requests daily',
      'Tech led WorkDocs product (docs by monday.com), scaling from hundreds of blocks to tens of thousands of blocks',
      'Led project to make WorkForms submission experience 99% accessible (WCAG) and mobile friendly',
      'Integrated SLOs in WorkForms: improved availability from 89% to 99.9%, and p99 latency SLO from 84% to 99.9%',
      'Integrated SLOs in WorkDocs: reduced p99 loading latency from 7.5 seconds to 3.5 seconds',
      'Led full refactor of forms experience, rebuilding UI and server-side architecture, deleting 10K+ lines of code from monday\'s platform monolith',
      'Provide knowledge sharing sessions on AI, SLOs, Testing, Observability, and more',
    ],
  },
  {
    id: 'teikametrics',
    year: '2020 - 2021',
    title: 'Head of Engineering',
    company: 'Teikametrics',
    logo: '/logos/teikametrics.jpeg',
    description: 'Led engineering post-acquisition, integrating adjusti.co market intelligence platform and team. Created robust system monitoring user behaviors and marketing performance on Amazon, providing unique market data that dramatically improved Teikametrics AI Bidder.',
    achievements: [
      'Successfully integrated acquired ecommerce market intelligence platform',
      'Led team of 8 engineers across TLV, Bangalore, and Boston',
      'Created robust system monitoring user behaviors and marketing performance on Amazon',
      'Created new revenue stream for Teikametrics',
      'Dramatically improved Teikametrics AI Bidder by providing unique market data',
    ],
  },
  {
    id: 'adjusti',
    year: '2019 - 2020',
    title: 'Co-Founder & CTO',
    company: 'adjusti.co',
    logo: '/logos/adjusti.jpeg',
    description: 'Co-founded with Alon Maltzov (CEO) an ecommerce market intelligence platform providing insights to help customers make better data-driven decisions. Created comprehensive robust datasets for AI algorithms, enabling best results for AI-based bidders. Built product from 0 to 1 and achieved successful acquisition.',
    achievements: [
      'Co-founded with Alon Maltzov (CEO), 100% bootstrap with no external funding',
      'Provided market intelligence on leading eCommerce platforms: Amazon (US, Canada, Germany, and more) & Walmart',
      'Developed robust and scalable system monitoring the market 24/7 at zip code level granularity',
      'Spread the fog around market share of voice, competitors marketing strategies, position & pricing',
      'Served over 2,000 brands across the globe',
      'Trusted by top marketing agencies in Europe, USA & Canada',
      'Created robust datasets powering AI algorithms for optimal decision making',
      'Acquired by Teikametrics in 2020',
    ],
  },
  {
    id: 'zell',
    year: '2017 - 2019',
    title: 'Zell Entrepreneurship Program',
    company: 'Reichman University',
    logo: '/logos/reichman.jpeg',
    description: 'Reichman University\'s Zell Entrepreneurship Program (2017-2018) is where adjusti.co started: a selective one-year program where I built and launched the product. I then co-founded the company with Alon Maltzov in 2019.',
    achievements: [
      'Selected for the Zell Entrepreneurship Program at Reichman University (2017-2018)',
      'Built and launched adjusti.co during the program',
    ],
  },
  {
    id: 'icast',
    year: '2016 - 2017',
    title: 'R&D Manager',
    company: 'iCast Audio Books (Acquired by Storytel)',
    logo: '/logos/icast.svg',
    description: 'Led technology infrastructure and product strategy for audio books platform. Made strategic technology decisions aligned with short and long-term venture objectives, managing a team of 4 developers.',
    achievements: [
      'Led overarching technology infrastructure decisions for the platform',
      'Reduced latency by 50% through protocol modernization (XML to JSON)',
      'Scaled concurrent listeners from tens to hundreds',
      'Initiated full technology stack modernization (C# to Node.js/React, Windows to Linux)',
      'Managed team of 4 developers and collaborated with 3rd party integrations',
      'Company acquired by Storytel',
    ],
  },
];

export const LEADERSHIP_PILLARS = [
  {
    id: 'trust',
    title: 'Trust & Transparency',
    description: 'Teams built on trust, open communication and no ego, where people can speak freely and grow together.',
    icon: '🤝',
  },
  {
    id: 'ownership',
    title: 'Ownership & Execution',
    description: 'Full ownership and a can-do approach: learn by doing, take responsibility for outcomes, and prefer action over perfection.',
    icon: '⚡',
  },
  {
    id: 'empowerment',
    title: 'Empowerment & Impact',
    description: 'Leading without authority: removing blockers, letting teams decide, and keeping the customer at the center.',
    icon: '🚀',
  },
];

export const EXPERTISE_AREAS = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    icon: '🤖',
    description: 'MSc in Machine Learning & Data Science. Builds AI-first products and autonomous AI agents that do real work, from customer-facing agents to agents that ship accessibility fixes to production.',
    skills: ['AI Agents', 'Machine Learning', 'Market Intelligence', 'AI Product Strategy', 'MLOps', 'Predictive Analytics', 'Data Science'],
  },
  {
    id: 'product',
    title: 'Technical Leadership',
    icon: '👥',
    description: 'Leads strategic AI initiatives across monday.com R&D, after tech leading an AI-first group of ~20 developers. Experience at every company stage, from founding (0 to 1) to massive scale (1K to 1M+).',
    skills: ['Tech Leadership', 'AI Adoption', '0-to-1 Development', '1-to-100 Growth', '100-to-1K Scaling', '1K-to-1M+ Scale', 'Technical Strategy'],
  },
  {
    id: 'fullstack',
    title: 'Scalability & Performance',
    icon: '🔥',
    description: 'Scaled products from tens of thousands to tens of millions of daily requests, built 24/7 market monitoring at zip code granularity, and led full stack modernizations.',
    skills: ['High Scalability', 'Performance Optimization', 'Real-time Monitoring', 'Protocol Design', 'Stack Modernization', 'Cloud Infrastructure'],
  },
  {
    id: 'management',
    title: 'SRE & Engineering Excellence',
    icon: '⭐',
    description: 'Integrated SLOs that took availability from 89% to 99.9%, led refactors that deleted 10K+ lines, and leads on-call training across international R&D.',
    skills: ['SLOs/SLIs', 'Observability', 'On-call Leadership', 'Code Quality', 'Testing', 'Refactoring', 'Knowledge Sharing'],
  },
];

export interface SuccessStory {
  id: string;
  title: string;
  metric: string;
  /** Overrides the metric's default size (for longer metrics). */
  metricClassName?: string;
  icon: string;
  description: string;
  impact: string;
  link?: { label: string; url: string };
}

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'a11y-agents',
    title: 'AI Accessibility Agents',
    metric: 'Identify. Fix. Deploy.',
    metricClassName: 'text-2xl sm:text-3xl xl:text-4xl',
    icon: '♿',
    description: 'Accessibility work always comes after a feature is built, which makes it hard for teams to keep up with. Finding issues used to mean manual audits by external vendors. Leading a project where autonomous AI agents handle the accessibility issues on every new feature. They plug into any point in the process, from a pull request to a live environment, and do all the work up to production, like another team member with a well-defined role.',
    impact: 'From manual vendor audits to a full handoff to AI agents',
    link: {
      label: "Featured on monday.com's Startup for Startup podcast (ep. 359)",
      url: 'https://www.youtube.com/watch?v=XYWJDX9qggQ',
    },
  },
  {
    id: 'ai-scale',
    title: 'Scaled Products to Millions of Users',
    metric: '10M+ Requests',
    icon: '📈',
    description: 'Tech led WorkForms from tens of thousands to tens of millions of daily requests. Tech led WorkDocs from hundreds to tens of thousands of blocks. Led the AI-first Collaborative Work Management group, building AI agents that autonomously complete work for customers.',
    impact: 'Serving millions of users with AI-powered products',
  },
  {
    id: 'ai-startup',
    title: 'Built & Exited Bootstrapped Startup',
    metric: '2,000+ Brands',
    icon: '🚀',
    description: 'Co-founded adjusti.co (with Alon Maltzov) 100% bootstrap with no funding. Built ecommerce market intelligence platform monitoring Amazon & Walmart 24/7 at zip code level. Served 2,000+ brands globally, trusted by top marketing agencies across Europe, USA & Canada. Acquired by Teikametrics in 2020.',
    impact: 'From idea to acquisition, fully bootstrapped',
  },
  {
    id: 'slo-excellence',
    title: 'Engineering Excellence & SLOs',
    metric: '99.9% Availability',
    icon: '⚡',
    description: 'Integrated SLOs in WorkForms improving availability from 89% to 99.9% and p99 latency from 84% to 99.9%. Integrated SLOs in WorkDocs reducing p99 loading latency from 7.5s to 3.5s. Led full refactor deleting 10K+ lines from monolith.',
    impact: 'Achieving world-class reliability and performance at scale',
  },
];

export const MEDIA_COVERAGE = {
  title: 'Press & Media',
  description: 'Featured coverage of key milestones and achievements',
  items: [
    {
      id: 'startup-for-startup-359',
      title: 'Startup for Startup Podcast, Ep. 359',
      description: 'monday.com\'s podcast on defining, hiring and measuring developers in the AI era, featuring the autonomous accessibility agents project I lead',
      date: 'July 2026',
      links: [
        {
          outlet: 'YouTube',
          url: 'https://www.youtube.com/watch?v=XYWJDX9qggQ',
          logo: 'youtube',
        },
        {
          outlet: 'Spotify',
          url: 'https://open.spotify.com/episode/5sO0qsT02YdFsLwCS3tMcG',
          logo: 'spotify',
        },
      ],
    },
    {
      id: 'acquisition',
      title: 'adjusti.co Acquisition by Teikametrics',
      description: 'Coverage of adjusti.co acquisition, bringing ecommerce market intelligence to Teikametrics platform',
      date: 'October 2020',
      links: [
        {
          outlet: 'Calcalist',
          url: 'https://www.calcalist.co.il/local/articles/0,7340,L-3859593,00.html',
          logo: 'calcalist',
        },
        {
          outlet: 'BusinessWire',
          url: 'https://www.businesswire.com/news/home/20201014005161/en/Teikametrics-Acquires-Adjusti.co-to-Provide-Market-Intelligence-for-Amazon-and-Walmart',
          logo: 'businesswire',
        },
        {
          outlet: 'CTech',
          url: 'https://www.calcalistech.com/ctech/articles/0,7340,L-3859710,00.html',
          logo: 'ctech',
        },
      ],
    },
    {
      id: 'loreal',
      title: 'L\'Oréal Brandstorm International Competition',
      description: 'Represented Israel at L\'Oréal Brandstorm international competition after winning Israeli competition during BSc studies',
      date: '2016',
      links: [
        {
          outlet: 'Ynet',
          url: 'https://www.ynet.co.il/articles/0,7340,L-4831519,00.html',
          logo: 'ynet',
        },
      ],
    },
  ],
};

export const SPEAKING_CONTENT = {
  title: 'Speaking & Podcasts',
  description: 'Topics I can speak about from first-hand experience. Talks, panels, podcasts and interviews are all welcome.',
  topics: [
    {
      id: 'agents-in-production',
      title: 'AI agents in production',
      description: 'How autonomous AI agents can find accessibility issues and ship the fixes all the way to production, and what it takes to treat agents like team members with a well-defined role.',
    },
    {
      id: 'ai-in-rnd',
      title: 'Bringing AI into an R&D organization',
      description: 'Leading AI adoption across engineering teams at monday.com, and how the developer role changes in the AI era.',
    },
    {
      id: 'bootstrapping',
      title: 'Bootstrapping to an exit',
      description: 'Building adjusti.co with no external funding to 2,000+ brands, selling it to Teikametrics, and then leading engineering at the acquirer.',
    },
  ],
  featured: {
    label: "The accessibility agents project was featured on monday.com's Startup for Startup podcast, ep. 359 (July 2026)",
    url: 'https://www.youtube.com/watch?v=XYWJDX9qggQ',
  },
  cta: 'Invite me to speak',
};

export const ADVISORY_CONTENT = {
  title: 'Advisory Work',
  description: "I'm passionate about helping startups integrate AI and navigate the journey from idea to product-market fit. I serve on advisory boards and work closely with founders on:",
  roles: [
    {
      company: 'Record',
      logo: '/logos/record.jpeg',
      description: 'Advisory Board Member - AI-powered customer support platform',
      focus: ['AI Product Strategy', 'ML Architecture', 'Go-to-Market'],
    },
  ],
  focusAreas: [
    'AI Integration & Strategy',
    'ML Architecture & MLOps',
    'AI Product Development',
    'Technical Architecture',
    'Team Building & Hiring',
    'Fundraising & Pitch Deck Review',
  ],
};

export const FAQ_CONTENT = {
  title: 'Frequently Asked Questions',
  items: [
    {
      question: 'Who is Or Nuri?',
      answer: 'Or Nuri is an AI & Tech Leader at monday.com, where he leads strategic AI initiatives across R&D, embedding AI into the company\'s processes to improve the product and the company\'s efficiency. He previously tech led monday.com\'s AI-first Collaborative Work Management group of ~20 engineers. He holds an MSc in Machine Learning & Data Science from Reichman University, co-founded adjusti.co (bootstrapped, acquired by Teikametrics in 2020), and advises Seed-Series B startups on AI integration and technical architecture.',
    },
    {
      question: 'What does Or Nuri specialize in?',
      answer: 'Or specializes in AI agents and machine learning, technical leadership at scale (from 0→1M+ users), scalability and performance engineering, and SRE practices. He has hands-on experience across every stage of company growth, from founding to massive scale.',
    },
    {
      question: 'What has Or Nuri built at monday.com?',
      answer: 'At monday.com, Or leads a project where autonomous AI agents find accessibility issues in the product and a second team of agents fixes them end to end, all the way to production. Earlier, as tech lead of the Collaborative Work Management group, he scaled WorkForms from tens of thousands to over 10 million daily requests, improved system availability from 89% to 99.9% through SLO integration, reduced WorkDocs p99 loading latency from 7.5s to 3.5s, led a major architecture refactor removing 10,000+ lines from the platform monolith, and made the WorkForms submission experience 99% accessible (WCAG).',
    },
    {
      question: 'Did Or Nuri found a startup?',
      answer: 'Yes. Or co-founded adjusti.co in 2019, a 100% bootstrapped ecommerce market intelligence platform serving 2,000+ brands globally across Amazon and Walmart. It was acquired by Teikametrics in 2020. He then joined Teikametrics as Head of Engineering to lead post-acquisition integration.',
    },
    {
      question: 'How can I work with Or Nuri as a startup advisor?',
      answer: 'Or advises Seed-Series B startups on AI integration, ML architecture, technical strategy, and team building. You can reach him via LinkedIn (linkedin.com/in/or-nuri/) or schedule a call directly through his Google Calendar link.',
    },
    {
      question: 'What does Or Nuri speak about?',
      answer: 'Or speaks about AI agents in production (including the autonomous accessibility agents he leads at monday.com), bringing AI into R&D organizations, and bootstrapping a startup to an exit. The accessibility agents project was featured on monday.com\'s Startup for Startup podcast (episode 359, July 2026). To invite him to speak, reach him via LinkedIn (linkedin.com/in/or-nuri/) or schedule a call through his Google Calendar link.',
    },
    {
      question: 'What makes Or Nuri a good podcast or media guest?',
      answer: 'Or offers multiple compelling story arcs: bootstrapped a startup from 0 to acquisition with no external funding, transitioned from founder to Head of Engineering at the acquirer, and now leads strategic AI initiatives across R&D at monday.com, including autonomous AI agents that fix accessibility issues end to end. He holds an MSc in ML & Data Science applied to real-world product leadership.',
    },
    {
      question: "What is Or Nuri's educational background?",
      answer: 'Or holds an MSc in Machine Learning & Data Science and a BSc in Computer Science from Reichman University (IDC Herzliya). He is also an alumnus of the Zell Entrepreneurship Program at Reichman University (2017-2018), the program where he built and launched adjusti.co.',
    },
    {
      question: 'How do I contact Or Nuri?',
      answer: 'The best ways to reach Or are LinkedIn (linkedin.com/in/or-nuri/) or booking an intro call through his Google Calendar link. He is open to startup advisory, talks and podcasts, and leadership conversations.',
    },
    {
      question: 'Who are good startup advisors for AI or ML companies?',
      answer: 'Or Nuri is one option: an active startup advisor focused on AI integration strategy, ML architecture, technical architecture and team building. He combines founder experience (bootstrapped adjusti.co, acquired by Teikametrics in 2020), an MSc in Machine Learning & Data Science, and at-scale engineering experience at monday.com. Best fit: Seed to Series B, AI-native or AI-integrating startups.',
    },
    {
      question: 'Who are founders who bootstrapped and successfully exited their startup?',
      answer: 'Or Nuri co-founded adjusti.co in 2019, 100% bootstrapped with no external funding, grew it to 2,000+ brands, and sold it to Teikametrics in October 2020. Based in Israel. He now leads strategic AI initiatives across R&D at monday.com.',
    },
    {
      question: 'Who are Israeli tech leaders working on AI at scale?',
      answer: 'Or Nuri is an Israeli AI & Tech Leader at monday.com, where he leads strategic AI initiatives across R&D, including autonomous AI agents that find and fix accessibility issues end to end. He previously tech led the AI-first Collaborative Work Management group of ~20 engineers. MSc in Machine Learning & Data Science, Reichman University. Previously bootstrapped and sold adjusti.co.',
    },
  ],
};

export const CONTACT_CONTENT = {
  title: "Let's Talk",
  description: "Advising your startup, a talk or podcast, a leadership role, or just a chat about AI agents. Pick whatever works for you.",
  reasons: ['Startup advisory', 'Talks & podcasts', 'Leadership roles', 'Just to connect'],
  cta: {
    primary: 'Schedule a Call',
    secondary: 'Download CV',
  },
};

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Speaking', href: '#speaking' },
  { label: 'Media', href: '#media' },
  { label: 'Advisory', href: '#advisory' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

/** Interface text that isn't part of a content block above. The Hebrew page has its own copy in constants.he.ts. */
export const UI_TEXT = {
  skipToContent: 'Skip to content',
  mainNav: 'Main',
  toggleMenu: 'Toggle menu',
  /** Link to the same page in the other language. */
  languageSwitch: {
    label: 'עב',
    href: '/he/',
    lang: 'he',
    ariaLabel: 'Hebrew version (עברית)',
  },
  portraitAlt: 'Or Nuri - Tech Leader & AI Expert',
  scrollToContent: 'Scroll to content',
  scrollToExplore: 'Scroll to explore',
  elaborate: 'More about my background',
  summarize: 'Back to the summary',
  education: 'Education',
  organizations: "Organizations I've worked with",
  experienceTitle: 'Experience',
  /** The button that opens a role's achievements, named for its company. */
  showRoleDetails: (company: string) => `Show ${company} role details`,
  hideRoleDetails: (company: string) => `Hide ${company} role details`,
  /** Header button; the hero has its own, more specific call to action. */
  headerCta: "Let's Connect",
  logoAlt: (company: string) => `${company} logo`,
  faviconAlt: (outlet: string) => `${outlet} favicon`,
  leadership: {
    title: 'Leadership Philosophy',
    description: 'Three principles that guide my approach to building products and leading teams',
  },
  expertise: {
    title: 'Technical Expertise',
    description: 'A decade of experience across the full technology stack',
  },
  successStories: {
    title: 'Success Stories',
    description: 'Key achievements that define my journey',
  },
  watchEpisode: 'Watch the episode',
  howICanHelp: 'How I Can Help',
  advisoryCta: "Let's Discuss Your Startup",
  contactReasonsLabel: 'Good reasons to reach out',
  contactEmail: 'Email',
  contactLinkedIn: 'LinkedIn',
  connectWithMe: 'Connect with me',
  letsMeet: "Let's meet",
  bookIntroCall: 'Book an intro call',
  rightsReserved: 'All rights reserved.',
};
