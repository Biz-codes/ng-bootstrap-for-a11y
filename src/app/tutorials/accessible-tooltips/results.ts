import { ResultRow } from '../../shared/components/results-table/results-table';

const placeholderRow = (lastCell: string, result: ResultRow['result']): ResultRow => ({
  cells: ['[Test]', '[Tool]', '[Observed result]', lastCell],
  result,
});

export const BEFORE_HEADERS = ['Test', 'Tool', 'What happened', 'WCAG'];

export const BEFORE_RESULTS: readonly ResultRow[] = Array.from({ length: 4 }, () =>
  placeholderRow('[WCAG criterion]', 'fail'),
);

export const AFTER_HEADERS = ['Test', 'Tool', 'What happened', 'Meets'];

export const AFTER_RESULTS: readonly ResultRow[] = Array.from({ length: 4 }, () =>
  placeholderRow('[Criteria and WCAG met]', 'pass'),
);
