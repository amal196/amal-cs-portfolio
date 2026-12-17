export type SkillCategory = 'all' | 'development' | 'engineering' | 'tools';

export type PrismModeId = 'fullstack' | 'frontend' | 'backend' | 'systems';

export interface PrismLayerConfig {
  id: PrismModeId;
  label: string;
  coreTitle: string;
  summary: string;
  vertexLabels: [string, string, string, string, string, string];
  accentHex: string;
}

export interface ProofMetric {
  target?: number;
  suffix?: string;
  text?: string;
  label: string;
  sublabel: string;
  href: string;
}

export interface SkillGroup {
  number: string;
  title: string;
  category: Exclude<SkillCategory, 'all'>;
  featured?: boolean;
  items: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  badge: string;
  status?: 'In Development' | 'Built';
  previewGradient: string;
  screenshot?: string;
  description: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  badge: string;
  summary: string;
  featured?: boolean;
}

export const PROFILE = {
  initials: 'AC',
  name: 'Amal C S',
  greeting: "Hi, I'm Amal C S",
  displayName: 'AMAL C S',
  role: 'Software Developer · Software Engineer',
  headline: 'I Build Software That Solves Real Problems.',
  heroBio:
    "Hi, I'm Amal C S — a Computer Science postgraduate focused on building modern software applications. I combine problem-solving with hands-on development across frontend and backend technologies, turning ideas into functional, user-centric solutions with an emphasis on clean code, performance and reliability.",
  openToRoles: [
    'Software Engineer',
    'Software Developer',
    'Full-Stack Developer',
    'Frontend / React Developer',
    'Associate Software Engineer',
  ],
  aboutParagraph:
    'Focused on building reliable, scalable software solutions through thoughtful engineering and practical problem-solving. With an MSc in Computer Science and hands-on experience across modern web technologies, I approach development with an emphasis on clean architecture, maintainable code, performance, and usability.',
  aboutPillars: [
    { label: 'Architecture', value: 'Clean, modular MERN & RESTful APIs' },
    { label: 'Frontend Craft', value: 'Responsive React UI with state clarity' },
    { label: 'Engineering Rigor', value: 'DSA, OOP & maintainable codebases' },
  ],
  location: 'Kerala, India',
  email: 'amalcs485@gmail.com',
  phone: '+91 9656031788',
  phoneHref: 'tel:+919656031788',
  githubUrl: 'https://github.com/amal196',
  linkedinUrl: 'https://www.linkedin.com/in/amal-c-s-5181771b3/',
  cvFilename: 'Amal_CS_CV.pdf',
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    target: 3,
    suffix: '+',
    label: 'Projects Built & Active',
    sublabel: 'Flagship SchoolFlow & Full-Stack Apps',
    href: '#projects',
  },
  {
    target: 35,
    suffix: '+',
    label: 'Technologies & Tools',
    sublabel: 'MERN · SQL · DSA · System Design',
    href: '#skills',
  },
  {
    text: 'MSc',
    label: 'Computer Science (UK)',
    sublabel: 'University of Bedfordshire',
    href: '#education',
  },
];

export const PRISM_LAYERS: PrismLayerConfig[] = [
  {
    id: 'fullstack',
    label: 'Full-Stack',
    coreTitle: 'MERN Architecture Core',
    summary: 'React UI ↔ Express REST APIs ↔ MongoDB / SQL Persistence',
    vertexLabels: ['React', 'Node.js', 'Express', 'MongoDB', 'JS ES6+', 'REST API'],
    accentHex: '#4f46e5',
  },
  {
    id: 'frontend',
    label: 'Frontend',
    coreTitle: 'Interactive UI Layer',
    summary: 'React Hooks · Redux Toolkit · Tailwind CSS · Responsive UX',
    vertexLabels: ['React.js', 'Redux', 'Tailwind', 'Hooks', 'Router', 'CSS3'],
    accentHex: '#6366f1',
  },
  {
    id: 'backend',
    label: 'Backend',
    coreTitle: 'Server & Data Layer',
    summary: 'Node.js · Auth & RBAC Middleware · MongoDB & SQL Schemas',
    vertexLabels: ['Node.js', 'Express', 'Auth', 'MongoDB', 'SQL', 'CRUD'],
    accentHex: '#4338ca',
  },
  {
    id: 'systems',
    label: 'CS & Eng',
    coreTitle: 'Engineering Foundations',
    summary: 'DSA · OOP · MVC & Client-Server · SDLC · AI Workflow',
    vertexLabels: ['DSA', 'OOP', 'MVC', 'SDLC', 'Git', 'Security'],
    accentHex: '#7c3aed',
  },
];

