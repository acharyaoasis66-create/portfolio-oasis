export type ProjectCategory =
  | 'All'
  | 'Full Stack'
  | 'AI / Machine Learning'
  | 'Productivity'
  | 'Education'
  | 'Experiments';

export type ProjectTier = 'flagship' | 'featured' | 'concept' | 'academic';

export type ProjectStatus =
  | 'Live'
  | 'Active Development'
  | 'Hackathon Shortlist'
  | 'In Development'
  | 'Concept'
  | 'Academic Exploration';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'github' | 'secondary-live' | 'secondary-github';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  problem: string;
  highlights: string[];
  tech: string[];
  categories: Exclude<ProjectCategory, 'All'>[];
  status: ProjectStatus;
  tier: ProjectTier;
  year: string;
  links: ProjectLink[];
  image?: string;
  imageAlt?: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  artworkKey?:
    | 'syntax'
    | 'skillghar'
    | 'shikshya'
    | 'surgical'
    | 'switchboard'
    | 'quant';
  recognition?: string;
  architectureNote?: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: {
    name: string;
    stage: 'Core' | 'Working' | 'Exploring';
  }[];
}

export interface ExperienceEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  roleOrTeam: string;
  description: string;
  type: 'Competition' | 'Product' | 'Academic';
}

export const PORTFOLIO_CONFIG = {
  name: 'Oasis Acharya',
  firstName: 'Oasis',
  roleLine: 'Software Developer · Product Builder · CSE Student',
  headline: 'I turn ideas into things people can use.',
  subheadline:
    "I'm Oasis, a CSE student and independent product builder exploring software engineering, AI, and technology entrepreneurship. I enjoy taking ideas from a blank page to working products.",
  positioning:
    'I build software, experiment with emerging technologies, and turn ideas into products. Currently exploring the intersection of software engineering, artificial intelligence, and entrepreneurship.',
  education: 'B.Tech in Computer Science and Engineering',
  institution: 'BMS Institute of Technology and Management (BMSIT)',
  institutionShort: 'BMSIT, India',
  origin: 'Nepal',
  githubUsername: 'acharyaoasis66-create',
  githubUrl: 'https://github.com/acharyaoasis66-create',
  linkedinUrl: 'https://www.linkedin.com/in/oasis-acharya-88bb903bb/',
  email: 'acharyaoasis66@gmail.com' as string,
  emailPlaceholder: 'acharyaoasis66@gmail.com',
  // Set to true only when actively open for internships/collaborations.
  availabilityEnabled: false,
  availabilityLabel: 'Open to internship conversations',
  // Verified single-page PDF resume generated from project & profile details.
  resumeUrl: '/Oasis_Acharya_Resume.pdf' as string,
  defaultPortrait: '/assets/oasis-portrait.jpg',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campusly',
    title: 'Campusly',
    subtitle: 'All-in-one student social platform and campus digital commons',
    summary:
      'An all-in-one student social platform designed to bring campus communities together through communication, content, entertainment, and student opportunities.',
    problem:
      'College communication and discovery are fragmented across messaging groups, notice boards, and social feeds. Campusly unifies social interaction, real-time messaging, study collaboration, and campus opportunities into one cohesive product.',
    highlights: [
      'Social feed with post composer, stories, notes strip, comments, and mentions',
      'Real-time direct and group messaging with reactions and invite flows',
      'Communities, campus events, quests, lost-and-found, and study collaboration views',
      'Opportunities discovery and tracking built for student workflows',
      'Campus Arena with interactive entertainment and multiplayer experiences',
      'Command palette, notifications, offline indicator, and installable PWA support',
    ],
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Firebase Firestore',
      'Express',
      'Tailwind CSS',
      'Three.js',
      'Vite',
    ],
    categories: ['Full Stack'],
    status: 'Live',
    tier: 'flagship',
    year: '2026',
    image: '/assets/screenshots/campusly.jpg',
    imageAlt: 'Live screenshot of Campusly student social platform at campusly-tsi.vercel.app',
    secondaryImage: '/assets/screenshots/thecampusly.jpg',
    secondaryImageAlt: 'Live screenshot of Campusly Next.js commons at the-campusly.vercel.app',
    architectureNote:
      'Evolved across two public repositories: thecampsuly (Next.js App Router, React 19, Supabase SSR, Zod, PLpgSQL) and campusly.ai (React 19, Vite, Express, Supabase, Firestore, Three.js, PWA).',
    links: [
      {
        label: 'Visit Campusly',
        url: 'https://campusly-tsi.vercel.app',
        kind: 'live',
      },
      {
        label: 'campusly.ai Repo',
        url: 'https://github.com/acharyaoasis66-create/campusly.ai',
        kind: 'github',
      },
      {
        label: 'Previous Deployment',
        url: 'https://campusly-steel-beta.vercel.app',
        kind: 'secondary-live',
      },
      {
        label: 'thecampsuly Repo',
        url: 'https://github.com/acharyaoasis66-create/thecampsuly',
        kind: 'secondary-github',
      },
    ],
  },
  {
    id: 'what-did-i-miss',
    title: 'What Did I Miss?',
    subtitle: 'Local-first AI conversation intelligence for unread chats',
    summary:
      'A local-first application designed to help users catch up on unread WhatsApp conversations by transforming lengthy message histories into concise, evidence-linked summaries.',
    problem:
      'Busy group chats bury decisions, deadlines, and personal action items beneath hundreds of unread messages. Sending private chat logs blindly to third-party servers also raises real privacy concerns.',
    highlights: [
      'Dual analysis mode: instant in-browser rule-based analyzer requiring zero API keys',
      'Optional server-side Gemini AI integration (stateless Interactions API) strictly behind explicit user consent',
      'Accepts pasted chat logs or plain-text .txt exports up to 2 MB',
      'Surfaces key decisions, personal action items, deadlines, and mentions with evidence links',
      'Session-only privacy model with zero persistent conversation storage',
      'Automated unit and component test suite using Vitest and Testing Library',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Node.js', 'Tailwind CSS', 'Gemini API', 'Vitest'],
    categories: ['AI / Machine Learning', 'Productivity'],
    status: 'Hackathon Shortlist',
    tier: 'featured',
    year: '2026',
    recognition: 'Shortlisted for the PALS Hackathon interview stage',
    image: '/src/assets/images/project_what_did_i_miss_1798830009309.jpg',
    imageAlt:
      'Smartphone beside an open minimalist grid notebook, fountain pen, and glasses on dark slate',
    architectureNote:
      'No public hosted deployment — designed to run locally or on a Node-capable server so conversation exports and optional API keys remain strictly protected.',
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/acharyaoasis66-create/what-did-i-miss',
        kind: 'github',
      },
    ],
  },
  {
    id: 'polymath-os',
    title: 'Polymath OS',
    subtitle: 'Structured personal productivity and goal tracking platform',
    summary:
      'A personal productivity and self-improvement platform designed to help users structure ambitious goals and track their progress.',
    problem:
      'Most to-do apps track isolated errands instead of long-horizon self-improvement. Polymath OS brings structured challenges, timetables, and daily planning into one calm workspace.',
    highlights: [
      'Structured challenge system for multi-week consistency and accountability',
      'Smart Planner for organizing focus blocks and priorities',
      'Timetable and progress tracking views',
      'User authentication and personalized notification workflows',
      'Unified goal management built for students and self-directed builders',
    ],
    tech: ['React', 'TypeScript', 'Supabase', 'Authentication', 'Vercel'],
    categories: ['Productivity', 'Full Stack'],
    status: 'Live',
    tier: 'featured',
    year: '2026',
    image: '/assets/screenshots/polymath.jpg',
    imageAlt: 'Live screenshot of Polymath OS workspace login at project-polymath.vercel.app',
    links: [
      {
        label: 'Live Website',
        url: 'https://project-polymath.vercel.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'lincoln-dcr',
    title: 'Lincoln DCR / FieldForce',
    subtitle: 'Field-force daily reporting and GPS visit verification',
    summary:
      'A field-force management application built around accountability, daily work reporting, and location-based visit verification.',
    problem:
      'Distributed field teams need lightweight, reliable reporting workflows that give managers confidence in daily visit completion without slowing down representatives in the field.',
    highlights: [
      'Daily call and work reporting workflow tailored for field representatives',
      'GPS-based visit verification with persisted visit proof',
      'Route-date validation to prevent inconsistent reporting logs',
      'Dedicated manager and administrator oversight workflows',
    ],
    tech: ['Vite', 'Supabase', 'React', 'Geolocation API', 'Netlify'],
    categories: ['Full Stack', 'Productivity'],
    status: 'Live',
    tier: 'featured',
    year: '2026',
    image: '/assets/screenshots/lincoln.jpg',
    imageAlt: 'Live screenshot of Lincoln DCR Field Force Operations portal at testlincoln.netlify.app',
    links: [
      {
        label: 'Live Website',
        url: 'https://testlincoln.netlify.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'syntax',
    title: 'Syntax — Union Royale',
    subtitle: 'Interactive college fest casino night web experience',
    summary:
      'A play-money college fest casino night platform featuring live table availability, chip sign-up, interactive Blackjack, Roulette, and Crimson Dice tables, plus a live leaderboard.',
    problem:
      'Built to make a college fest event feel tactile and memorable on the web rather than a static registration form.',
    highlights: [
      'Interactive Blackjack, Roulette, and Crimson Dice table views',
      'Live table availability overview, clear game rules, and player pass chip sign-up',
      'Three.js 3D vault and avatar elements paired with tactile motion physics',
      'Live chip leaderboard and feedback ledger sections',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Three.js', 'Motion', 'Express', 'Tailwind CSS'],
    categories: ['Experiments', 'Full Stack'],
    status: 'In Development',
    tier: 'concept',
    year: '2026',
    image: '/src/assets/images/project_syntax_1798830009548.jpg',
    imageAlt:
      'Pine-emerald casino felt table with dark ceramic poker chips, playing cards, and walnut roulette wheel',
    artworkKey: 'syntax',
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/acharyaoasis66-create/syntax',
        kind: 'github',
      },
    ],
  },
  {
    id: 'skillghar',
    title: 'SkillGhar',
    subtitle: 'Accessible PCM learning product concept for Nepal',
    summary:
      'An educational technology product concept focused on making Physics, Chemistry, and Mathematics learning more accessible and engaging for students in Nepal.',
    problem:
      'Quality STEM learning resources are often unevenly distributed or overly dense. SkillGhar explores clearer, student-first learning paths designed around how Nepali students actually study.',
    highlights: [
      'Education-focused product thinking grounded in local student needs',
      'Emphasis on structured, approachable PCM comprehension',
      'Early product design and entrepreneurship exploration',
    ],
    tech: ['Product Design', 'EdTech Research', 'Curriculum Mapping'],
    categories: ['Education'],
    status: 'Concept',
    tier: 'concept',
    year: 'Concept',
    image: '/src/assets/images/project_skillghar_1798830010029.jpg',
    imageAlt:
      'Optical glass prism, molecular geometry model, and brass compass on a wooden study desk facing Himalayan peaks',
    artworkKey: 'skillghar',
    links: [],
  },
  {
    id: 'shikshya-neb',
    title: 'Shikshya NEB',
    subtitle: 'Structured learning platform concept for NEB curriculum',
    summary:
      'An educational platform concept focused on supporting Nepal’s NEB curriculum and improving access to structured learning resources.',
    problem:
      'Students preparing for NEB examinations frequently jump across scattered PDFs, notes, and video links. Shikshya NEB explores organizing those materials into one predictable curriculum flow.',
    highlights: [
      'Curriculum-aligned structure tailored for NEB students',
      'Focus on clarity, navigation, and structured revision support',
      'Early-stage concept exploration — not yet publicly launched',
    ],
    tech: ['Information Architecture', 'Product Concept', 'EdTech'],
    categories: ['Education'],
    status: 'Concept',
    tier: 'concept',
    year: 'Concept',
    image: '/src/assets/images/project_shikshya_neb_1798830010178.jpg',
    imageAlt:
      'Organized library desk with neatly stacked linen textbooks, study binders, tablet, and brushed steel lamp',
    artworkKey: 'shikshya',
    links: [],
  },
  {
    id: 'surgical-robotics',
    title: 'AI-Guided Surgical Robots & Medical Imaging',
    subtitle: 'Academic exploration in medical image analysis',
    summary:
      'An academic study and technical exploration examining how computer vision and machine learning methods assist surgical precision and medical image interpretation.',
    problem:
      'Understanding the engineering constraints, data quality challenges, and reliability expectations behind safety-critical AI systems in healthcare.',
    highlights: [
      'Literature and workflow exploration around medical image analysis',
      'Examined computer-assisted guidance concepts and engineering trade-offs',
      'Academic research project — not production software',
    ],
    tech: ['Python', 'AI / ML Concepts', 'Academic Research'],
    categories: ['AI / Machine Learning', 'Experiments'],
    status: 'Academic Exploration',
    tier: 'academic',
    year: 'Academic',
    image: '/src/assets/images/project_surgical_robotics_1798830010816.jpg',
    imageAlt:
      'Articulated brushed-steel surgical robotic arm in a modern operating suite with medical scan monitors',
    artworkKey: 'surgical',
    links: [],
  },
  {
    id: 'automatic-switchboard',
    title: 'Automatic Switchboard',
    subtitle: 'Hardware and automation coursework experiment',
    summary:
      'An academic hardware experiment exploring automated switching logic for everyday electrical load management and practical control.',
    problem:
      'Applying classroom electronics and control logic to a tangible, real-world automation problem.',
    highlights: [
      'Hands-on exploration of switching logic and control flow',
      'Hardware-software thinking outside purely web-based environments',
    ],
    tech: ['Hardware Logic', 'Automation', 'Academic Project'],
    categories: ['Experiments'],
    status: 'Academic Exploration',
    tier: 'academic',
    year: 'Academic',
    image: '/src/assets/images/project_auto_switchboard_1798830011508.jpg',
    imageAlt:
      'Custom matte-black automatic switchboard hardware prototype with relay modules and routed cables on a lab bench',
    artworkKey: 'switchboard',
    links: [],
  },
  {
    id: 'quant-a-maze',
    title: 'Quant-A-Maze 3.0',
    subtitle: 'Competition and quantitative problem-solving work',
    summary:
      'Quantitative reasoning and technical challenge participation exploring structured analytical thinking under competitive constraints.',
    problem:
      'Translating open-ended analytical problems into clear, testable approaches within strict event timeframes.',
    highlights: [
      'Competitive problem-solving and team collaboration',
      'Structured analytical modeling exploration',
    ],
    tech: ['Python', 'Quantitative Thinking', 'Competition'],
    categories: ['Experiments'],
    status: 'Academic Exploration',
    tier: 'academic',
    year: 'Academic',
    image: '/src/assets/images/project_quant_amaze_1798830011138.jpg',
    imageAlt:
      'Dark walnut study table with precision calculator, curve-sketched notebook, fountain pen, and obsidian chess knights',
    artworkKey: 'quant',
    links: [],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    description: 'Languages used across coursework, algorithms, and full-stack products.',
    items: [
      { name: 'TypeScript', stage: 'Core' },
      { name: 'JavaScript', stage: 'Core' },
      { name: 'Python', stage: 'Working' },
      { name: 'C++', stage: 'Working' },
    ],
  },
  {
    category: 'Frontend',
    description: 'Building responsive, accessible web interfaces and design systems.',
    items: [
      { name: 'React', stage: 'Core' },
      { name: 'Next.js', stage: 'Working' },
      { name: 'Tailwind CSS', stage: 'Core' },
      { name: 'HTML', stage: 'Core' },
      { name: 'CSS', stage: 'Core' },
    ],
  },
  {
    category: 'Backend & Database',
    description: 'Data modeling, authentication, and server-side integration.',
    items: [
      { name: 'Supabase', stage: 'Core' },
      { name: 'PostgreSQL', stage: 'Working' },
      { name: 'Firebase', stage: 'Working' },
      { name: 'REST APIs', stage: 'Working' },
    ],
  },
  {
    category: 'Tools',
    description: 'Everyday engineering workflow, version control, and deployment.',
    items: [
      { name: 'Git', stage: 'Core' },
      { name: 'GitHub', stage: 'Core' },
      { name: 'VS Code', stage: 'Core' },
      { name: 'Vercel', stage: 'Working' },
      { name: 'Netlify', stage: 'Working' },
    ],
  },
  {
    category: 'Emerging Interests',
    description: 'Areas I am actively studying and experimenting with in new builds.',
    items: [
      { name: 'Artificial Intelligence', stage: 'Exploring' },
      { name: 'AI Agents', stage: 'Exploring' },
      { name: 'Automation', stage: 'Exploring' },
      { name: 'Software Architecture', stage: 'Exploring' },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: 'campusly-build',
    period: '2026',
    title: 'Building Campusly & Independent Products',
    organization: 'Independent Builder',
    roleOrTeam: 'Full-Stack Engineering & Product',
    description:
      'Iterating on Campusly across Next.js and Vite/Express architectures while exploring productivity (Polymath OS) and field-operations tooling (Lincoln DCR / FieldForce).',
    type: 'Product',
  },
  {
    id: 'pals-hackathon',
    period: '2026',
    title: 'PALS Hackathon — Interview Shortlist',
    organization: 'PALS Hackathon',
    roleOrTeam: 'Project: What Did I Miss?',
    description:
      'Shortlisted for the interview stage with What Did I Miss?, a local-first conversation summarization tool combining in-browser rule analysis with optional consent-based Gemini AI.',
    type: 'Competition',
  },
  {
    id: 'decodex',
    period: 'BMSIT',
    title: 'Decodex — Cleared Online Round',
    organization: 'BMS Institute of Technology and Management',
    roleOrTeam: 'Team Triton X',
    description:
      'Cleared the online qualification round collaborating under timed technical problem-solving constraints as part of Team Triton X.',
    type: 'Competition',
  },
  {
    id: 'syntax-and-stakes',
    period: 'BMSIT',
    title: 'Syntax & Stakes — Cleared Round 1',
    organization: 'BMSIT Coding Club',
    roleOrTeam: 'Team Triton-X',
    description:
      'Advanced past Round 1 in the BMSIT Coding Club competition alongside Team Triton-X, sharpening algorithmic and debugging speed.',
    type: 'Competition',
  },
];
