import type { LinterResult } from 'stylelint';
import stylelint from 'stylelint';
import { styleFilePatterns, stylelintConfiguration } from '#source/stylelint/configuration';

export function lintStyleFiles(root: string): Promise<LinterResult> {
  return stylelint.lint({
    allowEmptyInput: true,
    config: stylelintConfiguration(root),
    configBasedir: root,
    cwd: root,
    files: [...styleFilePatterns],
    formatter: 'string',
  });
}

export function styleReportExitCode({ errored, report }: LinterResult): number {
  process.stdout.write(report);
  return errored ? 1 : 0;
}
