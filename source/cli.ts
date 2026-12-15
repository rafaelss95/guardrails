import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { reportProblems } from '#source/checks/report';

const DUPLICATE_CONFIGURATION_FILE_NAME = '.jscpd.json';
const FIRST_ARGUMENT_INDEX = 2;
const [, cliPath = ''] = process.argv;
const [command = '', ...commandArguments] = process.argv.slice(FIRST_ARGUMENT_INDEX);
const isCheckMode = commandArguments.includes('--check');

export enum Command {
  ASSET_USAGE = 'asset-usage',
  BUILT_ASSETS = 'built-assets',
  CHECK = 'check',
  COMMIT_TITLE = 'commit-title',
  DEAD_CODE = 'dead-code',
  DUPLICATES = 'duplicates',
  FORMAT = 'format',
  LIGHTHOUSE = 'lighthouse',
  LINE_ENDINGS = 'line-endings',
  LINT = 'lint',
  SORTED = 'sorted',
  SOURCE = 'source',
  STYLES = 'styles',
}

const checkCommands = [
  [Command.LINT],
  [Command.STYLES],
  [Command.FORMAT, '--check'],
  [Command.SORTED],
  [Command.LINE_ENDINGS],
  [Command.SOURCE],
  [Command.DUPLICATES],
  [Command.DEAD_CODE],
] as const;

function commandFrom(text: string): Command | null {
  return isCommand(text) ? text : null;
}

function duplicateArguments(): ReadonlyArray<string> {
  if (existsSync(DUPLICATE_CONFIGURATION_FILE_NAME)) {
    return commandArguments;
  }
  const configurationPath = join(import.meta.dirname, '..', 'configs', 'jscpd.json');
  return [['--config', configurationPath, '.'], commandArguments].flat();
}

function isCommand(text: string): text is Command {
  return Object.values<string>(Command).includes(text);
}

function packageFile(specifier: string, relativePath: string): string {
  const resolvedPath = fileURLToPath(import.meta.resolve(specifier));
  return join(dirname(resolvedPath), relativePath);
}

async function run(current: Command): Promise<number> {
  process.argv.splice(FIRST_ARGUMENT_INDEX, 1);
  switch (current) {
    case Command.ASSET_USAGE:
      await import('#source/commands/check-unused-assets');
      return Number(process.exitCode ?? 0);
    case Command.BUILT_ASSETS:
      await import('#source/commands/check-built-assets');
      return Number(process.exitCode ?? 0);
    case Command.CHECK:
      return runChecks();
    case Command.COMMIT_TITLE:
      await import('#source/commands/check-commit-message');
      return Number(process.exitCode ?? 0);
    case Command.DEAD_CODE:
      return runTool(
        packageFile('knip', '../bin/knip.js'),
        [['--reporter', 'compact'], commandArguments].flat(),
      );
    case Command.DUPLICATES:
      return runTool(packageFile('jscpd/package.json', 'run-jscpd.js'), duplicateArguments());
    case Command.FORMAT:
      return runFormatters();
    case Command.LIGHTHOUSE:
      await import('#source/commands/check-lighthouse');
      return Number(process.exitCode ?? 0);
    case Command.LINE_ENDINGS:
      await import('#source/commands/check-line-endings');
      return Number(process.exitCode ?? 0);
    case Command.LINT:
      return runTool(
        packageFile('oxlint/package.json', 'bin/oxlint'),
        [['--type-aware'], commandArguments].flat(),
        [],
        { OXLINT_TSGOLINT_PATH: packageFile('oxlint-tsgolint/package.json', 'bin/tsgolint.js') },
      );
    case Command.SORTED:
      await import('#source/commands/check-sorted');
      return Number(process.exitCode ?? 0);
    case Command.SOURCE:
      await import('#source/commands/check-source-rules');
      return Number(process.exitCode ?? 0);
    case Command.STYLES:
      await import('#source/commands/check-styles');
      return Number(process.exitCode ?? 0);
  }
}

function runChecks(): number {
  let exitCode = 0;
  for (const [current, ...options] of checkCommands) {
    const result = spawnSync(process.execPath, [[cliPath, current], options].flat(), {
      stdio: 'inherit',
    });
    exitCode = Math.max(exitCode, result.status ?? 1);
  }
  return exitCode;
}

function runFormatters(): number {
  const checkOption = isCheckMode ? ['--check'] : [];
  const oxfmtExitCode = runTool(packageFile('oxfmt/package.json', 'bin/oxfmt'), checkOption);
  const scriptExitCodes = ['format-astro.ts', 'strip-function-blank-lines.ts'].map((script) =>
    runTool(join(import.meta.dirname, 'commands', script), checkOption, ['--import', 'tsx']),
  );
  return Math.max(oxfmtExitCode, ...scriptExitCodes);
}

function runTool(
  path: string,
  toolArguments: ReadonlyArray<string>,
  nodeOptions: ReadonlyArray<string> = [],
  environment: Readonly<Record<string, string>> = {},
): number {
  const result = spawnSync(process.execPath, [nodeOptions, [path], toolArguments].flat(), {
    env: { ...process.env, ...environment },
    stdio: 'inherit',
  });
  return result.status ?? 1;
}

const current = commandFrom(command);
process.exitCode =
  current == null
    ? reportProblems([`toolkit needs one of these commands: ${Object.values(Command).join(', ')}`])
    : await run(current);
