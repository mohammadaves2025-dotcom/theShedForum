# Design System — The ShED Forum

Editorial direction inspired by independent Indian journalism (`thebugs.in`), anchored to the official colors of The ShED Forum logo (`client/public/logo.png`).

## 1. Color Palette (Logo-Derived)

| Token | Hex | Role |
|---|---|---|
| `--color-shed-blue` | `#0050A0` | Primary brand color (links, active states, primary actions, cap navy) |
| `--color-shed-blue-deep` | `#003B78` | Hover/pressed state for primary blue |
| `--color-shed-blue-tint` | `#EBF2FA` | Subtle tinted surface for selected rows / buttons |
| `--color-shed-green` | `#008830` | Secondary brand color (growth metrics, active unit indicators, book green) |
| `--color-shed-green-tint` | `#EAF5EE` | Subtle green tint for status badges |
| `--color-shed-red` | `#D90416` | Editorial alert accent (Donate CTA, urgent announcements, "The" red) |
| `--color-shed-red-tint` | `#FCECED` | Subtle red tint for urgent notice strips |
| `--color-shed-sky` | `#00B0F8` | Focus highlights & subtle accent rule (mortarboard facet cyan) |
| `--color-paper` | `#F9F8F5` | Warm newsprint page canvas |
| `--color-surface` | `#FFFFFF` | Crisp flat surface for header, dropdowns, forms, and featured strips |
| `--color-surface-warm` | `#F2EFE9` | Quiet editorial inset / muted tint |
| `--color-ink` | `#121820` | Primary reading ink (high contrast on `#F9F8F5` and `#FFFFFF`) |
| `--color-ink-muted` | `#525C68` | Secondary metadata, dates, captions (≥ 4.5:1 on paper) |
| `--color-rule` | `#CFC9BE` | Hairline solid & dotted structural dividers |
| `--color-rule-soft` | `#E4DFD6` | Subtle table / list row dividers |

**Forbidden:** Purple/indigo gradients, borrowed yellow (`#ffbe00`), neon cyan-on-dark glow, glassmorphism decoration.

## 2. Typography

Loaded from Google Fonts in `client/index.html`:
- **Display Serif (`--font-display`):** `Marcellus` — classical inscribed serif for masthead, hero lead headlines, major section titles, and impact figures.
- **Reading Serif (`--font-serif`):** `Libre Caslon Text` — high-legibility editorial serif for article decks, pull quotes, narrative prose, and story titles.
- **UI & Metadata Sans (`--font-sans`):** `Archivo` — clean neo-grotesque for navigation, buttons, dates, bylines, tables, and form controls.

**Rules:**
- Body prose measure capped at `65ch–75ch`.
- Display headings use `text-wrap: balance`.
- Numerical metrics use `font-variant-numeric: tabular-nums`.
- Do not use `Plus Jakarta Sans` or `Inter`.

## 3. Layout & Rhythm (`thebugs.in` Editorial Grammar)

- **Grid Container:** Single `max-w-[1280px]` column with `px-6` (`24px`) side gutters. Header, hero, sections, and footer align to this exact column.
- **Asymmetric Front Page (75/25):** Lead story (`2fr`) + secondary dispatch rail (`1fr`) + announcement/action sidebar (`1fr`), collapsing gracefully to stacked editorial sections on mobile.
- **Dividers over Cards:** Prefer open paper surfaces separated by `1px solid` or `2px dotted` horizontal/vertical rules (`border-[var(--color-rule)]`) instead of nested rounded shadow cards.
- **Sharp Editorial Corners:** Modest radii (`2px–4px` on tags/buttons, `6px–8px` on media frames) rather than `rounded-3xl` pill containers everywhere.
- **No Side-Tab Bars:** Never use `border-l-4` on rounded boxes. Use clean top rules, full hairline borders, or open pull-quotes with typographic quotation marks.
- **Photography:** Consistent `16:9` or `4:3` editorial frames with captions beneath the photo — avoid covering faces with floating pill badges.

## 4. Accessibility & Motion

- All body text and placeholders maintain `≥ 4.5:1` contrast; large text `≥ 3:1`.
- Keyboard focus rings use `2px solid #0050A0` with `2px` offset.
- Motion stays restrained: subtle image scale on hover (`transform`) and crisp underline/color transitions (`180ms–300ms ease-out`). No bounce easing.
