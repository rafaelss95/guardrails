import { expect, test } from 'vitest';
import { reducedMotionProblems } from '#source/checks/motion-rules';

test('every motion respects reduced motion', () => {
  const style = [
    '.sand { animation: fall 2s; }',
    '.card { transition: translate 0.25s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.25s; }',
    '.toast {',
    '  @media (prefers-reduced-motion: no-preference) {',
    '    transition: translate 0.3s;',
    '  }',
    '  @media (prefers-reduced-motion: reduce) {',
    '    transition: opacity 0.3s;',
    '  }',
    '}',
    '.stone { animation: twinkle 1s; }',
    '@media (prefers-reduced-motion: reduce) {',
    '  .stone { animation: none; }',
    '}',
    '.button { transition: background-color 0.2s, color 0.2s; }',
    '.menu { transition-property: all; }',
    '.idle { animation: none; transition: none; }',
    '@media (hover: hover) { transition: scale 1s; }',
    '',
  ].join('\n');
  expect(reducedMotionProblems('motion.css', style)).toEqual([
    'motion.css:1 animates .sand outside prefers-reduced-motion, move it into no-preference or stop it in reduce',
    'motion.css:2 animates .card outside prefers-reduced-motion, move it into no-preference or stop it in reduce',
    'motion.css:16 animates .menu outside prefers-reduced-motion, move it into no-preference or stop it in reduce',
  ]);
});
