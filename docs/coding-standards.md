# Coding standards

These rules apply to every project that uses the toolkit. [Testing](testing.md) lists the checks that enforce them.

## Language

Write code, file names, test titles, docs, commits, and logs in American English.

Use `color`, not `colour`. Use `center`, not `centre`. Use `gray`, not `grey`. Use `-ize`, not `-ise`. Use `behavior`, not `behaviour`. Use `canceled`, not `cancelled`. Use `catalog`, not `catalogue`. Use `favorite`, not `favourite`. Use `license`, not `licence`.

Text shown to people lives in the copy file, `source/copy.ts` unless `toolkit.config.json` names another, and is written in the language of the site. Route files in `src/pages` and the URLs they publish may use that language too. A dynamic segment such as `[slug]` is a name in code, so it stays in English, like everything else.

Do not abbreviate names. Write `configuration`, not `config`. Write `maximum` and `minimum`, not `max` and `min`. The allowed abbreviations are `alt`, `css`, `faq`, `href`, `html`, `id`, `json`, `og`, `src`, and `url`.

Do not use an em dash in prose. Do not use a semicolon in prose. Do not use bold or capitals for emphasis in the middle of a sentence. Use a period or a comma and start a new sentence when you need a break.

## Copy

`source/copy.ts` exports `copy`. Visible text lives in `copy.text` under English camelCase keys. Every key is used somewhere, either as `copy.text.key` or as a quoted key in a static map. Markup and scripts read `copy.text` instead of writing literal text.

Do not concatenate or interpolate copy text. A text that needs a value is a function exported by the copy file that takes the value as a typed parameter, such as `itemCountText(itemCount)`. Texts in the copy objects have no placeholders. A function that takes a count picks the singular for one and the plural otherwise, so the noun and every word that agrees with it match the count, and the caller never chooses between them. The copy writes no number either. A number in a text, such as an age, a number of days, a weight, or a date, is a parameter, and the caller passes it from the module that owns it, so the same number never drifts between two texts or between a text and the code. A standard name such as A4, an article of law, an ordinal, and 100% stay as written. A function whose count can be zero returns its own sentence for zero, so the empty case reads as a sentence and not as a number.

Copy says dispositivo, never aparelho. Code and copy write the straight quotes `"` and `'`, never curly quotes.

Copy has no emoji or icon characters. An icon is an SVG component. The legal marks © and ® are text, not icons, so they are allowed.

## Comments

Do not write comments in code, style sheets, markup, or JSON configuration. A decision or requirement reference such as FR-30 or D-12 lives in the docs, not in code.

`.oxlintrc.json` is plain JSON. The reason a lint rule is off lives in [lint-exceptions.md](lint-exceptions.md).

## Imports

Import a project file through a `#` subpath declared in `package.json`. Do not use a relative import. Modules do not import each other in a cycle.

## TypeScript

Use `type`, not `interface`. Name every object type with a `type` alias. Do not nest an object type inline.

Use an `enum` for a fixed set of values. Do not use a union of literals. Enum members are uppercase.

Declare type aliases at the end of the file, in alphabetical order, after classes and errors. Sort enum members, the fields of a `type` alias, and object keys.

A constant never only renames an import or a module constant: read the original name instead. A copy of a variable that changes, taken to compare later, is not a rename.

Use `switch` instead of a chain of `if` tests on one value. A single `if` or a ternary that compares a value with an enum member is a `switch` too. Sort its cases alphabetically and do not add a `default`. A case has no braces, unless it declares a variable and needs its own block. Sequential `if` tests that exclude each other on the same value use `else if`, after any leading guard that returns, throws, continues, or breaks.

Do not nest a ternary.

Do not reassign a parameter or change its properties. Build a new value instead.

Every number other than `0`, `1`, and `-1` is a named constant, except array indexes and enum values.

Skip the rest of a loop iteration with `if (...) { continue; }` instead of wrapping the whole loop body in an `if`.

Write a literal list with `as const` instead of annotating it. A parameter is `ReadonlyArray<T>` unless the function changes it.

Fuse a chain of array methods such as `filter` and `map` into one pass when the intermediate array is thrown away. Use a `for` loop with `push` when the fused callback would be hard to read. Use `flat()` instead of two or more spreads in one array.

Read a match or a split with array destructuring instead of `match[1]` or `parts[0]`.

Name things in full. A collection is plural. A number ends in `Count` or `Number`. A name is positive. Invert the condition instead of using a negative name. A boolean starts with `is`, `has`, `can`, or `should`. A comparator takes `(one, other)`. A `reduce` callback calls its first argument `accumulator`. A single generic is `<T>`.

Do not expose a `public static readonly` field. Keep the constant private and expose it through a camelCase method with the same name.

