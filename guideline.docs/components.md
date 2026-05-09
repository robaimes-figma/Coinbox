# SDS components (Figma ↔ React ↔ Code Connect)

Use this as the inventory Figma Make should prefer: **published library components** and the React names they map to. When in doubt, open **Dev Mode** on the component in Figma; Code Connect shows the canonical import and props.

**Figma file, pages, and example links:** [`figma-locations.md`](./figma-locations.md) — same file as all `figma.config.json` URLs: [design file](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7) (`Ea2Hfrb5PbXytXFjwm3Ho7`).

## Layering model

| Layer | Figma | React (`src/ui/…`) | Code Connect (`src/figma/…`) |
|--------|--------|---------------------|--------------------------------|
| **Primitives** | Published inputs, buttons, text, etc. | `src/ui/primitives/` | `src/figma/primitives/*.figma.tsx` |
| **Compositions** | Sections, cards, headers, forms, heroes, panels | `src/ui/compositions/` | `src/figma/compositions/*.figma.tsx` |
| **Layout** | No 1:1 “layout component” set in Figma; use frames + primitives | `src/ui/layout/` (Flex, Grid, Section) | Used in compositions; not always individually connected |
| **Icons** | Icon components / instance swaps | `src/ui/icons/` | `src/figma/icons/Icons.figma.tsx` (excluded from default Code Connect parse glob; icons still mapped) |
| **Hooks** | N/A | `src/ui/hooks/` | — |
| **Utils** | N/A | `src/ui/utils/` | Used by primitives (e.g. anchor/button helper) |
| **Data (demo)** | N/A | `src/data/` | Providers and mock types for compositions |

## Primitives (main library)

These are exported from `src/ui/primitives/index.ts` and are the primary building blocks. Prefer **instances** of these in Figma rather than redrawing.

- **Accordion** — `Accordion`, `AccordionItem`
- **Avatar** — `Avatar`, `AvatarGroup`, `AvatarBlock`
- **Button** — `Button`, `ButtonGroup` (includes danger variant mapping where configured)
- **Checkbox** — `CheckboxField`, `CheckboxGroup`
- **Dialog** — `Dialog` and related dialog pieces
- **Fieldset**
- **Icon** / **IconButton**
- **Image**
- **Input** — `Input`, `InputField`
- **Link**
- **ListBox**
- **Logo**
- **Menu** — menu, item, header, separator, shortcut, heading
- **Navigation** — navigation patterns and pills
- **Notification**
- **Pagination** — full pagination set (page, gap, prev, next, list)
- **Radio** — `RadioField`, `RadioGroup`
- **Search**
- **Select** — `Select`, `SelectField`
- **Slider** — `SliderField`
- **Switch** — `SwitchField`
- **Tab** — `Tab`, `Tabs`
- **Table**
- **Tag** — `Tag`, `TagToggle`, `TagToggleGroup`
- **Text** — `Text`, `TextTitleHero`, `TextTitlePage`, `TextSubtitle`, `TextHeading`, `TextSubheading`, emphasis, link, strong, small, code, list variants, price, content heading/title, etc.
- **Textarea** — `Textarea`, `TextareaField`
- **Tooltip**

Implementation detail: many primitives use **React Aria Components** under the hood (`react-aria-components`).

## Compositions (patterns)

From `src/ui/compositions/index.ts` — higher-level sections built from primitives + layout:

- **Cards** — card variants (product, pricing, review, stats, testimonial, etc.)
- **Footers**
- **Forms** — login, register, contact, newsletter, shipping, forgot password, etc.
- **Headers** — `Header`, `HeaderAuth`
- **Heroes** — hero layouts (basic, actions, newsletter, form, image)
- **Panels** — image panels (single, double, content, reverse)

## Code Connect placeholder naming

Placeholders in `figma.connect(..., "<FIGMA_…>")` encode the area and component, for example:

- `<FIGMA_BUTTONS_BUTTON>` — default button
- `<FIGMA_BUTTONS_BUTTON_DANGER>` — danger button set
- `<FIGMA_INPUTS_CHECKBOX_FIELD>` — checkbox field
- `<FIGMA_TEXT_TEXT_TITLE_HERO>` — hero title text style component

When adding or renaming in Figma, keep **component property names** aligned with what `figma.string`, `figma.enum`, `figma.boolean`, and `figma.children` use in the matching `.figma.tsx` file, or Dev Mode snippets will drift.

## Icons

Icons are generated into `src/ui/icons/` and connected in bulk in `Icons.figma.tsx`. Prefer **swapping** existing icon instances in the design system rather than embedding raw vectors for app UI.
