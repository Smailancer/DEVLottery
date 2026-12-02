# DEV Lottery Design System Contract

Shared visual contract for contributors and AI coding agents (Claude, Gemini, etc.) so every page stays cohesive without drifting into generic SaaS templates.

## Brand Identity
- **Aesthetic:** Editorial Neo-Brutalist ("passport / lottery ticket / field dossier"). High contrast, sharp `0px` corners, crisp borders, warm paper & deep ink — never soft glassmorphism, rounded SaaS cards, or purple gradients.
- **Voice:** Direct, dignified, data-backed, respectful. Built for the 86% of indexed births outside Easy Mode — grit and clarity, never victimhood or competitor drama.

## Color Tokens
| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| `--bg` | `#F3F0E8` | `#121212` | Warm newsprint paper / deep charcoal canvas |
| `--card` | `#FBF9F3` | `#1D1D1B` | Elevated surfaces, tickets, forms |
| `--ink` / `--line` | `#111111` | `#F0EDE5` | Primary typography, borders, hard shadows |
| `--mute` | `#5E5A52` | `#B3AEA3` | Secondary descriptions, captions, metadata |
| `--gold` | `#F2C230` | `#F2C230` | Primary CTAs, Easy Mode, active tab, focal accents |
| `--red` | `#C8201A` | `#C8201A` | Nightmare Mode, blocked stamps, critical friction |
| `--hard-bg` / `--hard-fg` | `#D95D14` / `#FFFFFF` | `#D95D14` / `#FFFFFF` | Hard Mode badges, globe outline/arc, passport card & tiles (burnt orange so it never blends with `#111111` default borders) |

## Typography & Bilingual RTL/LTR
- **Display (EN):** `Space Grotesk` (700, `-0.02em` tracking).
- **Display (AR):** `Cairo` (700–800, `0` tracking) for hero/section titles & primary buttons; `IBM Plex Sans Arabic` (400–700) for body copy and mid-size subheads.
- **Body:** `IBM Plex Sans Arabic`, system sans fallback (`16px / 1.6`).
- **Numbers / Scores / Code:** `IBM Plex Mono` (`font-variant-numeric: tabular-nums; direction: ltr; unicode-bidi: isolate`).

## Elevation & Visual Hierarchy
- **Tier 1 (Centerpiece stage):** `5px–6px` hard offset shadow — reserved for `.map-card`, `.ticket`, `.box`, `.q-quote`, `.reality-card`.
- **Tier 2 (Supporting cards):** `3px` hard offset shadow — `.hub-card`, `.method-card`, `.q-card.done`, `.p-card`, `.alt-card.selected`.
- **Tier 3 (Flat / dense items):** `0px` shadow, crisp `2px` border — `.b-card`, `.radar-card`, `.tile` (lifts on hover).
- **Never** let `.btn` inherit browser-default link blue (`color: var(--ink)` is mandatory) and **never** let base classes override tier classes (`.t-tier-box.t-*` must always win).

## Anti-Patterns (Do Not Add)
- No Inter / Roboto / purple-blue gradients / blurred glass cards / rounded pill bloat.
- No synthesized sound effects, confetti, or achievement-collection gamification.
- No arbitrary multipliers or unverified statistics/quotes; every number has a cited source.
- Never break `prefers-color-scheme: dark` parity: every `:root[data-theme=dark]` override must have a matching `@media(prefers-color-scheme:dark){:root:not([data-theme=light]) ...}` rule.
