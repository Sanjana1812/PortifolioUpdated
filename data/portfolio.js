/**
 * Portfolio copy & structured data — edit here only; components import these exports.
 * Palette (do not add other colors in UI): #1a1818 bg, #f3eee3 text, #8a84b0 accent.
 */

export const site = {
  name: 'Parachuru Padma Sanjana',
  sidebarBrand: 'SANJANA',
  nav: [
    { id: 'hero', label: 'Hero' },
    { id: 'projects', label: 'Projects' },
    { id: 'lab', label: 'Lab' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
  ],
  footerNote: 'Built with React · Edit copy in data/portfolio.js',
}

export const heroTerminal = {
  windowTitle: 'stack.ts — ~/portfolio',
  /** Milliseconds between typed characters */
  typingSpeedMs: 20,
  /** Lines shown in the fake editor (typed sequentially with newlines) */
  codeLines: [
    'const dev = {',
    '  name: "Sanjana",',
    '  stack: ["FastAPI", "PostgreSQL", "React"],',
    '};',
  ],
}

export const projects = [
  {
    id: 'ksheerabdhi',
    name: 'Ksheerabdhi',
    statusLabel: 'Live',
    description: [
      'Ksheerabdhi is a live full-stack product built for high-end ethnic e-commerce: a React front end, FastAPI services, and PostgreSQL holding catalog, merchandising, checkout, and inventory with strict relational integrity.',
      'The hard part is running it as a single-developer enterprise system—one person owning UX, APIs, schema design, and operations so the platform stays coherent, observable, and safe to extend without a large team.',
    ],
    architecturePlaceholder:
      'Drop an exported diagram (SVG/PNG) or embed your draw.io export here.',
    tables: [
      'users',
      'products',
      'product_variants',
      'orders',
      'order_items',
      'inventory_movements',
    ],
  },
  {
    id: 'brain-birds',
    name: 'Brain Birds',
    statusLabel: 'Live',
    description: [
      'Internal tool for Tech Birds: employee performance tracking and structured “Sample Interviews” for freshers.',
      'Same stack as my flagship work—React for operational UI, FastAPI for workflow APIs, PostgreSQL for auditable records and reporting.',
    ],
    architecturePlaceholder:
      'Placeholder for service boundaries diagram (API ↔ workers ↔ DB).',
    tables: [
      'employees',
      'performance_reviews',
      'interview_templates',
      'interview_sessions',
      'audit_log',
    ],
  },
]

export const learningLab = {
  title: 'Learning Lab',
  sprintSubheader: 'Current Sprint: Java Full-Stack Migration.',
  subtext:
    'Java fundamentals and JS practice, logged like commits—consistency over hero days.',
  /** GitHub-style heatmap: each inner array is one week (Sun→Sat), values 0–4 = intensity */
  heatmapWeeks: [
    [0, 1, 2, 1, 0, 2, 1],
    [1, 2, 2, 3, 1, 2, 2],
    [0, 1, 3, 2, 2, 3, 1],
    [2, 2, 1, 2, 3, 2, 2],
    [1, 0, 2, 1, 2, 3, 2],
    [2, 3, 2, 3, 2, 1, 2],
    [1, 2, 2, 1, 2, 2, 3],
    [0, 1, 1, 2, 2, 2, 1],
    [2, 2, 3, 3, 2, 2, 2],
    [1, 2, 1, 2, 3, 1, 0],
    [2, 1, 2, 2, 2, 3, 2],
    [1, 3, 2, 2, 1, 2, 2],
  ],
  heatmapLegendLess: 'Less',
  heatmapLegendMore: 'More',
}

export const about = {
  title: 'About',
  paragraphs: [
    'Full-Stack Engineer transitioning from Python mastery to Java enterprise architecture.',
    'Focused on high-integrity systems and PostgreSQL-first design.',
  ],
}

export const skills = {
  title: 'Skills',
  items: [
    'Python · Django',
    'FastAPI · PostgreSQL',
    'React · TypeScript',
    'Supabase · Git',
  ],
}
