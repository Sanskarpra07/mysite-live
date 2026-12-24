export const PROFILE = {
  name: 'Sanskar Man Pradhan',
  role: 'Website Support & Content Management',
  location: 'Lalitpur, Nepal',
  coords: '27.66° N, 85.32° E',
  email: 'pradhansanskar86@gmail.com',
  github: 'https://github.com/Sanskarpra07',
  linkedin: 'https://www.linkedin.com/in/sanskar-pradhan-246622282/',
  instagram: 'https://www.instagram.com/theofficial_sanskar/',
  cvUrl: 'assets/Sanskar-Man-Pradhan-CV.pdf',
  avatarUrl: 'assets/sanskar-man-pradhan-profile-640.webp',
  formspree: 'https://formspree.io/f/xvzedvlq',
  bioLead:
    'I help websites get online, stay accessible, and keep their content clear and up to date.',
  bioParagraphs: [
    'I assist with website launches by connecting domains, configuring DNS records, and checking that everything works correctly. I also set up Microsoft Outlook and webmail accounts and help resolve common email issues.',
    'For existing websites, I handle content updates, create backups when needed, and provide basic troubleshooting. When issues involve hosting or server infrastructure, I coordinate with the hosting provider’s support team and use AI tools to research problems and support troubleshooting.',
  ],
};

// Positions match the isometric circuit-board composition from the reference image.
export const STATIONS = [
  {
    id: 'domains',
    key: '1',
    label: 'WEBSITE SUPPORT',
    kicker: '01 · WEBSITE LAUNCH & TECHNICAL SUPPORT',
    pos: [-8.2, 0, -4.6],
    labelOffset: [1.3, 0.25, 2.55],
    route: [
      [0, 0, -1.6],
      [0, 0, -4.6],
      [-5.6, 0, -4.6],
      [-8.2, 0, -4.6],
    ],
  },
  {
    id: 'works',
    key: '2',
    label: 'WORKS',
    kicker: '02 · SELECTED PROJECTS',
    pos: [-1.0, 0, -7.8],
    labelOffset: [1.65, 0.25, 2.75],
    route: [
      [0, 0, -1.6],
      [0, 0, -4.2],
      [-1.0, 0, -4.2],
      [-1.0, 0, -7.8],
    ],
  },
  {
    id: 'contact',
    key: '3',
    label: 'CONTACT',
    kicker: '03 · TRANSMISSIONS & INQUIRIES',
    pos: [6.4, 0, -4.8],
    labelOffset: [-1.1, 0.25, 2.65],
    route: [
      [1.6, 0, 0],
      [4.2, 0, 0],
      [4.2, 0, -4.8],
      [6.4, 0, -4.8],
    ],
  },
  {
    id: 'experience',
    key: '4',
    label: 'EXPERIENCE',
    kicker: '04 · TIMELINE & EDUCATION',
    pos: [-8.4, 0, 3.8],
    labelOffset: [1.2, 0.25, -2.0],
    route: [
      [-1.6, 0, 0],
      [-5.2, 0, 0],
      [-5.2, 0, 3.8],
      [-8.4, 0, 3.8],
    ],
  },
  {
    id: 'skills',
    key: '5',
    label: 'SKILLS',
    kicker: '05 · INTERACTIVE CAPABILITIES',
    pos: [0.3, 0, 6.2],
    labelOffset: [1.7, 0.25, 1.3],
    route: [
      [0, 0, 1.6],
      [0, 0, 4.2],
      [0.3, 0, 4.2],
      [0.3, 0, 6.2],
    ],
  },
  {
    id: 'resume',
    key: '6',
    label: 'RESUME',
    kicker: '06 · CURRICULUM VITAE',
    pos: [8.4, 0, 1.8],
    labelOffset: [-2.1, 0.25, 1.3],
    route: [
      [1.6, 0, 0],
      [5.6, 0, 0],
      [5.6, 0, 1.8],
      [8.4, 0, 1.8],
    ],
  },
  {
    id: 'about',
    key: '7',
    label: 'ABOUT ME',
    kicker: '07 · PROFILE & SYSTEM SPEC',
    pos: [6.8, 0, 6.8],
    labelOffset: [-1.8, 0.25, -1.6],
    route: [
      [0.9, 0, 1.6],
      [0.9, 0, 3.2],
      [4.5, 0, 3.2],
      [4.5, 0, 6.8],
      [6.8, 0, 6.8],
    ],
  },
];

export const PROJECTS = [
  {
    index: '01',
    year: '2026',
    title: 'Interactive Circuit Portfolio',
    preview: 'circuit',
    desc: 'This very site — a WebGL isometric circuit hub built with vanilla Three.js, synthesized Web Audio cues, and zero build step for instant GitHub Pages deployment.',
    tags: ['Three.js', 'WebGL', 'Web Audio', 'ES Modules'],
    links: [
      { label: 'Source', url: 'https://github.com/Sanskarpra07/mysite-live' },
    ],
  },
  {
    index: '02',
    year: '2025',
    title: 'MegaFoot Shoe Store',
    preview: 'shoe',
    desc: 'A concept shoe storefront featuring filters, cart and wishlist interactions, order tracking, accounts, an admin panel, and responsive e-commerce UI.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'UI'],
    links: [
      { label: 'Live Demo', url: 'shoe-store/' },
      { label: 'Source', url: 'https://github.com/Sanskarpra07/shoe_store' },
    ],
  },
  {
    index: '03',
    year: '2025',
    title: 'Medical IMS',
    preview: 'medical',
    desc: 'A medical inventory management system with a stock dashboard, product and category management, stock logs, and authenticated user accounts.',
    tags: ['PHP', 'MySQL', 'Dashboard'],
    links: [
      { label: 'Source', url: 'https://github.com/Sanskarpra07/Medical-IMS' },
    ],
  },
  {
    index: '04',
    year: '2025',
    title: 'Daura & Co.',
    preview: 'daura',
    desc: 'A mobile-first clothing storefront for a Nepali menswear label, balancing traditional identity with modern category layouts and cart flows.',
    tags: ['HTML', 'CSS', 'JS', 'Bootstrap'],
    links: [
      { label: 'Live Site', url: 'https://dauraandco.vercel.app' },
      { label: 'Source', url: 'https://github.com/Sanskarpra07/clothes-store' },
    ],
  },
];

