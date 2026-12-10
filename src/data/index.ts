import { Project, SkillGroup, TimelineItem, ContactInfo } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    num: '01 / Featured · Live in Production',
    name: 'Event Pulse',
    description:
      'Full-stack event discovery and booking platform built with a 6-person agile team. Served as back-end developer — engineered Firestore security rules, data schema, multi-role auth, transaction processing, and geospatial routing via Google Maps API. Delivered across 4 sprints to a live production URL.',
    tags: ['React', 'Firebase', 'Firestore', 'NoSQL', 'Google Maps API', 'Agile'],
    links: [
      { label: 'GitHub', url: 'https://github.com/CharanPeeriga/Group2_SWE.github.io' },
      { label: 'Live Demo', url: 'https://event-pulse-8d1a8.web.app' },
    ],
  },
  {
    id: 2,
    num: '02 / Systems',
    name: 'Python Processor — Numerical Computing Engine',
    description:
      'Python-based processor simulation implementing signed 32-bit integer parsing with overflow detection and saturation protection. Built modular conversion functions across binary, hex, and decimal representations — low-level, spec-driven work that mirrors how real processors handle numeric edge cases.',
    tags: ['Python', 'Numerical Computing', 'Data Representation', 'Computer Architecture'],
    links: [{ label: 'GitHub', url: 'https://github.com/baileyevan/ComputerArchitecureTask1' }],
  },
  {
    id: 3,
    num: '03 / Web Application',
    name: 'Web Pro Jeopardy',
    description:
      'Web-based Jeopardy trivia game built with PHP, HTML, CSS, and JSON-backed data storage. Supports dynamic multiplayer turns, session-driven game state, category selection, score tracking, and question progression across rounds — a strong example of structured full-stack web development using core technologies.',
    tags: ['PHP', 'HTML', 'CSS', 'JSON', 'Session Management', 'Game Logic'],
    links: [{ label: 'GitHub', url: 'https://github.com/baileyevan/BaileyReese_WebProJeopardyProject' }],
  },
  {
    id: 4,
    num: '04 / Backend & SQL',
    name: 'Database Admin Access Tool',
    description:
      'Java-based administrative tool interfacing with a relational SQL database via DBeaver. Built query modules to extract, filter, and aggregate records, and streamlined access patterns that measurably reduced manual admin operations.',
    tags: ['Java', 'SQL', 'DBeaver', 'Relational Modeling'],
    links: [{ label: 'GitHub', url: 'https://github.com/baileyevan/Database-Admin-Tool' }],
  },
  {
    id: 5,
    num: '05 / Systems',
    name: 'Space Invaders — GBA Game Engine',
    description:
      'Fully functional Space Invaders built for the GameBoy Advance emulator using C++, Python, and the Butano Engine. Required strict memory management, real-time collision detection, and game-state optimization under tight hardware constraints.',
    tags: ['C++', 'Python', 'Butano Engine', 'Memory Management', 'Algorithms'],
    links: [{ label: 'GitHub', url: 'https://github.com/baileyevan/Space-Invaders' }],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    icon: '💻',
    name: 'Languages',
    skills: [
      { label: 'Java', accent: true },
      { label: 'TypeScript', accent: true },
      { label: 'JavaScript', accent: true },
      { label: 'Python', accent: true },
      { label: 'PHP', accent: true },
      { label: 'C++' },
      { label: 'SQL' },
    ],
  },
  {
    icon: '🌐',
    name: 'Web Development',
    skills: [
      { label: 'React', accent: true },
      { label: 'Vite', accent: true },
      { label: 'REST APIs', accent: true },
      { label: 'HTML/CSS' },
      { label: 'Node.js' },
      { label: 'Formspree' },
    ],
  },
  {
    icon: '🗄️',
    name: 'Databases & Backend',
    skills: [
      { label: 'SQL', accent: true },
      { label: 'Firebase / Firestore', accent: true },
      { label: 'DBeaver' },
      { label: 'NoSQL' },
      { label: 'relational modeling' },
      { label: 'auth & security rules' },
    ],
  },
  {
    icon: '📐',
    name: 'CS Foundations',
    skills: [
      { label: 'Algorithms' },
      { label: 'Data Structures' },
      { label: 'Computer Architecture' },
      { label: 'Discrete Math' },
      { label: 'OOP & software design' },
    ],
  },
  {
    icon: '🤝',
    name: 'Workflow',
    skills: [
      { label: 'Agile / Scrum' },
      { label: 'Git / GitHub' },
      { label: 'sprint planning' },
      { label: 'team development' },
      { label: 'Google Maps API' },
    ],
  },
];

export const timeline: TimelineItem[] = [
  {
    date: '2022 — Spring 2026',
    role: 'B.S. Computer Science',
    company: 'Georgia State University',
    location: 'Atlanta, GA · GPA: 3.32',
    bullets: [
      'Data Structures & Algorithms, Database Systems, Computer Architecture, Software Engineering',
      'Discrete Mathematics, Object-Oriented Programming, Web Programming',
      'Capstone: Event Pulse — production-deployed full-stack app built on agile team across 4 sprints',
    ],
  },
  {
    date: '2018 — 2021',
    role: 'Computer Programming Certificate — Java Developer',
    company: 'Gwinnett Technical College',
    location: 'Lawrenceville, GA · GPA: 3.5',
    bullets: [
      'Focused on Java development fundamentals, applied programming, and software design principles',
    ],
  },
  {
    date: '2019 — 2020',
    role: 'Striker / Operations Analyst',
    company: 'Brand Vaughan Lumber Co.',
    location: 'Madison, GA',
    bullets: [
      'Identified operational bottlenecks and proposed data-informed process improvements — new yard/warehouse layouts and forklift maintenance protocols — resulting in a 17% increase in production throughput',
      'Applied quantitative analysis and logical reasoning to evaluate efficiency tradeoffs across workflows',
    ],
  },
  {
    date: '2018 — 2019',
    role: 'Electrical Apprentice',
    company: 'Cleveland Electric',
    location: 'Atlanta, GA',
    bullets: [
      'Interpreted technical schematics and blueprints to execute precise commercial electrical installations',
      'Reinforced structured problem-solving and attention to detail in high-stakes environments',
    ],
  },
];

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL;
const contactPhone = import.meta.env.VITE_CONTACT_PHONE;

export const contactInfo: ContactInfo[] = [
  { icon: '✉', label: 'Email', value: contactEmail, href: `mailto:${contactEmail}` },
  { icon: '📞', label: 'Phone', value: contactPhone, href: `tel:${contactPhone.replace(/\D/g, '')}` },
  { icon: 'in', label: 'LinkedIn', value: 'bailey-reese-620925180', href: 'https://www.linkedin.com/in/bailey-reese-620925180/' },
  { icon: 'GH', label: 'GitHub', value: 'github.com/baileyevan', href: 'https://github.com/baileyevan' },
  { icon: '📍', label: 'Location', value: 'Covington, GA' },
];
