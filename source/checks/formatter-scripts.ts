const toolkitFormatCheckPattern = /\btoolkit(?:\.js)? format --check\b/u;

export function isFormatterChecked(packageText: string, script: string): boolean {
  return (
    toolkitFormatCheckPattern.test(packageText) ||
    (packageText.includes(script) && packageText.includes('--check'))
  );
}
