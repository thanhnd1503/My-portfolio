import type { Incident } from '@/types/content';

/**
 * Production problems the owner investigated in 2026. Clients, dates and
 * anything about open security issues are left out on purpose.
 */
export const incidents: readonly Incident[] = [
  {
    id: 'payload',
    symptom: 'A price update ran, and 130 cars kept no price.',
    cause:
      'One log entry was about 85 KB. The column holding it stops at 64 KB, so the insert failed and rolled back the whole batch with it.',
    fix: 'Widened the column, then moved log writing out of the business transaction.',
    lesson: 'A log must never be able to undo the work it describes.',
  },
  {
    id: 'jobs',
    symptom: 'Eight scheduled jobs went quiet at the same minute.',
    cause:
      'A database column was renamed before the matching code was deployed. One job failed, and the other seven stopped with it.',
    fix: 'Gave each job its own error handling, so one failure stays in one job.',
    lesson: 'Schema and code ship in an order. Jobs that share a schedule should not share a fate.',
  },
  {
    id: 'cancelled',
    symptom: 'Cancelled contracts were still being given cars.',
    cause: 'The monthly allocation job did not exclude contracts that had been cancelled.',
    fix: 'Added the cancelled state to the selection rule.',
    lesson: 'A new state in the business has to be taught to every job that reads it.',
  },
  {
    id: 'shared-rule',
    symptom: 'Editing a contract marked a real car as deleted.',
    cause: 'Placeholder cars and real cars went through the same clean-up rule. Deleting is right for the first and wrong for the second.',
    fix: 'Split the rule: a real car now goes back to the pool for automatic allocation.',
    lesson: 'Two things that look alike in a table can still need different rules.',
  },
];
