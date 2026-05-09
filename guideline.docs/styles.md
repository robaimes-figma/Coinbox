# SDS styles (CSS, themes, and Figma parity)

This describes how styling works in code so Figma Make can stay consistent with what ships in the app and in **Code Connect** examples.

**Figma side:** semantic colors, type, and spacing come from **variables and styles** in the same design file as components: [SDS file](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7). See [`figma-locations.md`](./figma-locations.md) for how that ties to Code Connect; see [`tokens.md`](./tokens.md) for the token pipeline into `theme.css`.

## Global CSS stack

Application entry (`src/main.tsx`) loads **`src/index.css`**, which pulls in:

1. **`reset.css`** — baseline reset.
2. **`responsive.css`** — responsive display utilities (used with SDS responsive variables).
3. **`theme.css`** — **generated** design tokens as CSS custom properties (`--sds-…`). Do not hand-edit `theme.css`; regenerate via `npm run script:tokens` (see `./setup.md`).
4. **`icons.css`** — icon-related globals.

`index.css` also defines a small set of **global** tokens (focus ring, stacking for dialogs/tooltips, container max width, line heights) that are not necessarily mirrored 1:1 as Figma variables but should **visually match** the reference file.

## Component-scoped CSS

Many primitives and some compositions import a **co-located** stylesheet, for example:

- `src/ui/primitives/Button/button.css`
- `src/ui/primitives/Text/text.css`
- `src/ui/compositions/Cards/cards.css`

Class names are typically **BEM-style** or stateful utility classes tied to the component (`button`, `button-variant-primary`, `text`, etc.). In Figma, mirror **states** (hover, disabled, focus) that those classes represent, using the same variant properties the component set exposes.

## Semantic colors and surfaces

Body defaults in `index.css` use semantic variables, for example:

- `background: var(--sds-color-background-default-default)`
- `color: var(--sds-color-text-default-default)`

Figma frames for “page chrome” should use the same **semantic** color variables—not raw neutrals—unless you are documenting an exception.

## Text styles

Figma **text styles** exported for the token pipeline align with components like **Title Hero**, **Title Page**, **Subtitle**, **Heading**, and so on (see `scripts/tokens/styles.json` for the catalog). Prefer applying those styles or the matching text components over free-typed text.

## Icons

`icons.css` supports consistent icon sizing and alignment with layout. In Figma, keep icon instances at the **allowed size variants** that match Code Connect (`Size` enum on icon components where defined).

## Dark mode

`index.css` includes a `prefers-color-scheme: dark` block for a small set of globals. Token modes for full theming are driven from Figma variables through `tokens.json` / `theme.css`. When exploring dark UI, use the **mode** supported by the variable collections in the library file rather than manual overrides.

## For Figma Make output

- Prefer **variables and styles** over raw values.
- When suggesting code, assume the app imports **`theme.css`** (or the published package **`styles.css`**) once at the root so `--sds-*` variables resolve.
- Keep **class names** from existing components when wrapping markup around primitives so CSS continues to apply.
