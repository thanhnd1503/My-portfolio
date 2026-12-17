import type { Project } from '@/types/content';

/**
 * Sources: the owner's resume (Nov 2026), work reports 2024–2026, Git, and
 * the design notes of the owner's investment-ai repository.
 * Rules for editing:
 *  - Only describe work that was done; say so when it has not shipped yet.
 *  - `results` come from the owner's work reports (May 2026); add measured figures only.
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
        'The system went into live use in 2026, and I support it in production. Four slow screens now load in a third of the time or less.',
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
    results: [
      {
        id: 'income',
        title: 'Real-time income',
        how: 'Applied the date filter inside each payment source, before the sources are combined.',
        before: 35,
        after: 10,
      },
      {
        id: 'reconciliation',
        title: 'Payment reconciliation',
        how: 'Stored the totals per contract and rebuilt only the contracts that changed.',
        before: 24,
        after: 6,
      },
      {
        id: 'sales',
        title: 'New-car sales list',
        how: 'Gave the row count its own query, which joins only the tables its filters need.',
        before: 10,
        after: 1,
        approximate: true,
      },
      {
        id: 'customers',
        title: 'Customer list',
        how: 'Replaced a “latest record” lookup on every row with one grouped join.',
        before: 7,
        after: 1,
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
    slug: 'investment-research-agents',
    index: '02',
    title: 'Investment research agents',
    period: { start: 'Oct 2026', end: 'Oct 2026' },
    client: null,
    context: 'personal',
    summary:
      'Three AI agents that study a listed company and explain its numbers, with code that checks their figures and sources.',
    role: 'Solo project, built with Claude Code',
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Zod', 'Ollama', 'Anthropic SDK', 'Docker', 'Vitest'],
    highlights: ['AI agents', 'Guardrails', 'Evaluation'],
    diagram: 'agents',
    brief: {
      problem:
        'Ask a language model about a company and you get fluent text with numbers you cannot trust. I wanted an analysis where every figure can be traced to its source.',
      contribution:
        'I set the architecture, the rules and the order of work, and directed Claude Code, which wrote most of the code under my review. The main choices are recorded in seven design notes.',
      outcome:
        'The agents run from start to finish on real company data. It is a working prototype: one run takes about 16 minutes on my computer’s CPU, and the small local model still makes mistakes.',
    },
    sections: [
      {
        title: 'Agents',
        items: [
          'One reads the financial statements, one compares valuations, and one argues against the first two.',
          'Each agent declares its input, output format and prompt version. One shared runner does the rest.',
        ],
      },
      {
        title: 'Guardrails',
        items: [
          'Ratios and valuations are calculated in tested code. The model only explains them.',
          'An agent can cite only sources it was given, so it cannot invent one.',
          'Checks catch numbers that are not in the data, and sentences whose words contradict their own numbers.',
        ],
      },
      {
        title: 'Evaluation',
        items: [
          'Compared prompt versions by hand on the same three test cases. Wrong statements fell from about seven to one.',
        ],
      },
      {
        title: 'Models & data',
        items: [
          'Switches between a local model and a cloud model through configuration.',
          'Uses only figures that had been published by the chosen date, so old analyses stay fair.',
        ],
      },
    ],
    decisions: [
      {
        id: 'checked-output',
        title: 'Checking the model instead of trusting it',
        status: 'prototype',
        context: 'Better prompts helped, but a sentence could still say “fell” next to two numbers that rose.',
        steps: [
          'Give the model finished numbers and a list of source codes.',
          'Require the reply in a fixed schema.',
          'Reject unknown sources, new numbers and contradictions.',
          'Send the list of errors back and allow two more attempts.',
          'If it still fails, record the failure and skip the agents that depend on it.',
        ],
        tradeoff:
          'The checks and retries raised the average time from 204 to 319 seconds per agent run. A wrong sentence with no number in it can still slip through, so a person has to read the result.',
      },
      {
        id: 'own-orchestrator',
        title: 'Writing a small orchestrator instead of adding a framework',
        status: 'prototype',
        context: 'I had planned to use LangGraph, but the agents only needed to run in order, with no loops.',
        steps: [
          'Work out the order from what each agent says it depends on.',
          'Save every run and every agent’s result in PostgreSQL.',
          'Mark unfinished runs as failed when the server restarts.',
        ],
        tradeoff:
          'It is little code and easy to follow, but it supports one server only. More servers would need a job queue.',
      },
    ],
    results: [],
    architecture: null,
    url: null,
  },
  {
    slug: 'kmg-automotive-ecosystem',
    index: '03',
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
    results: [],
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
    index: '04',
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
    results: [],
    architecture: null,
    url: null,
  },
  {
    slug: 'analytics-backend',
    index: '05',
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
    results: [],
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
