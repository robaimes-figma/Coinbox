# SDS guidelines for Figma Make

These rules keep generated layouts aligned with the **Simple Design System (SDS)** React implementation and **Code Connect** mappings.

**Where to pull components from in Figma:** the mapped library file is [here](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7). Full area map and sample `node-id` links: [`figma-locations.md`](./figma-locations.md).

## 1. Use the library, not one-off UI

- **Instance** published SDS components for buttons, inputs, text, tags, dialogs, navigation, cards, headers, footers, forms, heroes, and panels.
- Avoid detached copies unless you are intentionally exploring; detached components **break** the mental model Code Connect uses (main component + properties).
- For icons, use **library icon instances** (size props map to code in Code Connect).

## 2. Match component properties to code semantics

- Code Connect maps Figma **component properties** (variant names, booleans, text, instance swaps) to React props. Property names are **case-sensitive** and must match what the `.figma.tsx` file expects.
- Prefer **semantic** variant names already in the file (for example button **Variant**, **Size**, **State**) over inventing new variant axes unless you also update the React + Code Connect mapping.

## 3. Typography and text

- Use **Text** system components (hero title, page title, subtitle, heading, body, link, list, price, etc.) instead of loose text with random font/size.
- Paragraph spacing and hierarchy should follow existing text components so `theme.css` and text CSS stay consistent.

## 4. Color, space, and focus

- Use **Figma variables** (and published styles) that correspond to SDS tokens — see `./tokens.md`. Avoid ad-hoc hex for colors that already exist as semantic tokens (background, text, border, brand, status colors).
- Respect **focus** and **contrast** patterns implied by primitives (focus rings, disabled states). Do not remove disabled or focus visuals for “cleaner” mocks if the code path still exposes those states.

## 5. Layout and responsive behavior

- **Section**, **Flex**, **Grid** are primarily **code layout** primitives; in Figma, use auto layout and page structure that *behaves* like the responsive story (stack on narrow widths, max width containers) rather than pixel-perfect desktop-only frames unless the story is desktop-only.
- Use existing **composition** frames (heroes, headers, card grids) as references for spacing rhythm between sections.

## 6. Content and data

- Compositions may assume **demo data** (`src/data`) in Storybook and the app. In Figma, use **realistic copy** and consistent image treatment (avatars, product cards) so Code Connect examples remain readable.

## 7. What to do when something is missing

- If a pattern is not in the library, **compose** from primitives + layout before inventing a new permanent component.
- If you must add a new component in Figma, plan the same change in **`src/ui`** plus a new **`figma.connect`** entry and `documentUrlSubstitutions` URL, then **`npx figma connect publish`**.

## 8. Dev Mode and Make

- Treat **Dev Mode code snippets** as the suggested implementation when they appear; they come from this repo’s published Code Connect.
- When generating React in Make, **import paths** should mirror the design system package or monorepo aliases (`primitives`, `layout`, `compositions`, etc.) as in this repo’s `tsconfig` / Vite config—not deep relative paths into `node_modules`.

## 9. Accessibility

- Preserve **labels**, **descriptions**, and **groups** for inputs (checkbox, radio, fieldset) as in Figma component properties; they map to accessible names in code via React Aria patterns.
