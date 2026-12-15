import { parse } from 'postcss';
import { closestRule, startLineNumber } from '#source/checks/css-tree';

const combinatorPattern = /\s+|>|\+|~/u;
const hoverDescendantPattern = /:hover\s+(.+)$/u;
const moveProperties = new Set<string>(['rotate', 'scale', 'transform', 'translate']);
const STILL_VALUE = 'none';

export function hoverMoveProblems(filePath: string, style: string): ReadonlyArray<string> {
  const root = parse(style);
  const passThroughSelectors = new Set<string>();
  root.walkDecls('pointer-events', (declaration) => {
    if (declaration.value.trim() !== STILL_VALUE) {
      return;
    }
    for (const selector of closestRule(declaration)?.selectors ?? []) {
      passThroughSelectors.add(selector.trim());
    }
  });
  const problems: string[] = [];
  root.walkDecls((declaration) => {
    if (!moveProperties.has(declaration.prop) || declaration.value.trim() === STILL_VALUE) {
      return;
    }
    for (const selector of closestRule(declaration)?.selectors ?? []) {
      const [, inside = ''] = hoverDescendantPattern.exec(selector) ?? [];
      const target = inside.split(combinatorPattern).at(-1) ?? '';
      if (target.length === 0 || passThroughSelectors.has(target)) {
        continue;
      }
      problems.push(
        `${filePath}:${String(startLineNumber(declaration))} moves ${target} on hover without pointer-events: none, so it can cover the link of its row or card`,
      );
    }
  });
  return problems;
}
