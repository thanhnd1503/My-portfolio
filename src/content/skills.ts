import type { SkillCategory } from '@/types/content';

/**
 * Categories follow the owner's resume (Nov 2026).
 * `professional` is set where the resume's experience section shows the
 * technology in use, where the repositories show it, or where the owner
 * confirmed it (Git, Claude Code).
 * `personal` is the investment research project (Oct 2026); `learning` follows
 * the owner's learning plan (Dec 2026). Items left as `null` are listed under “Also”; AngularJS, PostgreSQL and
 * Prometheus & Grafana are intentionally left there (owner's choice).
 */
export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'ai',
    title: 'AI Engineering',
    summary: 'Putting language models behind code that checks them.',
    skills: [
      { name: 'Claude Code', context: 'professional' },
      { name: 'Multi-agent workflows', context: 'personal' },
      { name: 'LLM integration (Ollama, Anthropic SDK)', context: 'personal' },
      { name: 'Structured output', context: 'personal' },
      { name: 'Output validation & guardrails', context: 'personal' },
      { name: 'Prompt versioning & evaluation', context: 'personal' },
      { name: 'Python', context: 'learning' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages & Runtimes',
    summary: 'The languages most of the day is spent in.',
    skills: [
      { name: 'Node.js', context: 'professional' },
      { name: 'TypeScript', context: 'professional' },
      { name: 'PHP', context: 'professional' },
      { name: 'SQL', context: 'professional' },
      { name: 'JavaScript (ES6+)', context: null },
      { name: 'HTML5 / SCSS', context: null },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    summary: 'Service frameworks on the backend, React-based interfaces on the front.',
    skills: [
      { name: 'NestJS', context: 'professional' },
      { name: 'Express.js', context: 'professional' },
      { name: 'React', context: 'professional' },
      { name: 'Next.js (App Router)', context: 'professional' },
      { name: 'CodeIgniter', context: 'professional' },
      { name: 'AngularJS', context: null },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Caching',
    summary: 'Relational data, query tuning, caching and search.',
    skills: [
      { name: 'MySQL', context: 'professional' },
      { name: 'MariaDB', context: 'professional' },
      { name: 'TypeORM', context: 'professional' },
      { name: 'Redis', context: null },
      { name: 'Elasticsearch', context: null },
      { name: 'Drizzle ORM', context: 'personal' },
      { name: 'PostgreSQL', context: null },
    ],
  },
  {
    id: 'architecture',
    title: 'Architecture & Security',
    summary: 'How services are shaped, and who is allowed to do what.',
    skills: [
      { name: 'RESTful APIs', context: 'professional' },
      { name: 'RBAC & SSO Authentication', context: 'professional' },
      { name: 'Transactions & Row Locking', context: 'professional' },
      { name: 'System Integration', context: 'professional' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Observability',
    summary: 'Running services in production and seeing what they do.',
    skills: [
      { name: 'Linux', context: 'professional' },
      { name: 'PM2', context: 'professional' },
      { name: 'Apache (Reverse Proxy)', context: 'professional' },
      { name: 'Git', context: 'professional' },
      { name: 'Docker', context: 'personal' },
      { name: 'Nginx', context: null },
      { name: 'Prometheus & Grafana', context: null },
    ],
  },
  {
    id: 'operations',
    title: 'Operations',
    summary: 'Investigating incidents and changing live data safely.',
    skills: [
      { name: 'Root Cause Analysis', context: 'professional' },
      { name: 'DB Audit Logs', context: 'professional' },
      { name: 'EXPLAIN Query Tuning', context: 'professional' },
      { name: 'Production Troubleshooting', context: 'professional' },
    ],
  },
];
