# SDS setup for Figma Make and Code Connect

This document explains how the React codebase, Figma library, and Code Connect stay linked so Figma Make (and humans) can trust Dev Mode snippets and component names.

**Where things are in Figma:** see [`figma-locations.md`](./figma-locations.md) (file URL, file key, area map, example deep links).

## Design file

- Components and variables live in the **Simple Design System** Figma file used by this repo:  
  [Open design file](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7) — **file key** `Ea2Hfrb5PbXytXFjwm3Ho7` (from the URL path after `/design/`).
- Upstream community template: [Simple Design System on Figma Community](https://www.figma.com/community/file/1380235722331273046/simple-design-system).
- The repo maps Code Connect URLs in `figma.config.json` under `codeConnect.documentUrlSubstitutions`. Each placeholder follows the pattern  
  `<FIGMA_[AREA]_[COMPONENT]>` (for example `<FIGMA_INPUTS_CHECKBOX_FIELD>`).
- The **file key** in those URLs must match your editable duplicate of the library. If you duplicate the community file into your team, update **only** the file key in `documentUrlSubstitutions` unless node IDs change (they usually stay the same for a straight duplicate).

## Code Connect (CLI, React parser)

- Config: `figma.config.json` → `codeConnect.parser` is **`react`** (not template `.figma.ts` files).
- Mappings live beside the UI code under `src/figma/` (for example `src/figma/primitives/Checkbox.figma.tsx`).
- Each mapping uses `figma.connect(ReactComponent, "<FIGMA_...>", { props, example })` from `@figma/code-connect`.
- Icons use the same base URL plus per-icon `?node-id=...` where needed.

## Publishing snippets to Figma

1. Copy `.env-rename` to `.env` and set `FIGMA_ACCESS_TOKEN` (token needs **Code Connect** write and file access as required by your workflow).
2. Set `FIGMA_FILE_KEY` to your design file key (from the file URL).
3. From the repo root: `npx figma connect publish`.

After publish, **Dev Mode** on mapped components shows the React snippet that matches this repo.

## Local development (reference)

- `npm i` — install dependencies.
- `npm run app:dev` — Vite app (see `src/App.tsx`).
- `npm run storybook` — component stories under `src/stories/`.
- Token sync from Figma (optional): `npm run script:tokens` / `script:tokens:rest` (requires `.env` and Figma API scopes for variables).

## npm package (optional)

- Library build: `npm run build:lib` (see `package.json` and `vite.lib.config.ts`).
- **Figma private registry:** root `package.json` name + `.npmrc` (Figma’s snippet) → `npm publish`.
- **Public npmjs:** set the public name in `publish/public.package.patch.json`, then `npm run publish:public` (see repo `README.md`). Same version field applies to both registries.

## What Figma Make should assume

- **Source of truth for structure**: published components in the SDS Figma file + this repo’s `src/ui` and `src/figma`.
- **Source of truth for visuals**: Figma variables and styles that feed `scripts/tokens` → `src/theme.css` (generated); do not invent one-off hex values when a variable exists.
