export type SkillCategory = 'all' | 'content' | 'video' | 'growth' | 'web';

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  focusTag: string;
  summary: string;
  deliverables: string[];
  accentHex: string;
  isCoreContent?: boolean;
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  role: string;
  period: string;
  location: string;
  headlineMetric: string;
  highlights: string[];
}

export interface HiringPillar {
  index: string;
  title: string;
  detail: string;
}

export const PROFILE = {
  fullName: 'Shaifan Ahmed',
  headlineRole: 'Social Media Content Creator, Video Storyteller & Digital Growth Specialist',
  shortRole: 'Social Content Creation · 12K+ YouTube · Reels, Ads & Web',
  location: 'Hyderabad, Telangana, India',
  fullAddress: 'Shastripuram, Rizwan Colony, Rajendra Nagar, Hyderabad, 500077',
  phoneDisplay: '+91 63027 65621',
  phoneRaw: '6302765621',
  whatsappNumber: '916302765621',
  email: 'shaifantiger2020@gmail.com',
  portraitPath: '/assets/aistudio/Studio_Passport_Portrait_of_a_Young_Man_785f3c9b.png',
  originalPdfPath: '/assets/aistudio/Shaifan_Ahmed_Online_Marketing___Creator_a41e6efd.pdf',
  dob: '30/07/1999',
  gender: 'Male',
  nationality: 'Indian',
  maritalStatus: 'Single',
  summary:
    'Creative and results-driven Social Media Content Creator & Channel Manager with 2+ years of hands-on experience turning ideas into high-retention educational videos, promotional reels, and loyal online communities. Built and scaled an educational YouTube channel to 12,000+ subscribers organically through scripting, editing, SEO, and audience engagement—backed by WhatsApp marketing, AI content workflows, Meta & Google Ads, and Vibe-Coded websites & web apps.',
  careerObjective:
    'To join a creative, growth-oriented brand or agency where I can lead social media content creation, video scripting & editing, YouTube and Reels audience growth, WhatsApp community engagement, and support paid campaigns (Meta & Google Ads) and AI-built web experiences.',
  declaration:
    'I hereby declare that the information provided above is true and correct to the best of my knowledge and belief.',
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '12,000+',
    label: 'Organic YouTube Subscribers',
    context: 'Built from scratch with scripting, editing & YouTube SEO',
  },
  {
    value: '2+ Years',
    label: 'Social Content & Channel Ops',
    context: 'End-to-end content calendars, hooks & promotional storytelling',
  },
  {
    value: 'AI + Video',
    label: 'High-Retention Creative Engine',
    context: 'Fast scripting, caption systems, editing & product placement',
  },
  {
    value: 'Ads & Web',
    label: 'Full-Stack Growth Support',
    context: 'Meta Ads, Google Ads, WhatsApp funnels & Vibe-Coded sites',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'youtube-content',
    index: '01',
    title: 'YouTube Growth & Educational Storytelling',
    category: 'content',
    categoryLabel: 'Content Creation',
    focusTag: '12,000+ Organic Subscribers Built',
    summary:
      'End-to-end channel architecture—researching audience pain points, writing engaging scripts, optimizing SEO metadata, and retaining viewers organically.',
    deliverables: [
      'Proven track record scaling an educational YouTube channel to 12,000+ organic subscribers',
      'Topic ideation, hook scripting, keyword research & high-CTR title/thumbnail direction',
      'Consistent publishing workflows focused on watch time and community trust',
    ],
    accentHex: '#2563EB',
    isCoreContent: true,
  },
  {
    id: 'video-editing',
    index: '02',
    title: 'Short-Form Reels, Shorts & Video Editing',
    category: 'video',
    categoryLabel: 'Video & Editing',
    focusTag: 'Promotional Reels · Product Shoots · Pacing',
    summary:
      'Crafting crisp, scroll-stopping social media videos and promotional product clips tailored for Instagram Reels, YouTube Shorts, and Facebook feeds.',
    deliverables: [
      'Tight pacing, visual storytelling, clean subtitles & retention-focused edits',
      'Promotional product videos and natural product placement that drive viewer action',
      'Repurposing long-form educational topics into multi-platform short clips',
    ],
    accentHex: '#38BDF8',
    isCoreContent: true,
  },
  {
    id: 'social-strategy',
    index: '03',
    title: 'Social Media Strategy & AI Content Systems',
    category: 'content',
    categoryLabel: 'Content Creation',
    focusTag: 'Content Calendars · Hooks · AI Velocity',
    summary:
      'Planning cohesive multi-platform content calendars and using AI creative workflows to accelerate ideation, captions, trend adaptation, and brand voice.',
    deliverables: [
      'Monthly social media content planning across YouTube, Instagram & Facebook',
      'AI-assisted script drafting, caption writing, hashtag/SEO clustering & creative briefs',
      'Trend monitoring to keep brand content timely, relatable, and shareable',
    ],
    accentHex: '#F59E0B',
    isCoreContent: true,
  },
  {
    id: 'whatsapp-community',
    index: '04',
    title: 'Audience Engagement & WhatsApp Marketing',
    category: 'growth',
    categoryLabel: 'Community & Growth',
    focusTag: 'Direct Follow-Up · Customer Relationships',
    summary:
      'Converting social viewers into loyal customers through responsive comment/DM interaction, structured WhatsApp marketing broadcasts, and consistent follow-ups.',
    deliverables: [
      'Direct WhatsApp promotional campaigns and warm lead follow-up sequences',
      'Active community management across YouTube comments, DMs & buyer inquiries',
      'Relationship-first communication that supports product sales and repeat trust',
    ],
    accentHex: '#10B981',
  },
  {
    id: 'paid-ads',
    index: '05',
    title: 'Meta Ads & Google Ads Campaigns',
    category: 'growth',
    categoryLabel: 'Paid Support',
    focusTag: 'Facebook, Instagram & Search Promotion',
    summary:
      'Amplifying top-performing organic content with targeted Meta Ads (Facebook/Instagram) and Google Search/YouTube campaigns to capture ready-to-buy leads.',
    deliverables: [
      'Pairing winning video creatives with Meta Click-to-WhatsApp & Lead Gen campaigns',
      'Google Search & YouTube ad keyword targeting aligned to organic SEO insights',
      'Audience retargeting and creative hook iteration to improve inquiry quality',
    ],
    accentHex: '#EC4899',
  },
  {
    id: 'vibe-coding',
    index: '06',
    title: 'Vibe Coding — Websites & Web Apps',
    category: 'web',
    categoryLabel: 'Web & Apps',
    focusTag: 'Landing Pages · Interactive Digital Assets',
    summary:
      'Building fast, mobile-ready brand websites, creator link hubs, landing pages, and interactive web apps using AI-assisted Vibe Coding workflows.',
    deliverables: [
      'Responsive campaign landing pages built for social bio links and WhatsApp traffic',
      'Interactive digital portfolios, product showcases & lightweight business web apps',
      'Rapid prototyping so marketing ideas go live in hours instead of weeks',
    ],
    accentHex: '#6366F1',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Social Media Content Creator & Channel Manager',
    period: '2 Years Experience',
    location: 'Hyderabad, Telangana',
    headlineMetric: '12,000+ Organic YouTube Subscribers',
    highlights: [
      'Built and grew an educational YouTube channel organically to 12,000+ subscribers through scripting, video editing, SEO, and retention strategy.',
      'Created promotional social content, hooks, and product showcases tailored for digital audiences across platforms.',
      'Managed product placement, online brand promotion, and audience engagement to support measurable sales growth.',
      'Executed WhatsApp marketing and consistent customer follow-up to turn engaged viewers into active inquiries.',
      'Integrated AI tools for rapid content ideation, persuasive captions, campaign strategy, and supporting web assets.',
    ],
  },
];

