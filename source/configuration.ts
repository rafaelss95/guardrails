import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isRecord } from '#source/json-values';

const CONFIGURATION_FILE_NAME = 'toolkit.config.json';
const defaults: Configuration = {
  copyFile: 'source/copy.ts',
  copyObjects: ['copy'],
  hexColorIgnoredFolders: [],
};
let loadedConfiguration: Configuration | null = null;

export function configuration(): Configuration {
  loadedConfiguration ??= configurationAt(process.cwd());
  return loadedConfiguration;
}

function configurationAt(root: string): Configuration {
  const path = join(root, CONFIGURATION_FILE_NAME);
  if (!existsSync(path)) {
    return defaults;
  }
  const own: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (!isRecord(own)) {
    return defaults;
  }
  return {
    copyFile: typeof own.copyFile === 'string' ? own.copyFile : defaults.copyFile,
    copyObjects: stringList(own.copyObjects) ?? defaults.copyObjects,
    hexColorIgnoredFolders:
      stringList(own.hexColorIgnoredFolders) ?? defaults.hexColorIgnoredFolders,
  };
}

export function defaultConfiguration(): Configuration {
  return defaults;
}

function stringList(value: unknown): ReadonlyArray<string> | null {
  if (!Array.isArray(value)) {
    return null;
  }
  const strings: string[] = [];
  for (const item of value) {
    if (typeof item !== 'string') {
      continue;
    }
    strings.push(item);
  }
  return strings;
}

export type Configuration = {
  copyFile: string;
  copyObjects: ReadonlyArray<string>;
  hexColorIgnoredFolders: ReadonlyArray<string>;
};
