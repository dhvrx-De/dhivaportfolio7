export interface SkillCategory {
  index: string;
  title: string;
  icon: 'code' | 'analytics' | 'database' | 'ai' | 'tools';
  accent: 'terracotta' | 'amber' | 'graphite' | 'bronze' | 'sage';
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  status: string;
  featured?: boolean;
  visualType: 'charge-guard' | 'finance-suite' | 'call-center';
  problem: string;
  summary: string;
  contribution: string;
  highlights: string[];
  roadmapNotes?: string[];
  technologies: string[];
  githubUrl?: string;
}

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  meta?: string;
  accent: 'terracotta' | 'amber' | 'graphite';
  responsibilities: string[];
  note?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  period: string;
}

export interface BeyondWorkItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  accent: 'terracotta' | 'amber' | 'sage';
}

export const PROFILE = {
  name: 'Dhivagar D',
  displayName: 'DHIVAGAR D',
  role: 'Data Analyst | Aspiring Business Intelligence Professional',
  tagline: 'Turning Data Into Meaningful Insights.',
  heroIntro:
    "I'm passionate about transforming raw data into meaningful insights, solving real-world problems, and developing practical data-driven solutions.",
  email: 'dhvrx7@gmail.com',
  phone: '7871819815',
  githubProfileUrl: 'https://github.com/dhvrx-De',
  githubProfileLabel: 'github.com/dhvrx-De',
  linkedinUrl: 'https://www.linkedin.com/in/dhivagar-d07',
  linkedinLabel: 'linkedin.com/in/dhivagar-d07',
  portraitSrc: '/dhivagar-portrait.jpg',
  resumePdfPath: '/Dhivagar_D_Resume.pdf',
  resumeDownloadName: 'Dhivagar_D_Resume.pdf',
  aboutIntro:
    "I'm an aspiring Data Analyst and Data Engineer with an academic background in Artificial Intelligence and Data Science. I enjoy working with data, developing analytical solutions, and presenting information through meaningful visualizations. My focus is on combining technical knowledge, analytical thinking, and practical problem-solving to create useful outcomes.",
  details: [
    { label: 'Name', value: 'Dhivagar D' },
    { label: 'Education', value: 'B.Tech Artificial Intelligence and Data Science' },
    { label: 'Institution', value: 'IFET College of Engineering' },
    { label: 'CGPA', value: '8.2' },
    { label: 'Primary Focus', value: 'Data Analytics and Business Intelligence' },
    { label: 'Career Interest', value: 'Data Analytics, Data Engineering and BI' },
  ],
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Beyond Work', href: '#beyond-work' },
  { label: 'Contact', href: '#contact' },
];

// Strictly verified skills from resume and project information.
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: '01',
    title: 'Programming',
    icon: 'code',
    accent: 'terracotta',
<<<<<<< HEAD
    skills: ['Python', 'c', 'cpp(c++)', 'java'],
=======
    skills: ['Python'],