export const EDUCATION = {
  degree: 'Intermediate Pass (English Medium)',
  institution: 'Visionary Junior College',
  location: 'Hyderabad, Telangana',
};

export const STRENGTHS: string[] = [
  'Creative storyteller who translates complex topics and products into engaging video content',
  'Consistent, disciplined execution across daily content production and publishing schedules',
  'Clear, confident communicator across online audiences, customers, and creative teams',
  'Fast learner who rapidly adopts AI creative tools, ad platforms, and Vibe Coding workflows',
  'Strong time management balancing scripting, editing, SEO, and follow-up responsibilities',
];

export const INTERESTS: string[] = [
  'Educational content & video editing',
  'Digital marketing & creator trends',
  'Personal development books',
  'Traveling & experiencing new cultures',
  'Playing & watching sports',
];

export const HIRING_PILLARS: HiringPillar[] = [
  {
    index: '01',
    title: 'Content-First Organic Growth',
    detail:
      'Proven ability to build a 12,000+ subscriber audience from zero using strong hooks, scripting, editing, and SEO—not empty vanity tricks.',
  },
  {
    index: '02',
    title: 'End-to-End Creator Execution',
    detail:
      'Handles ideation, scripting, video editing, captions, product placement, and audience replies under one roof with AI-boosted speed.',
  },
  {
    index: '03',
    title: 'Creative + Paid + Web Synergy',
    detail:
      'Goes beyond editing by supporting Meta & Google Ads creatives, WhatsApp conversion follow-ups, and Vibe-Coded campaign landing pages.',
  },
  {
    index: '04',
    title: 'Ready for Immediate Impact',
    detail:
      'Based in Hyderabad and available immediately for full-time, hybrid, or remote Social Media & Content Creator roles.',
  },
];
