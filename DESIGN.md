# Design System — The ShED Forum

Photo-forward NGO web architecture modeled on **`pratham.org`** (*Every Child In School and Learning Well*), anchored strictly to the official logo palette of **The ShED Forum** (`client/public/logo.png`).

## 1. Color Palette (Logo-Derived)

| Token | Hex | Role |
|---|---|---|
| `--color-shed-blue` | `#0050A0` | Primary brand color (links, section anchors, CTAs, mortarboard navy) |
| `--color-shed-blue-deep` | `#003B78` | Hover/pressed state for primary blue |
| `--color-shed-blue-tint` | `#EBF2FA` | Soft blue wash for reach bands & subtle surfaces |
| `--color-shed-green` | `#008830` | Secondary brand color (growth metrics, women's enrollment, book green) |
| `--color-shed-green-tint` | `#EAF5EE` | Soft green tint |
| `--color-shed-red` | `#D90416` | Primary action accent (Support Us / Donate, urgent notices, "The" red) |
| `--color-shed-red-tint` | `#FCECED` | Soft red tint |
| `--color-shed-sky` | `#00B0F8` | Highlight accent (mortarboard facet cyan) |
| `--color-paper` | `#FFFFFF` | Clean luminous canvas letting documentary photography breathe |
| `--color-surface-warm` | `#F4F6F9` | Subtle cool-neutral band alternation (mirrors Pratham's open section rhythm) |
| `--color-ink` | `#121820` | Primary body/heading ink |
| `--color-ink-muted` | `#4E5A68` | Secondary copy & captions (≥ 4.5:1 contrast) |
| `--color-rule` | `#D6DCE3` | Hairline dividers |

**Forbidden:** Borrowed Pratham yellow (`#ffbe00`), purple/indigo gradients, nested card soup, heavy drop shadows.

## 2. Typography

- **Display Serif (`--font-display`):** `Marcellus` — dignified institutional serif for hero statements, vision banner, section titles, and impact numerals.
- **Reading Serif (`--font-serif`):** `Libre Caslon Text` — narrative prose, pull quotes, and scholar stories.
- **UI & Body Sans (`--font-sans`):** `Archivo` — crisp readable sans for navigation, captions, buttons, metadata, and lists.

## 3. Pratham-Inspired Homepage Architecture

1. **Full-Bleed Photographic Hero Slider** — edge-to-edge documentary images (`480px–640px` tall) with subtle lower scrim, concise mission headline, and clean controls.
2. **Announcement Strip** — slim hairline bar directly beneath the hero (Admin CMS ticker).
3. **About Us** — open two-column video/photo + founding story spread.
4. **Our Vision** — full-bleed dark-scrimmed photograph framing the single-sentence vision statement.
5. **Our Programs (Alternating Split Photo Bands)** — 4 full-width editorial rows pairing large documentary photos with clear program copy (SGC Coaching, 7 University Units, Village Outreach & Women's Education, Alumni & Placements).
6. **Reach 2025–26** — wide airy metric band with tabular display figures (`12+`, `1,000+`, `38%`, `7`).
7. **Stories of Change** — photo-led 3-column portrait grid (clean `4:3`/`4:5` photos with name, district, and quote below — zero cluttered overlays).
8. **Media, Events & Publications** — photo-backed dispatches + booklet CTA.
9. **7 Campus Units & Patrons** — clean photographic indexes.
10. **Full-Bleed Photographic Closing CTA** — ShED Blue scrim over campus photography.

## 4. Anti-Slop Craft Rules

- Photography leads every band; let images fill clean aspect-ratio frames without piling pill badges on faces.
- Vary rhythm across sections (full-bleed banner → 2-col narrative → full-bleed vision → alternating 50/50 splits → wide metric strip → portrait grid → directory).
- Keep corners restrained (`rounded-[4px]`–`rounded-[6px]`), shadows soft or flat, and borders hairline.
- Maintain `≥ 4.5:1` contrast everywhere.