A numeric constant is named for what it measures. A duration names its time unit, such as `IN_MILLISECONDS` or `IN_SECONDS`. A size names its unit, such as `IN_REM`, `IN_PIXELS`, or `IN_PERCENT`. Two concepts that share a value still get two constants. A name such as `numberThree`, `three`, or `value3` fails the check.

Compare with `.length === 0` instead of an empty string.

A function returns `null` for an absent value. It does not return or assign `undefined`, and it compares with `== null` instead of `=== undefined`.

A function, method, arrow, callback, and test body has no blank line inside it. A blank line between top level functions stays. Consecutive `const` declarations have no blank line between them. A blank line follows the import block.

Keep nesting at most 3 levels. That covers JavaScript blocks, nested callbacks, CSS selectors, and folders below a root such as `src`.

## Markup

Do not leave a blank line inside HTML markup. Sort the attributes of each element alphabetically, and the class names inside a `class` attribute.

Every `input`, `select`, and `textarea` has a label: a `label` around it, a `label` whose `for` points at its `id`, `aria-label`, or `aria-labelledby`. A markup file gives an `id` once.

Do not use an inline style.

An element has an `id` only when it is the skip link target `content`, when a `for`, `aria-controls`, `aria-labelledby`, `aria-describedby`, or `aria-errormessage` attribute points at it, or when a page anchor such as `"/#faq"` names it. Every other hook is `data-part`. Scripts find it with `querySelector`.

Represent interactive state with data attributes, such as `data-open` or `data-tone`, not an `is-` or `has-` class.

Use the Astro `Image` component instead of `img`.

A section that the navigation links to uses the navigation label as its eyebrow, through the same copy key, and its `id` is that label written as a lowercase slug without accents or a leading article. The menu item, the section title, and the address always say the same thing.

An internal `href` starts with `/`. External links stay absolute. A `#` in an internal `href` follows a page path, as in `/#faq`. The skip link `href="#content"` is the only bare hash.

A disabled control uses `cursor: not-allowed` and explains why it is disabled through `aria-describedby`.

A condition before `&&` in markup is a boolean, a comparison, or a negation, as in `{items.length > 0 && <List />}`, because a number such as `0` would print itself. Markup that picks between members of one enum uses a `switch`, in the frontmatter or in the template, instead of comparing the value twice.

## Components

A component does not accept a `class` prop. It takes props that name the choice, such as `width={ButtonWidth.FULL}`, and sets its own classes from them. It maps each enum member to its class by name, as in `const widthClasses = { [ButtonWidth.FULL]: 'button-width-full' } satisfies Record<ButtonWidth, string>`, and never builds a class name from the value, so a search for the class finds where it is set and a new member fails the type check until it has a class. A member that keeps the base look maps to `null`, so the page carries no class without a style. A prop that picks a look is an enum, so two choices can never contradict each other. A boolean prop only turns a state on or off, such as `isOpen`, and a component takes at most one. A parent that needs to place a component wraps it in its own element. The Astro `Image` component is the exception, because it renders a single `img`.

Repeated UI has one component, and a page or section uses it instead of styling its own copy.

A component keeps its own rules in its `<style>` block and imports its own behavior from `src/scripts` in a `<script>` block. Each script handles one feature. An element made at runtime is cloned from a `<template>` in the component, so the scoped styles reach it.

## Style sheets

Style sheets use only features that are Baseline widely available, so every current browser of the last 30 months renders them. `plugin/use-baseline` in `.stylelintrc.json` reads that from the `web-features` data inside `stylelint-plugin-use-baseline`, so updating that package moves the line forward. Its exceptions are `@custom-media`, which the build compiles away, and `:fullscreen`, `::selection`, `overscroll-behavior`, `scrollbar-width`, and `user-select: none`, which a browser without them skips while the page keeps working. `user-select` also carries `-webkit-user-select` for Safari.

A global style sheet in `src/styles` holds one concern. A global rule that would override a rule in another sheet belongs in that sheet instead.

A global class never sets a property that a component sets on the same element. `scopedStyleStrategy: 'where'` gives a global class and a scoped class the same weight, so the CSS order would pick the winner, and that order changes when scripts or components change. So `.tooltip` leaves `position` to the element that carries it.

A color or another value that changes with the theme is a token with its light value under `[data-theme="light"]` and its dark value under `[data-theme="dark"]`, on the element that carries the theme. A token that is the same in both themes sits on that element without the attribute. Components use the token and do not add a dark theme rule.

Name a token by its role or by the color it holds, as in `--background`, `--text-soft`, or `--accent-ink`. Do not prefix tokens with the project name. Delete a token nothing reads.

Style elements with classes or element selectors. Do not style an id selector. A document wide pseudo-element such as `::selection` may stand alone. Structural pseudo-classes such as `:last-child` count as a selector anchor.

