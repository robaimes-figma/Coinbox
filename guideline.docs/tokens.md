# SDS design tokens (Figma variables ↔ CSS)

Tokens are the contract between **Figma** and **React**. Figma Make should treat **variables** (and linked styles) as authoritative; the repo mirrors them into CSS custom properties for the app.

**Where tokens live in Figma:** edit **variables** and **text/color styles** in the SDS design file — [open file](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7) (file key `Ea2Hfrb5PbXytXFjwm3Ho7`). Collections and style names sync through `scripts/tokens` into this repo. Component placement map: [`figma-locations.md`](./figma-locations.md).

## Source files in this repo

| Artifact | Role |
|----------|------|
| `scripts/tokens/tokens.json` | Design tokens in **DTCG-style** JSON with Figma extensions (`$extensions.com.figma.sds`) linking back to variable IDs. |
| `scripts/tokens/styles.json` | Text and other **styles** synced from Figma (includes `VARIABLE_ALIAS` references). |
| `src/theme.css` | **Generated** `:root` output — large set of `--sds-*` custom properties. **Do not edit by hand.** |
| `scripts/tokens/app.mjs` | Generation pipeline from the JSON above into `theme.css`. |

Run **`npm run script:tokens`** (or `script:tokens:rest` for full API usage) after variable changes in Figma so code and Figma stay aligned.

## Token groups (high level)

From `tokens.json` structure (group keys are abbreviated here):

- **`@typography_primitives`** — font families (e.g. Inter, Noto Serif, Roboto Mono), type scale steps, and related typography primitives.
- **`@typography`** — semantic typography roles built from primitives.
- **`@color_primitives`** — palette ramps (brand, gray, slate, red, green, pink, black/white alpha steps, etc.).
- **`@color`** — semantic colors (text, background, border, icon, status roles) referencing primitives.
- **`@size`** — spacing, radii, stroke, dimensions used across components.
- **`@responsive`** — responsive tokens (e.g. display modes) consumed in `responsive.css` / layout.

Exact names and values live in `tokens.json` and the generated **`theme.css`** (`--sds-color-…`, `--sds-size-…`, etc.).

## CSS variable naming

Generated variables follow a predictable prefix:

- **`--sds-color-…`** — colors (primitives and semantics).
- **`--sds-size-…`** — spatial and structural sizing.
- Typography and other categories appear with the `--sds-` prefix as emitted by the token script (search `theme.css` for the precise name you need).

Component CSS composes these variables; for example body text and surfaces use semantic **`--sds-color-text-*`** and **`--sds-color-background-*`** tokens (see `src/index.css`).

## Figma workflow rules for Make

1. **Bind** fills, strokes, text, and effects to **variables** instead of hardcoding hex/rgba.
2. When adding a new color or spacing concept, add it to the **appropriate collection** in Figma first, re-export tokens to the repo, and only then rely on it in generated designs.
3. For **text**, use styles that are backed by variable aliases where possible (see `styles.json` entries such as Title Hero, Title Page, Subtitle, Heading, …).
4. **Modes**: if the library uses variable modes (e.g. light/dark), structure proposals so components use mode-aware variables, not duplicated swatches.

## Code Connect note

Code Connect describes **components and props**, not every token. Visual fidelity still comes from **variables and styles** applied to those components in Figma.
