import type { Project } from '@/types/content';

/**
 * Sources: the owner's resume (Nov 2026), work reports 2024–2026 and Git.
 * Rules for editing:
 *  - Only describe work that was done; say so when it has not shipped yet.
 *  - No client screenshots, customer data, internal URLs, interface codes or
 *    open security issues. Illustrations are original schematics.
 */
export const projects: readonly Project[] = [
  {
    slug: 'bmw-dongsung-dms',
    index: '01',
    title: 'Dealer management renewal',
    period: { start: 'Aug 2025', end: 'present' },
    client: 'BMW Dongsung',
    context: 'professional',
    summary:
      'Replacing a PHP and AngularJS dealer system with NestJS and React, while staying connected to the manufacturer and to company approvals.',
    role: 'Full-Stack / Backend Engineer',
    stack: ['NestJS', 'TypeScript', 'TypeORM', 'MariaDB / MySQL', 'React', 'Ant Design', 'Rocky Linux', 'PM2'],
    highlights: ['Accounting', 'Approvals', 'Integration'],
    diagram: 'renewal',
    brief: {
      problem:
        'A dealer group sold cars, tracked stock and closed its books on an ageing system. Its replacement had to exchange data with the manufacturer’s dealer system and the company’s approval tool from the start.',
      contribution:
        'I built several core modules on both the backend and the frontend: sign-in, customers, permissions, approvals and accounting. I also built the interfaces that receive customer and stock data.',
      outcome:
        'The system went into live use in 2026. In May I cut the customer list from 7 seconds to 1, and the new-car sales list from 10 seconds to about 1.',
    },
    sections: [
      {
        title: 'Accounts & access',
        items: [
          'One active session per account, with refresh tokens that rotate.',
          'Single sign-on from the company groupware and the old CRM, plus one-time codes.',
          'Create, read, update and delete rights per menu, and data visibility by department.',
        ],
      },
      {
        title: 'Accounting',
        items: [
          'Reconciliation, real-time income, bank payouts and card cancellation, first for new cars and then for used cars.',
        ],
      },
      {
        title: 'Approvals',
        items: [
          'Sends documents to the approval tool and applies the result: approved, rejected or cancelled.',
          'Locks a contract while its approval is pending and blocks duplicate requests.',
        ],
      },
      {
        title: 'Manufacturer integration',
        items: [
          'Receives customer and new-car stock updates, with separate handling for each customer type.',
          'Admin endpoints to look up what was sent and read the request logs, instead of searching the server by hand.',
        ],
      },
    ],
    decisions: [
      {
        id: 'snapshot',
        title: 'Having the totals ready before anyone asks',
        status: 'shipped',
        context:
          'The payment list added up deposits, card payments, withdrawals and adjustments for every contract, each time someone opened it.',
        steps: [
          'Store the totals for each contract in a snapshot table.',
          'When a payment or contract changes, put only that contract in a queue.',
          'A short job runs every few seconds and rebuilds the contracts in the queue.',
          'The list reads finished totals instead of calculating them.',
        ],
        tradeoff:
          'A total can be a few seconds old, and every new kind of payment has to remember to queue its contract. For a screen opened all day, that was a fair price.',
      },
      {
        id: 'card-transfer',
        title: 'Moving a card payment from one contract to another',
        status: 'in development',
        context:
          'The move has to be approved first. While it waits, the card could be cancelled, or another contract could try to claim it.',
        steps: [
          'Lock the receiving contract’s row, so saving, requesting and completing cannot overlap.',
          'Give each saved draft a key. If someone edited it since, the request is refused.',
          'Let the database reject a second pending request for the same card.',
          'Check every card again when approval arrives, and skip any that no longer qualify.',
          'Apply a repeated approval message only once.',
          'Notify the manufacturer’s system after the database commit, not during it.',
        ],
        tradeoff:
          'If the outside system is down, the contract is right but the document is late. It is logged and can be sent again.',
      },
    ],
    architecture: {
      intro: 'The parts I work with, grouped by layer.',
      layers: [
        { id: 'interface', title: 'Interface', items: ['React', 'Ant Design'] },
        { id: 'application', title: 'Application', items: ['NestJS', 'REST APIs', 'Scheduled jobs'] },
        { id: 'access', title: 'Access', items: ['JWT', 'Single sign-on', 'One-time codes', 'Role-based rights'] },
        { id: 'data', title: 'Data', items: ['TypeORM', 'MariaDB / MySQL', 'Snapshot tables'] },
        { id: 'runtime', title: 'Runtime', items: ['Rocky Linux', 'PM2', 'Apache', 'Separate staging'] },
      ],
      migration: {
        from: ['PHP', 'AngularJS'],
        to: ['NestJS', 'TypeScript', 'React'],
        description: 'One legacy application, rebuilt as a separate backend and frontend.',
      },
      disclaimer: 'Simplified overview, not a complete system diagram.',
    },
    url: null,
  },
  {
    slug: 'kmg-automotive-ecosystem',
    index: '02',
    title: 'Used-car retail platform',
    period: { start: 'May 2024', end: 'Dec 2025' },
    client: 'Kolon Mobility Group',
    context: 'professional',
    summary:
      'A certified used-car website, the CRM behind it and a rental system, all working from the same customers and cars.',
    role: 'Full-Stack / Backend Engineer',
    stack: ['NestJS', 'Express.js', 'TypeScript', 'MariaDB', 'Next.js', 'React', 'Ant Design'],
    highlights: ['Website', 'CRM', 'Rental'],
    diagram: 'commerce',
    brief: {
      problem:
        'Buying, selling, trading in and renting a car ran through separate products that had to agree on the same customer and the same car.',
      contribution:
        'I worked across all three products, mostly on the website and the CRM: purchase and sell flows, sign-up, vehicle, stock and sales screens, settings, and the pricing service.',
      outcome:
        'In 2025 I was the second most active contributor to the website frontend and the third on the CRM frontend, counted by commits on main.',
    },
    sections: [
      {
        title: 'Website',
        items: [
          'Buy-my-car and sell-my-car flows, including contract, deposit and payment steps.',
          'Sign-up and sign-in for private customers, auction companies and exporters.',
          'Protection against several payments being created when a button is pressed repeatedly.',
        ],
      },
      {
        title: 'CRM',
        items: [
          'Purchase, stock, sales and partner screens, with vehicle history, inspection, repairs and market price.',
          'Search across the whole system, and settings for tax, interest rates and contracts.',
        ],
      },
      {
        title: 'Rental',
        items: [
          'Contract list and customer pages with credit-check status and quote expiry.',
          'Customer details and marketing consent kept in step across all three products.',
        ],
      },
      {
        title: 'Privacy',
        items: ['Masked customer details in the CRM and rental system, and limited each account to its own orders.'],
      },
    ],
    decisions: [
      {
        id: 'pricing-twice',
        title: 'The same feature, built twice',
        status: 'shipped',
        context:
          'Automatic purchase pricing looks up a car in a set of rate tables and works out what to pay for it. I built it in PHP in 2024 and again in NestJS in 2025.',
        steps: [
          '2024: about ten near-identical functions, one per rate table. It worked, and any change meant ten edits.',
          '2025: validated input, a repository layer, and a transaction around saves that touch several tables.',
          'Today I would go further: one generic module for all the rate tables, since only the columns differ.',
        ],
        tradeoff:
          'The first version worked but was expensive to change. Rebuilding it showed me which parts really were different and which were only copied.',
      },
    ],
    architecture: {
      intro: 'Three products on a shared stack.',
      layers: [
        { id: 'products', title: 'Products', items: ['Website', 'CRM', 'Rental', 'Trade-in'] },
        { id: 'interface', title: 'Interface', items: ['Next.js', 'React', 'Ant Design'] },
        { id: 'application', title: 'Application', items: ['NestJS', 'Express.js'] },
        { id: 'data', title: 'Data', items: ['MariaDB', 'TypeORM'] },
      ],
      migration: null,
      disclaimer: 'Simplified overview, not a complete system diagram.',
    },
    url: null,
  },
  {
    slug: 'bmw-national-motors-crm',
    index: '03',
    title: 'Dealer accounting & CRM',
    period: { start: 'Jan 2024', end: 'present' },
    client: 'BMW Dongsung · National Motors',
    context: 'professional',
    summary:
      'Long-running PHP systems that dealers depend on every day: tax invoices, company cards, expenses, contracts and approvals.',
    role: 'Full-Stack / Backend Engineer',
    stack: ['PHP', 'CodeIgniter', 'AngularJS', 'MySQL'],
    highlights: ['Accounting', 'Approvals', 'Support'],
    diagram: 'accounting',
    brief: {
      problem:
        'The accounting system and CRM were already in daily use, with years of rules in the code and little room for mistakes in the data.',
      contribution:
        'I added features, fixed approval and export problems, and handled support: restoring data, resending documents and explaining why a figure was wrong.',
      outcome:
        'In 2024 I made the most commits of the nine people on the accounting system. I still support these systems while their replacement is being built.',
    },
    sections: [
      {
        title: 'Accounting',
        items: [
          'Tax invoices, company cards, personal expenses, cash and transfer slips: new columns, filters, attachments and exports.',
          'A menu for managing outgoing payments.',
        ],
      },
      {
        title: 'Approvals',
        items: [
          'Fixed documents that were approved but still shown as in progress.',
          'Stopped purchase approvals without an assigned person, because they never reached the payment list.',
        ],
      },
      {
        title: 'Live data',
        items: [
          'Traced wrong figures through application logs, audit logs and the MySQL binlog.',
          'Corrected data in batches and checked the result before closing the issue.',
        ],
      },
    ],
    decisions: [],
    architecture: null,
    url: null,
  },
  {
    slug: 'analytics-backend',
    index: '04',
    title: 'Analytics backend',
    period: { start: 'Oct 2025', end: 'Nov 2025' },
    client: null,
    context: 'professional',
    summary: 'The backend of a tool that turns a database or an uploaded file into filtered datasets and charts.',
    role: 'Backend Engineer',
    stack: ['NestJS', 'TypeScript', 'TypeORM', 'PostgreSQL'],
    highlights: ['Datasets', 'Charts', 'Permissions'],
    diagram: 'analytics',
    brief: {
      problem: 'People build charts from their own data here, so the tool needs a safe way to connect sources, filter them and control who sees what.',
      contribution:
        'I set up the project and wrote its first modules: accounts, groups, menu permissions, data sources, datasets and the query behind each chart.',
      outcome: 'The base was in place in about three weeks. I then moved to the dealer management renewal, and the team carried on.',
    },
    sections: [
      {
        title: 'Datasets',
        items: [
          'Read from a connected database or an uploaded file.',
          'Filters for numbers, text and empty values, combined across several columns.',
        ],
      },
      { title: 'Charts', items: ['Data for pie, doughnut, bar, line and heatmap charts, with grouping and sorting.'] },
      { title: 'Access', items: ['Users, groups and rights per menu.'] },
    ],
    decisions: [],
    architecture: null,
    url: null,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Previous / next project, wrapping around. `null` when there is only one project. */
export function getAdjacentProjects(slug: string): { previous: Project; next: Project } | null {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length < 2) return null;
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return previous && next ? { previous, next } : null;
}
