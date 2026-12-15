import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const CONFIGURATION_FILE_NAME = 'guardrails.config.json';
const defaults: Configuration = {
  copyFile: 'source/copy.ts',
  copyObjects: ['copy'],
  hexColorIgnoredFolders: [],
  numbersFile: 'source/numbers.ts',
};
let loadedConfiguration: Configuration | null = null;

export function configuration(): Configuration {
  if (loadedConfiguration == null) {
    loadedConfiguration = configurationAt(process.cwd());
  }
  return loadedConfiguration;
}

export function configurationAt(root: string): Configuration {
  const path = join(root, CONFIGURATION_FILE_NAME);
  if (!existsSync(path)) {
    return defaults;
  }
  const own = JSON.parse(readFileSync(path, 'utf8')) as Partial<Configuration>;
  return { ...defaults, ...own };
}

export function defaultConfiguration(): Configuration {
  return defaults;
}

export type Configuration = {
  copyFile: string;
  copyObjects: ReadonlyArray<string>;
  hexColorIgnoredFolders: ReadonlyArray<string>;
  numbersFile: string;
};