export const FACTSHEET_PIPELINE = [
  {
    id: 'raw',
    tab: '01 · Website Go-Live',
    title: 'WEBSITE GO-LIVE · LAUNCH ASSISTANCE',
    rows: [
      ['Focus', 'Website launch assistance'],
      ['Tasks', 'Domain connection, DNS record configuration, launch checks, and basic website accessibility checks'],
      ['Goal', 'Help websites become accessible online'],
    ],
  },
  {
    id: 'cms',
    tab: '02 · Email Configuration',
    title: 'EMAIL CONFIGURATION · OUTLOOK & WEBMAIL',
    rows: [
      ['Focus', 'Microsoft Outlook & Webmail'],
      ['Tasks', 'Email account setup, Outlook configuration, incoming and outgoing mail settings, and email troubleshooting'],
      ['Goal', 'Ensure business email accounts work correctly'],
    ],
  },
  {
    id: 'live',
    tab: '03 · Backup & Support',
    title: 'BACKUP & TECHNICAL SUPPORT · MAINTENANCE ASSISTANCE',
    rows: [
      ['Focus', 'Website maintenance assistance'],
      ['Tasks', 'Website backups, basic troubleshooting, fixing common website issues, coordinating with hosting provider support, and AI-assisted technical research'],
      ['Goal', 'Help keep websites functional and assist with resolving technical problems'],
    ],
  },
];

export const EXPERIENCE = [
  {
    index: '01',
    period: 'CURRENT',
    title: 'Longtail e-Media',
    role: 'Website Support & Content Management',
    desc: 'Assisting with website launches, connecting domains and configuring DNS records, setting up Microsoft Outlook and webmail accounts, handling content updates and backups, and coordinating with hosting provider support to resolve technical issues.',
    tags: ['Website Launches', 'DNS & Email Setup', 'Content Updates', 'Technical Support'],
  },
  {
    index: '02',
    period: 'ONGOING',
    title: 'Mega College · BCA',
    role: 'Bachelor of Computer Applications',
    desc: 'Building strong foundations across web development, databases, software systems, and modern frontend practices while applying classroom theory to live client and personal sites.',
    tags: ['Web Systems', 'Databases', 'PHP / MySQL', 'React (Learning)'],
  },
  {
    index: '03',
    period: '2024 — 2026',
    title: 'Independent Web & Content Projects',
    role: 'Static Web Design & Content Structuring',
    desc: 'Designing and maintaining lightweight static websites, portfolios, and storefront demos focused on clarity, fast loads, and structured presentation.',
    tags: ['HTML / CSS / JS', 'Content Strategy', 'Static Sites'],
  },
];

export const SKILLS = [
  { id: 'dns', name: 'DNS & Domain Connection', cat: 'SUPPORT', level: 80 },
  { id: 'hosting', name: 'Hosting Support Coordination', cat: 'SUPPORT', level: 78 },
  { id: 'cms', name: 'Website Content Updates', cat: 'CONTENT', level: 88 },
  { id: 'factsheets', name: 'Outlook & Webmail Setup', cat: 'SUPPORT', level: 82 },
  { id: 'writing', name: 'Content Writing', cat: 'CONTENT', level: 92 },
  { id: 'seo', name: 'SEO Structuring', cat: 'CONTENT', level: 80 },
  { id: 'htmlcss', name: 'HTML & CSS', cat: 'WEB', level: 90 },
  { id: 'js', name: 'JavaScript', cat: 'WEB', level: 78 },
  { id: 'php', name: 'PHP & MySQL', cat: 'WEB', level: 76 },
  { id: 'react', name: 'React (Learning)', cat: 'WEB', level: 55 },
  { id: 'wp', name: 'WordPress', cat: 'CMS', level: 84 },
  { id: 'figma', name: 'Figma & Photoshop', cat: 'DESIGN', level: 78 },
];

export const PRELAUNCH_CHECKLIST = [
  { id: 'domain', label: 'Domain connected & registrar pointed' },
  { id: 'dns', label: 'DNS A / CNAME / MX records verified' },
  { id: 'ssl', label: 'HTTPS / SSL certificate active' },
  { id: 'email', label: 'Outlook & webmail send/receive tested' },
  { id: 'backup', label: 'Website backup saved before changes' },
  { id: 'qa', label: 'Live accessibility & mobile check passed' },
];

export const RESUME_HIGHLIGHTS = [
  ['Role Focus', 'Website Support & Content Management'],
  ['Current Workplace', 'Longtail e-Media'],
  ['Specialization', 'Website Launches, DNS & Business Email Setup'],
  ['Education', 'BCA — Mega College'],
  ['Base', 'Lalitpur, Nepal (UTC+5:45)'],
  ['Core Stack', 'HTML, CSS, JS, DNS & Domain Connection, Outlook / Webmail'],
];