export const CORE_STACK = [
  'React.js',
  'JavaScript (ES6+)',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Tailwind CSS',
  'REST APIs',
  'Redux Toolkit',
  'SQL',
  'Git & GitHub',
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'MSc Computer Science',
    institution: 'University of Bedfordshire',
    location: 'London, United Kingdom',
    badge: '★ Postgraduate · UK',
    summary:
      'Advanced study in software engineering, system architecture, and modern application development.',
    featured: true,
  },
  {
    degree: 'BSc Computer Science',
    institution: 'Mahatma Gandhi University',
    location: 'Kerala, India',
    badge: 'Undergraduate',
    summary:
      'Core foundation in data structures, algorithms, databases, and object-oriented programming.',
    featured: false,
  },
];

export const SKILL_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Domains (9)' },
  { id: 'development', label: 'Full-Stack & DB' },
  { id: 'engineering', label: 'CS & Architecture' },
  { id: 'tools', label: 'Tools & AI' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: '01',
    title: 'Frontend Development',
    category: 'development',
    featured: true,
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design', 'Bootstrap'],
  },
  {
    number: '02',
    title: 'Backend & APIs',
    category: 'development',
    featured: true,
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'Auth & Authorization',
      'Middleware',
      'CRUD & Integration',
    ],
  },
  {
    number: '03',
    title: 'React Architecture',
    category: 'development',
    featured: true,
    items: [
      'React Hooks',
      'React Router',
      'Redux Toolkit',
      'Context API',
      'State Management',
      'Reusable Components',
    ],
  },
  {
    number: '04',
    title: 'Databases & Modelling',
    category: 'development',
    items: ['MongoDB', 'SQL', 'Database Design', 'Schema Design', 'Data Modelling'],
  },
  {
    number: '05',
    title: 'Programming Languages',
    category: 'engineering',
    items: ['JavaScript (ES6+)', 'Python', 'Java', 'C', 'C++'],
  },
  {
    number: '06',
    title: 'Engineering Fundamentals',
    category: 'engineering',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'Time & Space Complexity',
      'SDLC',
      'Debugging',
      'Design Patterns',
    ],
  },
  {
    number: '07',
    title: 'System & Design',
    category: 'engineering',
    items: [
      'Client-Server Architecture',
      'MVC Architecture',
      'REST Architecture',
      'Auth Flows',
      'Security Fundamentals',
      'Scalability Concepts',
    ],
  },
  {
    number: '08',
    title: 'Tools & Deployment',
    category: 'tools',
    items: ['Git & GitHub', 'VS Code', 'Postman', 'Vercel', 'Render', 'npm', 'Chrome DevTools'],
  },
  {
    number: '09',
    title: 'AI-Assisted Workflow',
    category: 'tools',
    items: [
      'AI-Assisted Coding',
      'AI Debugging & Refactoring',
      'Prompt Engineering',
      'ChatGPT · Claude · Cursor',
    ],
  },
];

