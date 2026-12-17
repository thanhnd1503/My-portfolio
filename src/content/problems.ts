import type { Problem } from '@/types/content';

/**
 * Common backend problems and how the owner handles them. Written so a reader
 * needs no knowledge of the projects; each one links to where it was used.
 * Every technique listed must exist in real work. Mark unshipped work in `approach`.
 */
export const problems: readonly Problem[] = [
  {
    id: 'slow',
    problem: 'A screen gets slower as the data grows',
    approach:
      'I read the query plan first, then remove work: filter early, join only what is needed, and count rows in a separate query. When totals are expensive, I store them and rebuild only the records that changed.',
    techniques: ['EXPLAIN', 'Query rewriting', 'Snapshot tables', 'Change queue'],
    project: 'bmw-dongsung-dms',
  },
  {
    id: 'spread',
    problem: 'One small failure stops everything else',
    approach:
      'I draw a line around each unit of work. Scheduled jobs handle their own errors, and logs are written outside the business transaction, so a failed log cannot undo the real change.',
    techniques: ['Failure isolation', 'Transaction boundaries', 'Scheduled jobs'],
    project: 'bmw-dongsung-dms',
  },
  {
    id: 'concurrent',
    problem: 'Two people change the same record at once',
    approach:
      'I lock the row while it changes, let a unique key reject the second request, and make handlers safe to run twice. I am using all three in a payment transfer flow that is now in development.',
    techniques: ['Row locking', 'Unique constraints', 'Idempotent handlers'],
    project: 'bmw-dongsung-dms',
  },
  {
    id: 'sync',
    problem: 'Two systems have to agree on the same data',
    approach:
      'I handle each record type on its own terms, keep a log of every exchange, and build tools to look up what was sent. When the two sides disagree, the answer is in the log.',
    techniques: ['REST integration', 'Request logging', 'Scheduled sync', 'Admin tools'],
    project: 'bmw-dongsung-dms',
  },
  {
    id: 'wrong-figure',
    problem: 'A number is wrong and nobody knows why',
    approach:
      'I follow the record back through the application log, the audit log and the database’s own change history until I find the write that caused it. Then I fix the cause, correct the data in batches and check the result.',
    techniques: ['Root cause analysis', 'Audit logs', 'MySQL binlog', 'Batched updates'],
    project: 'bmw-national-motors-crm',
  },
  {
    id: 'access',
    problem: 'People should see only what is theirs',
    approach:
      'I check rights on the server for every menu and action, limit rows by department or account, and mask personal details wherever the full value is not needed.',
    techniques: ['Role-based access', 'Row-level scoping', 'Data masking'],
    project: 'kmg-automotive-ecosystem',
  },
  {
    id: 'ai-wrong',
    problem: 'An AI model gives a confident wrong answer',
    approach:
      'I let code calculate and the model only explain. Every reply must fit a schema and cite a source it was given. Numbers that are not in the data are rejected and sent back to be corrected.',
    techniques: ['Structured output', 'Source checking', 'Guardrails', 'Prompt evaluation'],
    project: 'investment-research-agents',
  },
  {
    id: 'long-task',
    problem: 'A long task can fail halfway',
    approach:
      'I run it in the background, save the state of every step, and keep the steps that succeeded. Work that depends on a failed step is skipped, so nothing is built on a missing result.',
    techniques: ['Background runs', 'Saved state', 'Dependency order', 'Partial results'],
    project: 'investment-research-agents',
  },
];
