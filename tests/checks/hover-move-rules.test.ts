import { expect, test } from 'vitest';
import { hoverMoveProblems } from '#source/checks/hover-move-rules';

test('a part that moves on hover lets the pointer through', () => {
  const style = [
    '.row:hover .row-arrow { translate: 0.25rem 0; }',
    '.card:hover > .card-icon { rotate: -8deg; }',
    '.card-icon { pointer-events: none; }',
    '.card:hover { translate: 0 -0.375rem; }',
    '.tile:hover .tile-image {',
    '  @media (hover: hover) {',
    '    scale: 1.04;',
    '  }',
    '}',
    '.tile:hover .tile-badge { transform: none; }',
    '.tile-badge { pointer-events: auto; }',
    '',
  ].join('\n');
  expect(hoverMoveProblems('cards.css', style)).toEqual([
    'cards.css:1 moves .row-arrow on hover without pointer-events: none, so it can cover the link of its row or card',
    'cards.css:7 moves .tile-image on hover without pointer-events: none, so it can cover the link of its row or card',
  ]);
});
