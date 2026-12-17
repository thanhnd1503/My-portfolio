import type { ExperienceEntry, EducationEntry } from '@/types/content';

/**
 * Sources: the owner's resume (Nov 2026), work reports 2024–2026, and Git.
 * Commit counts exclude merge commits (clones of 17 Dec 2026). They show
 * involvement, not difficulty or quality.
 */
export const experience: readonly ExperienceEntry[] = [
  {
    id: 'hanbiro-vn',
    role: 'Full-Stack / Backend Engineer',
    organization: 'Hanbiro VN',
    period: { start: 'Dec 2023', end: 'present' },
    focus: 'CRM, accounting and retail platforms for car dealers in Korea: Kolon Mobility Group, BMW Dongsung and National Motors.',
    years: [
      {
        year: '2024',
        title: 'Keeping live systems running',
        body: 'Maintained and extended PHP and AngularJS systems for dealer accounting and CRM: tax invoices, corporate cards, expenses and approvals. Built automatic purchase pricing for Kolon.',
        fact: '129 commits to the accounting system that year, the most of nine contributors',
      },
      {
        year: '2025',
        title: 'Moving to new products',
        body: 'Worked across the new CRM, the used-car website and the rental system, then set up the backend of an analytics tool and started on the Dongsung renewal.',
        fact: '949 commits on main across four repositories',
      },
      {
        year: '2026',
        title: 'Owning modules end to end',
        body: 'Built sign-in, customers, permissions, approvals and accounting for the Dongsung renewal, connected it to the manufacturer’s system, and supported it in production.',
        fact: '977 commits on main, backend and frontend together',
      },
    ],
    responsibilities: [
      'Investigate production issues through application logs, database audit logs and the MySQL binlog, and report the cause in Vietnamese and English.',
      'Change live data safely: check with EXPLAIN first, run in batches, verify afterwards.',
      'Deploy to Rocky Linux with PM2 behind Apache, with staging and production kept apart.',
      'Work directly with Korean product teams to turn dealer workflows into APIs and screens.',
    ],
    technologies: ['Node.js', 'TypeScript', 'NestJS', 'Express.js', 'React', 'Next.js', 'MariaDB / MySQL', 'TypeORM', 'PHP CodeIgniter', 'Rocky Linux', 'PM2'],
  },
];

export const education: readonly EducationEntry[] = [
  {
    id: 'codegym-saigon',
    institution: 'CodeGym Saigon',
    programme: 'Java Bootcamp',
    period: '2022 – 2023',
    status: 'Programming fundamentals, web development, databases and object-oriented programming',
    credentialAwarded: false,
  },
  {
    id: 'fpt-university',
    institution: 'FPT University',
    programme: 'Software Engineering',
    period: '2020 – 2022',
    status: 'Undergraduate studies in information technology — completed core coursework',
    credentialAwarded: false,
  },
];
