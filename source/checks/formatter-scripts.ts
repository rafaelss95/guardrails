const guardrailsFormatCheckPattern = /\bguardrails(?:\.js)? format --check\b/u;

export function isFormatterChecked(packageText: string, script: string): boolean {
  return (
    guardrailsFormatCheckPattern.test(packageText) ||
    (packageText.includes(script) && packageText.includes('--check'))
  );
}