Use CSS custom properties for colors and fonts. A hex color lives only in a style sheet, except in the folders that `hexColorIgnoredFolders` in `toolkit.config.json` lists, such as generated data that carries its own colors. Every custom property in use is declared.

Space elements with `gap` on their flex or grid container, never with margins. Where the space changes between siblings, group them in a wrapper with its own `gap`. The only margins allowed are `margin-inline: auto` to center a block and the zero margin in `reset.css`. An optical nudge uses `translate` or padding, and an overlap uses relative positioning.

Gaps and paddings take their size from a spacing scale: tokens named by their size in pixels and written in `rem`, such as `--space-8: 0.5rem` and `--space-16: 1rem`. A custom property that holds a gap or a padding, named with `-gap` or `-pad`, does too. A length inside a function such as `calc()`, `clamp()`, `max()`, `min()`, or `var()` measures geometry and stays as written. A percentage, or a container or viewport unit such as `cqw` or `vw`, follows its box and stays too. An offset that is not a space between things, such as the room a badge takes beside a title, gets a named custom property.

Corner radii take a token named by the size in pixels, such as `--radius-8` or `--radius-16`, or a named token such as `--radius-pill` for the round ends of a pill. A circle stays `50%`. A custom property named with `-radius` takes a token too, and so does the fallback of a `var()` that reads one. An inner radius that follows a frame is geometry, written with `calc()` from the outer radius and the padding of the frame.

Durations and delays of transitions and animations take a token named by the time in milliseconds, such as `--duration-150` or `--duration-400`. A delay inside `calc()` that staggers items stays as written. Decorative motion that does not answer the visitor, such as a floating card or falling particles, keeps its time in a named custom property of its component, such as `--float-duration`.

Font sizes take a token named by the size in pixels and written in `rem`, such as `--font-size-14: 0.875rem` and `--font-size-24: 1.5rem`. A custom property named with `-font-size` does too. A size inside `clamp()` or `max()` follows the screen and stays as written. Text that follows the size of its box, such as a badge, sits in a size container and uses `cqw`.

Layers take one token for each thing they lift, named after it, such as `--layer-header` or `--layer-tooltip`, so a `z-index` says what sits above what. A shared token such as `--layer-raised` lifts an element over its siblings. Two layers that share a number still get two tokens. A custom property named with `-layer` takes a token too, and a `z-index` of `0` stays as written.

Letter spacing takes a token named by how tight or wide it is, such as `--letter-spacing-tight` or `--letter-spacing-wide`. The tokens are in `em`, so the spacing follows the font size.

Line heights take a unitless token named by how tight or loose they are, such as `--line-height-tight`, `--line-height-normal`, or `--line-height-loose`. A custom property named with `-line-height` does too. A line height that matches the height of a bar, such as `var(--toolbar-height)`, stays as written.

Use `rem` for lengths, including borders. Do not use `px`. Use `em` only for `letter-spacing` and its tokens, where the spacing follows the font size.

Name breakpoints with `@custom-media` in one style sheet and use those names in `@media`. The override check reads those definitions, so it knows which breakpoints exclude each other. Do not write a raw width in a media query. Pair a breakpoint that starts at a width with one that ends there, so two queries split the widths into bands that never overlap.

Define `@keyframes` for every animation name. Choose animation behavior by interaction. Every animation, and every transition of something other than color, opacity, or shadow, sits inside `prefers-reduced-motion: no-preference`, and any gentler version sits inside `prefers-reduced-motion: reduce`. A rule that sets the motion outside both stops it with `animation: none` or `transition: none` for the same selector inside `reduce`.

An element with `cursor: pointer` has an `:active` press in the same sheet. A default set through `:where()`, such as the pointer cursor of a reset, leaves the press to the components.

A part that moves while its card or row is hovered, such as an arrow that slides in, has `pointer-events: none`, so it never covers the link under it.

Hover motion comes from shared classes in one style sheet, so every card moves the same way, and a component does not write its own. A surface inside a card moves with its card and does not move on its own.

Buttons, links, tabs, and thumbnails are controls, not cards. They keep their own hover color and press. The motion runs only where `hover: hover` matches. With reduced motion nothing moves.

Do not use Astro `:global` escapes. A component that follows the state of an element outside it reads an inherited custom property that the state sets, as a child reads `--panel-opacity` that its parent sets from `[data-open]`. A parent that needs another look of a component gives it a prop.

CSS, including a `<style>` block, keeps one blank line between sibling rules and at-rules. The first rule in a block has none before it. Two blank lines in a row are not allowed.

Do not use `!important` outside the reset, and do not use a named color.

