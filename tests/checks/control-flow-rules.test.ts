import { expect, test } from 'vitest';
import { controlFlowProblems } from '#source/checks/control-flow-rules';
import { parsedSource } from '#source/checks/syntax-tree';

test('equality on one value is a switch and exclusive tests use else if', () => {
  const source = parsedSource(
    'flow.ts',
    [
      'function pick(kind: string, other: string) {',
      '  if (!kind) {',
      '    return 0;',
      '  }',
      "  if (kind === 'star') {",
      "    other = 'a';",
      "  } else if (kind === 'tree') {",
      "    other = 'b';",
      '  } else {',
      "    other = 'c';",
      '  }',
      "  if (kind === 'bell') {",
      "    other = 'd';",
      '  }',
      "  if ('gift' === kind) {",
      "    other = 'e';",
      '  }',
      '  if (!(kind && other)) {',
      "    other = 'f';",
      '  }',
      '  if (kind === other) {',
      "    other = 'g';",
      "  } else if (kind === 'star') {",
      "    other = 'h';",
      '  }',
      '  return other;',
      '}',
      '',
    ].join('\n'),
  );
  expect(controlFlowProblems('flow.ts', source)).toEqual([
    'flow.ts compares kind with separate if statements, chain them with else if',
    'flow.ts compares kind with if instead of switch',
    'flow.ts negates a logical group instead of negating each condition',
  ]);
});

test('tests of the same value that return still chain with else if', () => {
  const source = parsedSource(
    'calendar.ts',
    [
      'function phase(day: number) {',
      '  if (day === 0 || day > LAST_DAY) {',
      "    return 'regular';",
      '  }',
      '  if (day === LAST_DAY) {',
      "    return 'last-day';",
      '  }',
      '  if (day >= LAST_DAYS_START) {',
      "    return 'last-days';",
      '  }',
      "  return 'offer';",
      '}',
      '',
    ].join('\n'),
  );
  expect(controlFlowProblems('calendar.ts', source)).toEqual([
    'calendar.ts compares day with separate if statements, chain them with else if',
  ]);
});

test('a guard on another value and a chain with else if are allowed', () => {
  const source = parsedSource(
    'guards.ts',
    [
      'function phase(day: number | null, kind: string) {',
      '  if (day == null) {',
      '    return null;',
      '  }',
      '  if (kind.length === 0) {',
      "    return 'none';",
      '  }',
      '  if (day > LAST_DAY) {',
      "    return 'regular';",
      '  } else if (day === LAST_DAY) {',
      "    return 'last-day';",
      '  }',
      "  return 'offer';",
      '}',
      '',
    ].join('\n'),
  );
  expect(controlFlowProblems('guards.ts', source)).toEqual([]);
});

test('tests of the same value that can both pass stay separate', () => {
  const source = parsedSource(
    'neighbors.ts',
    [
      'function neighbors(column: number, width: number): number[] {',
      '  const found: number[] = [];',
      '  if (column > 0) {',
      '    found.push(column - 1);',
      '  }',
      '  if (column < width - 1) {',
      '    found.push(column + 1);',
      '  }',
      '  return found;',
      '}',
      '',
    ].join('\n'),
  );
  expect(controlFlowProblems('neighbors.ts', source)).toEqual([]);
});
