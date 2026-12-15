# Toolkit

Shared lint rules, formatters, and source checks for every project of rafaelss95. A project installs the package from GitHub, extends the shared configurations, and runs the `toolkit` command.

## Install

```sh
pnpm add --save-dev --save-exact github:rafaelss95/toolkit
```

npm works the same way: `npm install --save-dev --save-exact github:rafaelss95/toolkit`.

## Configure

- `.oxlintrc.json`: `{ "extends": ["./node_modules/@rafaelss95/toolkit/.oxlintrc.json"] }`
- `.stylelintrc.json`: `{ "extends": ["@rafaelss95/toolkit/stylelint.json"] }`
- `tsconfig.json`: `{ "extends": "@rafaelss95/toolkit/tsconfig.json" }`
- `toolkit.config.json`, optional, changes the defaults of the project rules:

```json
{ "copyFile": "source/copy.ts", "copyObjects": ["copy"], "hexColorIgnoredFolders": [] }
```

## Commands

<!-- sorted -->

- `toolkit asset-usage` fails on a file in `public` or `src/assets` that the site does not use
- `toolkit built-assets` fails on an image that no built page shows
- `toolkit check` runs lint, styles, format with `--check`, sorted, line-endings, source, duplicates, and dead-code
- `toolkit commit-title` checks that `COMMIT_TITLE` is a Conventional Commit
- `toolkit dead-code` runs knip, which finds unused files, exports, and dependencies
- `toolkit duplicates` runs jscpd, which finds duplicated code, with the project `.jscpd.json` when there is one
- `toolkit format` formats with oxfmt, the Astro formatter, and the blank line rule, and `--check` only reports
- `toolkit lighthouse` runs Lighthouse on the built site
- `toolkit line-endings` checks that text files use LF and end with a newline
- `toolkit lint` runs oxlint with type information
- `toolkit sorted` checks the sorted lists
- `toolkit source` runs the source rules
- `toolkit styles` runs Stylelint with the project plugins

<!-- end sorted -->

## Secrets

A project scans its Git history with gitleaks through the reusable workflow:

```yaml
jobs:
  secrets:
    uses: rafaelss95/toolkit/.github/workflows/secrets.yml@main
```

## Rules

[docs/coding-standards.md](docs/coding-standards.md) lists the rules, and [docs/testing.md](docs/testing.md) lists the checks.
