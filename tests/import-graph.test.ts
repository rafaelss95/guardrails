import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { expect, test } from 'vitest';
import { hashImports, importedFiles, packageImportAliases } from '#source/import-graph';

test('hash imports are found in static, side effect, and dynamic imports', () => {
  const text = [
    "import { copy } from '#source/copy';",
    "import '#scripts/press';",
    "const data = await import('#assets/game-data');",
    "import { join } from 'node:path';",
  ].join('\n');
  expect(hashImports(text)).toEqual(['#source/copy', '#scripts/press', '#assets/game-data']);
});

test('the longest alias wins', () => {
  const aliases = packageImportAliases(
    JSON.stringify({ imports: { '#source/*': './source/*', '#source/checks/*': './checks/*' } }),
  );
  expect(aliases.map(({ prefix }) => prefix)).toEqual(['#source/checks/', '#source/']);
});

test('the files a page imports are followed through layouts and components', () => {
  const root = mkdtempSync(join(tmpdir(), 'import-graph-'));
  const files = {
    'package.json': JSON.stringify({
      imports: {
        '#layouts/*': './src/layouts/*',
        '#sections/*': './src/sections/*',
        '#source/*': './source/*',
      },
    }),
    'source/copy.ts': 'export const copy = {};\n',
    'src/layouts/GameLayout.astro': "---\nimport { copy } from '#source/copy';\n---\n",
    'src/pages/game.astro': [
      '---',
      "import GameLayout from '#layouts/GameLayout.astro';",
      "import GamePainting from '#sections/GamePainting.astro';",
      '---',
      '',
    ].join('\n'),
    'src/sections/GamePainting.astro': '<canvas></canvas>\n',
    'src/sections/Offer.astro': '<p></p>\n',
  };
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  }
  const imported = importedFiles(root, ['src/pages/game.astro']);
  rmSync(root, { force: true, recursive: true });
  expect(imported).toContain('src/layouts/GameLayout.astro');
  expect(imported).toContain('src/sections/GamePainting.astro');
  expect(imported).toContain('source/copy.ts');
  expect(imported).not.toContain('src/sections/Offer.astro');
});