Rules in a style sheet or `<style>` block are alphabetical by selector, and numbers in a selector sort by value, so `:nth-child(2)` comes before `:nth-child(10)`. A media query goes inside the rule it changes, never at the top level, so a rule and its breakpoints sit together and the build flattens them with `postcss-nesting`. The media queries inside a rule come after its nested rules and are alphabetical too. Pseudo-classes chained on one selector are alphabetical, so write `:hover:not(:active)` and not `:not(:active):hover`.

Every class a component styles is named after its file in kebab case, alone or as a prefix: `Footer.astro` styles `footer` and `footer-*`, and `IconButton.astro` styles `icon-button` and `icon-button-*`. The shared style sheets in `src/styles` keep their own class names. `@keyframes` come after the rules, alphabetical by name.

A declaration never overrides another declaration for the same element. The browser devtools strike out an overridden style, and the struck lines hide which rule is in charge. Write each condition so only one rule can match. Split a value by breakpoint into bands such as `--small-screen` and `--medium-screen` instead of a base value and a wider override.

Put a state on both sides, with `:not(...)` on one rule and the attribute or pseudo-class on the other, or with two different attribute values. Pair a hover rule with `:not(:hover)`, and give `:hover` a `(hover: none)` fallback, because a tap leaves touch screens in the hover state. Pair `prefers-reduced-motion: no-preference` with `reduce`.

Cards placed side by side line up at the top and at the bottom. When one side holds a single card and the other a stack, the stack as a whole matches it. Let the shorter card stretch and center its content instead of leaving a gap. A decorative card that floats out of line on purpose sits inside an `aria-hidden` element.

Custom properties in a style rule are alphabetical by name, and numbers in a name sort by value, so `--space-6` comes before `--space-10`. Other properties in the same rule are alphabetical only while that order leaves the computed style the same. A shorthand stays before the longhand that follows it, and a repeated property keeps its place.

## Files

Name files and folders in English, except the Portuguese route files in `src/pages`. Components in `src/components`, `src/layouts`, and `src/sections` are PascalCase. Every other file is kebab-case.

Tracked text files use LF and end with a newline. Files stay under 1000 lines.

Code is never duplicated: a block of 5 lines and 50 tokens that appears twice moves into a shared function or module. Every file, export, and dependency is used.

An SVG in `public` holds one `svg` root and no comment.

Pick the image format by what the image is:

- SVG for icons, the logo and the favicon, since they are drawn shapes that stay sharp at any size. Icons are Astro components, not files.
- WebP for page art and thumbnails, made by the Astro `Image` component or `getImage` at the size the page shows them.
- JPEG for photos kept as sources in `src/assets`, which Astro serves as WebP, and for the share image in `public`, since some apps that build link previews do not read WebP.
- PNG only where every pixel color must stay exact, such as a map whose colors a script reads, which a lossy format would blur.

## Sorting

Sort JSON keys, enum members, `type` fields, type aliases, constant string and path lists in `scripts`, `source`, and `src`, `.gitignore` entries, class names, the steps of the `check` script in `package.json`, and the lists between sort markers in Markdown files. `package-lock.json` is generated and is not sorted by hand.

Oxfmt sorts imports.

## Tests

Use `test`, not `it`, for a test case. Vitest files end in `.test.ts`. A Vitest file tests one module and mirrors its path, so `tests/checks/css-rules.test.ts` tests `source/checks/css-rules.ts`. Vitest fails when coverage of `source` is under 90%. An enum that only lists its members needs no test of its own.

Browser tests end in `.spec.ts`, one file per feature, named after the script in `src/scripts` it exercises where there is one, as in `tests/browser/faq.spec.ts`. They use `getByRole`, `getByLabel`, and `getByText`. Drive the page with clicks, keys, dragging, and hover. Do not force a pointer action or dispatch a synthetic event.

A test may read `getAnimations()`, `getComputedStyle()`, `scrollWidth`, `clientWidth`, or `getBoundingClientRect()` to check motion or layout. It may not use that read to click, dispatch an event, or change state.

## Verification

Run the project check, which includes `toolkit check`, before handing off a change. When the page changes, also build it and run the browser tests, and update the screenshots only for an intended visual change. For a reported UI regression, add a browser test that reproduces the behavior.

After changing visible layout or interaction, inspect the affected page in a browser at the relevant viewport and theme. Check both themes when the changed styles are shared. Review the browser console and the final diff. If a browser check cannot run, report the blocker and do not claim visual verification.

## Dependencies and commits

Pin every direct dependency to an exact version in `package.json`. A range such as `^1.2.3` fails the check. Commit the lockfile.

Pull requests are squash merged, and the squash commit takes the pull request title. So the title follows Conventional Commits with one of these types. Commits inside a branch can say anything.

<!-- sort:commit-types -->

- build
- ci
- docs
- feat
- fix
- perf
- refactor
- revert
- style
- test

<!-- /sort:commit-types -->
