import type { Config } from 'stylelint';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isRecord } from '#source/json-values';
import { stylelintPluginRules, stylelintPlugins } from '#source/stylelint/plugins';

const RULES_FILE_NAME = '.stylelintrc.json';
export const styleFilePatterns = ['src/**/*.astro', 'src/**/*.css'] as const;

export function stylelintConfiguration(root: string): Config {
  const parsed: unknown = JSON.parse(readFileSync(join(root, RULES_FILE_NAME), 'utf8'));
  const rulesConfiguration: Config = isStylelintConfiguration(parsed) ? parsed : {};
  return {
    ...rulesConfiguration,
    plugins: [rulesConfiguration.plugins ?? [], stylelintPlugins].flat(),
    rules: { ...rulesConfiguration.rules, ...stylelintPluginRules },
  };
}

function isStylelintConfiguration(value: unknown): value is Config {
  return isRecord(value);
}
