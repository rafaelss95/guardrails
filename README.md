# Guardrails

Shared lint rules, formatters, and source checks for every project of rafaelss95. A project installs the package from GitHub, extends the shared configurations, and runs the `guardrails` command.

## Install

```sh
pnpm add --save-dev --save-exact github:rafaelss95/guardrails
```

npm works the same way: `npm install --save-dev --save-exact github:rafaelss95/guardrails`.

## Configure

- `.oxlintrc.json`: `{ "extends": ["./node_modules/@rafaelss95/guardrails/.oxlintrc.json"] }`
- `.stylelintrc.json`: `{ "extends": ["@rafaelss95/guardrails/stylelint.json"] }`
- `tsconfig.json`: `{ "extends": "@rafaelss95/guardrails/tsconfig.json" }`
- `guardrails.config.json`, optional, changes the defaults of the project rules:

```json
{
  "copyFile": "source/copy.ts",
  "copyObjects": ["copy"],
  "hexColorIgnoredFolders": [],
  "numbersFile": "source/numbers.ts"
}
```

## Commands

<!-- sorted -->

- `guardrails asset-usage` fails on a file in `public` or `src/assets` that the site does not use
- `guardrails built-assets` fails on an image that no built page shows
- `guardrails check` runs lint, styles, format with `--check`, sorted, line-endings, and source
- `guardrails commit-title` checks that `COMMIT_TITLE` is a Conventional Commit
- `guardrails format` formats with oxfmt, the Astro formatter, and the blank line rule, and `--check` only reports
- `guardrails lighthouse` runs Lighthouse on the built site
- `guardrails line-endings` checks that text files use LF and end with a newline
- `guardrails lint` runs oxlint
- `guardrails sorted` checks the sorted lists
- `guardrails source` runs the source rules
- `guardrails styles` runs Stylelint with the project plugins

<!-- end sorted -->

## Secrets

A project scans its Git history with gitleaks through the reusable workflow:

```yaml
jobs:
  secrets:
    uses: rafaelss95/guardrails/.github/workflows/secrets.yml@main
```

## Rules

[docs/coding-standards.md](docs/coding-standards.md) lists the rules, and [docs/testing.md](docs/testing.md) lists the checks.