>>>>>>> 290fc5749ef871c31830e9220cb50bfd0077baa6
  },
  {
    index: '02',
    title: 'Data Analytics',
    icon: 'analytics',
    accent: 'amber',
    skills: [
      'SQL',
      'Data Analytics',
      'Data Cleaning',
      'Data Visualization',
      'Dashboard Analytics',
      'ETL Fundamentals',
      'Data Modeling & Structures',
    ],
  },
  {
    index: '03',
    title: 'Databases',
    icon: 'database',
    accent: 'graphite',
    skills: ['Database Management', 'SQL Querying', 'PostgreSQL'],
  },
  {
    index: '04',
    title: 'AI & Data Science',
    icon: 'ai',
    accent: 'bronze',
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'Natural Language Processing',
    ],
  },
  {
    index: '05',
    title: 'Tools & Technologies',
    icon: 'tools',
    accent: 'sage',
    skills: ['Power BI', 'Excel', 'GitHub', 'Web Development', 'Internet of Things (IoT)'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'charge-guard',
    title: 'Charge-Guard',
    subtitle: 'EV Charging Management Platform',
    period: 'June 2026 – Present',
    status: 'In Development',
    featured: true,
    visualType: 'charge-guard',
    problem:
      'EV charging operators and users need clear visibility into charging sessions, station status, energy consumption, and faults without relying on fragmented manual monitoring.',
    summary:
      'A digital-twin-based EV charging management platform focused on monitoring charging stations, energy consumption, charging performance, fault detection, and real-time alerts.',
    contribution:
      'Building a full-stack architecture connecting a React interface with a Node.js and Express.js backend, PostgreSQL database, hardware-facing API routes, authentication, user and operator roles, and Socket.IO real-time updates.',
    highlights: [
      'User and operator functionality supported by an authentication system.',
      'REST API backend built with Node.js and Express.js, including hardware-related API routes.',
      'PostgreSQL database for structured station and charging session data.',
      'Socket.IO integration for real-time station updates and alert workflows.',
      'Designed around monitoring energy consumption, charging performance, and fault detection.',
    ],
    roadmapNotes: [
      'Battery-health insights (in progress)',
      'Centralized station-level reporting (in progress)',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Socket.IO'],
    githubUrl: 'https://github.com/dhvrx-De/Charge-Guard',
  },
  {
    id: 'smart-finance-suite',
    title: 'Smart Finance Suite',
    subtitle: 'Financial Tracking & Live Budget Analytics',
    period: 'Aug 2025 – Dec 2025',
    status: 'Completed',
    visualType: 'finance-suite',
    problem:
      'Individuals and organizations often lack a consolidated view of ongoing expenses, savings, and budget trends across scattered records.',
    summary:
      'A financial tracking application for individuals and companies to monitor expenses and savings using real-time data pipelines and live dashboards.',
    contribution:
      'Integrated real-time data pipelines into live analytical dashboards backed by structured data aggregation for accurate reporting of financial health and budget trends.',
    highlights: [
      'Supports both individual and company expense and savings tracking.',
      'Connects real-time data pipelines directly to live reporting dashboards.',
      'Structured data aggregation ensures accurate financial health and budget trend views.',
    ],
    technologies: ['Data Pipelines', 'Live Dashboards', 'Data Aggregation', 'Data Analytics'],
  },
  {
    id: 'call-center-metrics',
    title: 'Call Center Performance Metrics',
    subtitle: 'Power BI-Driven Analytical Dashboard',
    period: 'Feb 2025',
    status: 'Completed · Retech Solutions',
    visualType: 'call-center',
    problem:
      'Raw operational call center datasets required cleaning and consistent structuring before they could support accurate performance reporting.',
    summary:
      'An end-to-end data visualization solution developed during the Data Analytics internship at Retech Solutions Pvt Ltd.',
    contribution:
      'Cleaned, transformed, and structured raw operational datasets to enable seamless data integration and delivered an interactive Power BI dashboard.',
    highlights: [
      'End-to-end data preparation and transformation workflow.',
      'Structured raw operational datasets for reliable KPI integration.',
      'Built an analytical Power BI dashboard for clear operational reporting.',
    ],
    technologies: ['Power BI', 'Data Cleaning', 'ETL Fundamentals', 'Dashboard Analytics'],
  },
];

// Chronological entries — using verified details provided by Dhivagar D.
export const EXPERIENCES: ExperienceItem[] = [
  {
    organization: 'ZOHO',
    role: 'Software Developer',
    period: 'Sep 2026 – Dec 2026',
    meta: '4 months',
    accent: 'terracotta',
    responsibilities: [
      'Worked as a Software Developer contributing to software development projects across a 4-month tenure.',
      'Collaborated closely with associated team members to develop, refine, and support project deliverables.',
    ],
  },
  {
    organization: 'CODEJETS',
    role: 'Artificial Intelligence (AI) Intern',
    period: 'Jan 2026 – Feb 2026',
    meta: 'Virtual',
    accent: 'amber',
    responsibilities: [
      'Gained hands-on exposure to practical AI implementation and solution design.',
      'Collaborated remotely to analyze and build basic modules for AI-based automation.',
    ],
  },
  {
    organization: 'RETECH SOLUTIONS PVT LTD',
    role: 'Data Analytics Intern',
    period: 'Feb 2025',
    accent: 'graphite',
    responsibilities: [
      'Developed an end-to-end data visualization solution titled "Call Center Performance Metrics: A Power BI-Driven Analytical Dashboard."',
      'Cleaned, transformed, and structured raw operational datasets to enable seamless data integration and accurate reporting.',
    ],
  },
];

export const EDUCATION = {
  degree: 'B.Tech in Artificial Intelligence and Data Science',
  institution: 'IFET College of Engineering',
  status: 'Final Year',
  cgpa: '8.2',
};

export const FEATURED_CERTIFICATION = {
  title: 'Artificial Intelligence and Data Science',
  institution: 'IIT Indore',
  period: '2025 – 2026',
  description:
    'Specialized program in Artificial Intelligence and Data Science associated with IIT Indore, strengthening core foundations across data science, modeling, and analytical problem-solving alongside undergraduate studies.',
};

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Artificial Intelligence Certificate', issuer: 'IBM', period: 'Feb 2026' },
  { title: 'SQL Course Certificate', issuer: 'IntelliPaat', period: 'Feb 2026' },
  { title: 'Prompt Engineering', issuer: 'Infosys Springboard', period: 'Feb 2026' },
  { title: 'Generative AI', issuer: 'Infosys Springboard', period: 'Feb 2026' },
  {
    title: 'Drone Technology Certification',
    issuer: 'ATAAL, Pondy',
    period: 'Aug 2025 – Oct 2025',
  },
  {
    title: 'CCNA (Cisco Certified Network Associate)',
    issuer: 'Cisco',
    period: 'Jan 2025',
  },
];

export const BEYOND_WORK: BeyondWorkItem[] = [
  {
    index: '01',
    title: 'Data Analyst',
    subtitle: 'Analytical Thinking & Continuous Learning',
    description:
      'Driven by curiosity for how raw information explains real-world behavior. I enjoy exploring datasets, refining SQL and Power BI workflows, and building dashboards that turn complex numbers into clear decisions.',
    accent: 'terracotta',
  },
  {
    index: '02',
    title: 'Trainer',
    subtitle: "Data Analyst Trainer · Coder's Club",
    description:
      'Conducted peer-to-peer technical training bootcamps guiding engineering club members through essential data analytics milestones and visual presentation concepts.',
    accent: 'amber',
  },
  {
    index: '03',
    title: 'National Softball Player',
    subtitle: 'Under-19 Championship · Tamil Nadu',
    description:
      'Represented Tamil Nadu in the National Under-19 Softball Championship held in Hyderabad, and competed in Under-19 district cricket leagues with the Thiruvallur District Cricket Association (TDCA)—building discipline, focus, and competitive teamwork.',
    accent: 'sage',
  },
];