export const MARQUEE_ITEMS = [
  'JavaScript (ES6+)',
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'SQL',
  'Tailwind CSS',
  'Redux Toolkit',
  'REST APIs',
  'Git & GitHub',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'schoolflow',
    number: '01',
    name: 'SchoolFlow',
    subtitle: 'School Management Platform',
    badge: '01 · FLAGSHIP PROJECT · IN DEVELOPMENT',
    status: 'In Development',
    previewGradient: 'from-indigo-50/90 via-white to-sky-50/90',
    description:
      'A centralized school management platform designed to simplify academic administration, streamline communication, and connect administrators, teachers, parents, and students in one unified experience.',
    highlights: [
      'Multi-role access control for Admins, Teachers, Parents, and Students',
      'RESTful backend APIs with structured MongoDB data modelling',
      'Centralized workflows for attendance, academic records, and notices',
    ],
    tags: ['MERN Stack', 'Role-Based Access', 'REST APIs', 'MongoDB'],
    featured: true,
  },
  {
    id: 'expyro',
    number: '02',
    name: 'Expyro',
    subtitle: 'Food Inventory & Expiry Tracking',
    badge: '02 · BUILT',
    status: 'Built',
    previewGradient: 'from-indigo-50/80 via-white to-emerald-50/80',
    screenshot: '/projects/expyro.jpg',
    description:
      'A smart inventory management application that helps users track food products, monitor expiry dates, and reduce waste through an intuitive, organized interface.',
    highlights: [
      'Full-stack CRUD tracking with Express.js & MongoDB persistence',
      'Real-time expiry status indicators for upcoming and expired items',
      'Clean filtering and responsive inventory dashboard',
    ],
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/amal196/expyro',
    liveUrl: 'https://frontend-gamma-murex-ig157om1to.vercel.app/',
  },
  {
    id: 'clinicq',
    number: '03',
    name: 'ClinicQ',
    subtitle: 'Clinic Appointment & Queue Management',
    badge: '03 · BUILT',
    status: 'Built',
    previewGradient: 'from-sky-50/80 via-white to-indigo-50/80',
    screenshot: '/projects/clinicq.jpg',
    description:
      'A clinic management application that simplifies patient registration, appointment scheduling, and live queue tracking to improve patient flow.',
    highlights: [
      'Multi-view workflow powered by React Router',
      'Live patient token & appointment queue management',
      'Persistent client-side state via LocalStorage',
    ],
    tags: ['React', 'JavaScript', 'React Router', 'LocalStorage'],
    githubUrl: 'https://github.com/amal196/Clinic-Q',
    liveUrl: 'https://clinic-q-two.vercel.app/',
  },
  {
    id: 'novacart',
    number: '04',
    name: 'NovaCart',
    subtitle: 'E-commerce Web Application',
    badge: '04 · BUILT',
    status: 'Built',
    previewGradient: 'from-rose-50/80 via-white to-indigo-50/80',
    screenshot: '/projects/novacart.jpg',
    description:
      'A responsive e-commerce storefront featuring smooth product browsing and cart management built with reusable React components.',
    highlights: [
      'Modular component architecture with Vite & React',
      'Interactive cart quantity, pricing, and product browsing',
      'Mobile-first responsive layout',
    ],
    tags: ['React', 'JavaScript', 'CSS', 'Vite'],
    githubUrl: 'https://github.com/amal196/Novacart',
    liveUrl: 'https://novacart-blond.vercel.app/',
  },
  {
    id: 'spendwise',
    number: '05',
    name: 'SpendWise',
    subtitle: 'Personal Expense Tracker',
    badge: '05 · BUILT',
    status: 'Built',
    previewGradient: 'from-amber-50/80 via-white to-indigo-50/80',
    screenshot: '/projects/spendwise.jpg',
    description:
      'A lightweight personal finance tracker that helps users log transactions, categorize expenses, and monitor spending habits clearly.',
    highlights: [
      'Zero-dependency vanilla JavaScript architecture',
      'Category breakdown and instant balance calculation',
      'LocalStorage persistence for seamless browser sessions',
    ],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage'],
    githubUrl: 'https://github.com/amal196/Spendwise-expense-tracker',
    liveUrl: 'https://amal196.github.io/Spendwise-expense-tracker/',
  },
];
