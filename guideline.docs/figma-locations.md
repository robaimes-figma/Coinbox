# Where everything lives in Figma (SDS + Code Connect)

This repo’s Code Connect URLs all point at **one design file**. Use this page as the map from **Code Connect placeholders** → **Figma areas** → **example deep links**.

## Primary design file (this repo)

| | |
|--|--|
| **Open in Figma** | [Simple Design System file](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7) |
| **File key** | `Ea2Hfrb5PbXytXFjwm3Ho7` |
| **Source of URLs** | [`figma.config.json`](../figma.config.json) → `codeConnect.documentUrlSubstitutions` |

If you duplicate the library into another file, replace the file key everywhere in `figma.config.json` (see [`setup.md`](./setup.md)). Node IDs usually stay the same for a straight duplicate.

## Upstream (Figma community template)

The SDS template this project tracks is also published as a community file:  
[Simple Design System — Figma Community](https://www.figma.com/community/file/1380235722331273046/simple-design-system)

## How Code Connect names map to Figma pages / areas

Placeholders look like `<FIGMA_{AREA}_{COMPONENT…}>`. The **middle segment** (`BUTTONS`, `INPUTS`, `SECTIONS`, …) matches how components are grouped in the **Simple Design System** Figma library (pages or sections named Buttons, Inputs, Text, etc.). In the Figma sidebar, open the file above and browse those areas; instance components from **Assets** (library) when building.

| Prefix (after `FIGMA_`) | What to look for in Figma | Notes |
|-------------------------|---------------------------|--------|
| `BUTTONS` | Button, Icon Button, Button Group, Button Danger | Core actions |
| `INPUTS` | Input, Select, Checkbox, Radio, Switch, Search, Slider, Textarea, etc. | Form controls |
| `TEXT` | Text components (hero title, page title, body, list, link, …) | Typography system |
| `TAGS` | Tag, Tag Toggle, Tag Toggle Group | Chips / toggles |
| `TABS` | Tab, Tabs | |
| `MENU` | Menu and menu parts (item, header, separator, …) | |
| `NAVIGATION` | Navigation, pills, button lists | |
| `PAGINATION` | Pagination set | |
| `NOTIFICATION` | Notification / toast | |
| `DIALOG` | Dialog shell and dialog body | |
| `CARDS` | Card, pricing, product info, review, stats, testimonial cards | |
| `FORMS` | Composed forms (log in, register, contact, …) | Often whole frames |
| `SECTIONS` | Headers, footers, heroes, panels, card grids, page sections | Marketing / layout patterns |
| `ACCORDION` | Accordion, Accordion Item | |
| `AVATARS` | Avatar, Avatar Group, Avatar Block | |
| `TOOLTIP` | Tooltip | |
| `ICONS` | Icon components (base URL + per-icon `node-id` in Code Connect) | See [`components.md`](./components.md) |

Exact placeholder → URL pairs live in **`figma.config.json`** (search for `<FIGMA_INPUTS_CHECKBOX_FIELD>` etc.).

## Example deep links (jump straight to a component)

Use **Dev Mode** on these nodes to see **Code Connect** snippets after `npx figma connect publish`.

| Area | Component (Figma) | Link |
|------|-------------------|------|
| Buttons | Button (default) | [node `4185:3778`](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7?node-id=4185-3778) |
| Buttons | Button Danger | [node `185:852`](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7?node-id=185-852) |
| Inputs | Checkbox Field | [node `9762:1441`](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7?node-id=9762-1441) |
| Inputs | Input Field | [node `2136:2263`](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7?node-id=2136-2263) |
| Text | Text (body) | [node `2087:8487`](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7?node-id=2087-8487) |
| Text | Text Title Hero | [node `2087:8491`](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7?node-id=2087-8491) |
| Sections | Header | [node `2287:22651`](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7?node-id=2287-22651) |
| Sections | Footer | [node `321:11357`](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7?node-id=321-11357) |
| Cards | Card | [node `2142:11380`](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7?node-id=2142-11380) |
| Dialog | Dialog | [node `192:31534`](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7?node-id=192-31534) |
| Icons | Icon set (file root for icon URLs) | [open file](https://www.figma.com/design/Ea2Hfrb5PbXytXFjwm3Ho7) — icons use `<FIGMA_ICONS_BASE>?node-id=…` per glyph in `Icons.figma.tsx` |

For any other component, copy the URL from **`figma.config.json`** for that placeholder, or select the component in Figma and use **Copy link to selection** — the `node-id` in the URL is what Code Connect uses.

## Variables and text styles (tokens)

- **Variables** and **styles** used by SDS live in the **same file** (and team library when published). They are synced to the repo via `scripts/tokens` → `tokens.json`, `styles.json`, and generated `src/theme.css`. See [`tokens.md`](./tokens.md) and [`styles.md`](./styles.md).

## React and Code Connect in the repo

| Concern | Path |
|---------|------|
| React components | `src/ui/primitives/`, `src/ui/compositions/`, … |
| Code Connect mappings | `src/figma/**/*.figma.tsx` |
| URL substitution table | `figma.config.json` |
