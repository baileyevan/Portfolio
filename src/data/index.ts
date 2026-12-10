import { Project, SkillGroup, TimelineItem, ContactInfo } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    num: '01 / Featured · LLM Agent + Evals',
    name: 'Email Triage Agent',
    description:
      'An LLM agent that sorts my Gmail into five categories using the Claude API, driven by a written spec and judged by a measured evaluation rather than vibes: 340 real emails I labeled myself, split into dev and held-out sets, plus 30 adversarial synthetic emails covering phishing and prompt injection. Across about 134 fresh held-out emails, nothing worth keeping was sent to trash. Email content is treated as untrusted input — wrapped, neutralized and rendered as plain text in a FastAPI + React dashboard.',
    tags: [
      'Python',
      'Claude API',
      'LLM Evaluation',
      'Pydantic',
      'Prompt-Injection Defense',
      'FastAPI',
      'React',
      'TF-IDF Retrieval',
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/baileyevan/email-triage-agent' }],
  },
  {
    id: 2,
    num: '02 / AI Dev Tooling · Multi-Agent',
    name: 'Code Factory',
    description:
      "A Claude Code plugin that turns a feature request into a reviewed pull request. A planner agent writes a testable spec, a developer agent builds it, and four independent reviewer agents — QA, security, UX and UI — must all pass the work before it ships. Fix loops are capped and escalate to a human, and a zero-dependency local dashboard shows each run's stage live and flags runs that stall. This version of the site was built with it.",
    tags: ['Claude Code', 'Multi-Agent Systems', 'Prompt Engineering', 'Node.js', 'Automated Code Review'],
    links: [{ label: 'GitHub', url: 'https://github.com/baileyevan/code-factory' }],
  },
  {
    id: 3,
    num: '03 / Production · Team Project',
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
    id: 4,
    num: '04 / Systems',
    name: 'Space Invaders — GBA Game Engine',
    description:
      'Fully functional Space Invaders built for the GameBoy Advance emulator using C++, Python, and the Butano Engine. Required strict memory management, real-time collision detection, and game-state optimization under tight hardware constraints.',
    tags: ['C++', 'Python', 'Butano Engine', 'Memory Management', 'Algorithms'],
    links: [{ label: 'GitHub', url: 'https://github.com/baileyevan/Space-Invaders' }],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    icon: '🤖',
    name: 'AI & LLM Engineering',
    skills: [
      { label: 'Claude / Anthropic API', accent: true },
      { label: 'LLM Evaluation', accent: true },
      { label: 'Prompt & Spec Design', accent: true },
      { label: 'Multi-Agent Workflows', accent: true },
      { label: 'Structured Output (Pydantic)' },
      { label: 'Prompt-Injection Defense' },
      { label: 'Retrieval (TF-IDF)' },
      { label: 'pandas / scikit-learn' },
    ],
  },
  {
    icon: '💻',
    name: 'Languages',
    skills: [
      { label: 'Java', accent: true },
      { label: 'TypeScript', accent: true },
      { label: 'JavaScript', accent: true },
      { label: 'Python', accent: true },
      { label: 'PHP' },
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
      { label: 'FastAPI', accent: true },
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
    location: 'Atlanta, GA · GPA: 3.35',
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
