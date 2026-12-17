import type { Result } from '@/types/content';

/**
 * Recorded in the owner's work reports, May 2026 (DMS renewal). Only work that
 * reached the main branch is listed. Do not add figures that were not measured.
 */
export const results: readonly Result[] = [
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
];
