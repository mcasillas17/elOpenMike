---
version: alpha
name: elOpenMike — Brand New Day × Beyond the Spider-Verse
description: >
  Dual-world Spider-Man editorial comic system. Defaults to Spider-Man: Brand New
  Day (sunlit Manhattan comic-paper stock, skyscraper glass mullions, 3D extruded
  crimson-over-cobalt cover lettering, pale-amber comic narration boxes, bold ink
  borders & hard offset shadows) with a live one-click header toggle into Spider-Man:
  Beyond the Spider-Verse (pitch-black Earth-42 ink void, electric cyan portals,
  Prowler neon magenta, radial speed-lines, and 3D anaglyph chromatic print split).
colors:
  primary: "#d91e2a"
  on-primary: "#ffffff"
  primary-strong: "#c81422"
  secondary: "#1557c7"
  on-secondary: "#ffffff"
  secondary-strong: "#124eb5"
  canvas: "#f3f6fb"
  surface: "#ffffff"
  surface-raised: "#fef3c7"
  ink: "#0d111a"
  muted: "#3d4a63"
  edge: "#c7d0e0"
  panel-border: "#0d111a"
  verse-canvas: "#05060d"
  verse-cyan: "#00f5d4"
  verse-magenta: "#ff2aef"
  amber-rim: "#f59e0b"
typography:
  display-hero:
    fontFamily: Sora
    fontSize: 64px
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: -0.03em
  heading-section:
    fontFamily: Sora
    fontSize: 36px
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: -0.025em
  heading-card:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Figtree
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.7
  body-base:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Figtree
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
  label-issue:
    fontFamily: Sora
    fontSize: 12px
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: 0.08em
rounded:
  panel: 0.25rem
  control: 0.25rem
  pill: 9999px
spacing:
  unit: 4px
  container-padding: 24px
  panel-padding: 24px
  section-gap: 72px
  grid-gap: 20px
components:
  header-glass:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    padding: "{spacing.container-padding}"
    height: 64px
  brand-wordmark:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.heading-card}"
  hero-headline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display-hero}"
  section-heading:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-section}"
  comic-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-padding}"
  comic-panel-raised:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.muted}"
    typography: "{typography.body-base}"
    rounded: "{rounded.panel}"
    padding: "{spacing.grid-gap}"
  section-frame:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
    padding: "{spacing.section-gap}"
  hairline-divider:
    backgroundColor: "{colors.edge}"
    height: 1px
  panel-rim:
    backgroundColor: "{colors.panel-border}"
    height: 2px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.control}"
    padding: "{spacing.unit}"
    height: 44px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.control}"
    height: 44px
  issue-tag-red:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-issue}"
    rounded: "{rounded.panel}"
  issue-tag-blue:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-issue}"
    rounded: "{rounded.panel}"
  interactive-link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary-strong}"
    typography: "{typography.body-sm}"
  glass-pill:
    backgroundColor: "{colors.verse-canvas}"
    textColor: "{colors.verse-cyan}"
    rounded: "{rounded.pill}"
  article-prose:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
  spidey-accent-chip:
    backgroundColor: "{colors.verse-canvas}"
    textColor: "{colors.verse-magenta}"
    typography: "{typography.label-issue}"
    rounded: "{rounded.pill}"
  horizon-rim:
    backgroundColor: "{colors.verse-canvas}"
    textColor: "{colors.amber-rim}"
    height: 2px
---

# Design System: elOpenMike

## Overview

A dual-world Spider-Man editorial comic system built for Miguel Casillas, a Senior Software Engineer at Microsoft and Seattle stand-up comedian. The default **Brand New Day** world renders on crisp daylight Manhattan architectural glass (`#f3f6fb`) with diagonal skyscraper glass mullions, golden-hour sunrise wash, pale-amber comic narration boxes, bold `#0d111a` ink panel keylines, visible cut-out shadows, and 3D crimson-over-cobalt cover lettering. One click on the floating bottom-right theme pill portals the entire site into **Beyond the Spider-Verse** (`#05060d` pitch-black Earth-42 ink void, electric cyan portals, Prowler neon magenta, radial speed-lines, and 3D anaglyph print-split typography).

- **Spider-Man: Brand New Day** sets the calm resting layer: deep nocturnal obsidian-navy canvas, crisp architectural glass surfaces (borrowing Atmospheric Glass translucency on the sticky header and floating media pills), classic Signal Red and Cobalt Blue relief, and clean negative space that lets shipped work breathe.
- **Spider-Man: Beyond the Spider-Verse** energizes focal moments and interaction: ultra-fine Ben-Day halftone washes at panel margins, razor-sharp ink edges illuminated by electric cyan rim-light, subtle red/cyan print-registration accents on hero display type, and a full **Spidey Sense** mode unlocked via the footer spider emblem or Konami code.

Every route — homepage, The Casefile archive, project detail covers, technical essays, and stand-up archive — speaks this same architectural comic-ink grammar instead of breaking into generic rounded dark-mode SaaS cards.

## Colors

High-contrast ink on obsidian navy with two disciplined chromatic leads (Spidey Crimson and Brand New Day Cobalt) and two electric Spider-Verse rim accents (Cyan and Prowler Magenta).

- **Obsidian Canvas** `{colors.canvas}` is the universal page ground — deep enough for luminous photography and comic relief without pure `#000000` flatness.
- **Slate Glass Surfaces** `{colors.surface}` and `{colors.surface-raised}` carry panels, timelines, and article cards, framed by **Architectural Edge** `{colors.edge}` and **Ink Steel** `{colors.panel-border}` so borders stay visibly crisp on dark screens.
- **Paper Ink** `{colors.ink}` carries headings and primary body prose (16.5:1 on canvas); **Blue-Tinted Slate** `{colors.muted}` carries metadata and captions (8.2:1 on canvas) — tinted toward midnight blue, never muddy gray.
- **Spidey Crimson** `{colors.primary}` fills primary actions and issue stamps with `{colors.on-primary}` text (4.54:1). For inline crimson display accents or brand text on dark surfaces, always step up to **Luminous Crimson** `{colors.primary-strong}` (6.4:1).
- **Brand New Day Cobalt** `{colors.secondary}` anchors blue issue stamps, relief shadows, and focus rings; **Electric Web Blue** `{colors.secondary-strong}` carries interactive links and active indicators across both canvas and tinted panels (≥ 5.7:1 even on the deepest panel gradients).
- **Spider-Verse Rim Accents** `{colors.verse-cyan}` and `{colors.verse-magenta}` appear strictly in chromatic print-offset hover details, focus rings, schematic diagrams, and active Spidey Sense overlays — never as generic body text fills.

## Typography

Strictly **two** self-hosted webfont families via `next/font/google`: **Sora** (600, 700, 800) for architectural comic display type and **Figtree** (400, 500, 600, 700) for clean, humanist body prose and UI controls.

- **No faux-bold:** Display headings top out at weight `800` (`font-extrabold`), matching Sora's shipped font weights. Body UI uses `400`, `500`, `600`, and `700` natively from Figtree.
- **Three-step body discipline:** Below the hero `<h1>` and navbar wordmark, page content stays within three consistent scales — section/card headings, `16px` (`1.0625rem`–`1.125rem` in long-form blog prose) body copy, and `14px` supporting metadata/controls.
- **Tabular numerals:** Issue stamps (`№08`), dates, timeline spans, and reading progress use `font-variant-numeric: tabular-nums` instead of loading a third monospace font outside fenced code blocks.
- **Refined wrapping:** `h1, h2, h3` apply `text-wrap: balance`; paragraphs, list items, and captions apply `text-wrap: pretty` to prevent orphan words. Long-form reading measure holds at `65ch–68ch`.

## Layout & Spacing

A single centered `max-w-5xl` (`64rem`) editorial grid on a 4px micro / 8px structural rhythm, with `24px` (`{spacing.container-padding}`) horizontal edge gutters.

- **Predictable vertical cadence:** Generous `64px–80px` section bands separate major chapters while tight `16px–20px` internal gutters hold related cards and timeline rows together.
- **Responsive clarity:** Mobile-first single column expanding cleanly to 2-column project/principle splits (`sm:`) and 3-column skill matrices (`lg:`). Touch targets across nav links, footer actions, carousel controls, and tag links hold a `44×44px` minimum.
- **Zero hidden scroll voids:** Sections render visibly by default (`opacity: 1`) so deep links, fast scrollers, and full-page readers never hit blank black screens.

## Elevation & Depth

Depth combines **two** deliberate layers inspired by the Brand New Day skyscraper glass poster and classic comic-panel relief:

- **Layer 1 — Architectural Glass Chrome (Atmospheric Glass):** The sticky site header (`rgba(8, 11, 18, 0.82)` with `backdrop-filter: blur(16px)` and a `1px` top-to-bottom specular border) and floating media controls (carousel pills, video play pill, Spidey Sense status bar) float effortlessly above scrolling artwork without text bleed.
- **Layer 2 — Luminous Comic Relief:** Panels (`ComicPanel`, hero/about media frames, YouTube facades) sit on a crisp `2px` ink-steel border (`{colors.panel-border}`) with a subtle inner white highlight and a **visible cobalt/crimson offset shadow** (`3px 3px 0 #04060a, 4px 4px 0 rgba(27, 111, 227, 0.55)`) that actually reads against the dark canvas instead of disappearing into black.

## Shapes

Sharp comic-issue discipline everywhere:

- **Panels & Containers:** `{rounded.panel}` (`4px`) crisp mitered corners across project cards, timeline blocks, article callouts, blog cards, and video facades — eliminating the jarring mix of `0px` comic boxes and `16px` SaaS bubbles.
- **Interactive Controls:** `{rounded.control}` (`4px`) for primary/secondary buttons, copy buttons, and navigation chips so controls feel cut from the same architectural sheet.
- **Pills:** `{rounded.pill}` (`9999px`) reserved strictly for compact floating glass overlays (carousel dot trays, video play trigger, active Spidey Sense badge) and compact topic filters.
- **Iconography:** Crisp custom geometric SVG vectors (radial spider webs, spider emblem, chevron toggles, play triangle, menu glyphs) — never raw OS emojis standing in for UI icons.

## Motion & Micro-interactions

Fast, physical, and crisp — like turning a heavyweight glossy comic cover or locking a camera shutter:

- **Tactile press (`160ms`, `cubic-bezier(0.22, 1, 0.36, 1)`):** Interactive cards and buttons lift `-2px` on pointer hover with intensified cobalt/crimson relief and press `+1px` on active click, animating only explicit properties (`transform`, `border-color`, `background-color`, `box-shadow`). Never `transition: all`.
- **Smooth native disclosures (`240ms`, `cubic-bezier(0.22, 1, 0.36, 1)`):** `<details>` career accordions use progressive `::details-content` height interpolation (`interpolate-size: allow-keywords` + `transition-behavior: allow-discrete`) paired with a rotating SVG chevron.
- **Reduced motion:** Every transform, slide, and chromatic hover shift respects `@media (prefers-reduced-motion: reduce)` cleanly without breaking state changes or visibility.

## Voice & Content Strategy

Direct, understated, proof-first engineering prose balanced with dry Seattle stand-up warmth.

- **Headings stand alone:** Sections open directly with a bold `<h2>` anchored by a crisp crimson-to-cobalt comic notch — zero tracked-out `ALL CAPS` eyebrow kickers perched above headings.
- **Benefit-led, verifiable copy:** Link engineering principles to real public architecture docs and repos, surface tech stacks inline on career entries so recruiters never hunt behind collapsed panels, and provide explicit recovery paths on error and 404 screens.
- **Consistent spelling & affordances:** Standardize résumé/action copy, auto-reset transient `"Copied"` feedback after `2.5s`, and keep keyboard focus rings unmistakable (`2px` electric cyan, `3px` offset) alongside themed `::selection`, `color-scheme: dark`, and `scrollbar-color`.

## Components

### Header Glass (`header-glass`)
Single-row sticky `64px` bar crowned by a `2px` crimson-to-cyan hairline accent, frosted `backdrop-blur-md` surface, bold `elOpenMike` wordmark (`text-xl`, luminous crimson on `Mike`), active route/section indicators that use both color and underline geometry, and a full-scrim focus-managed mobile navigation drawer.

### Comic Panel & Issue Stamp (`comic-panel`, `issue-tag-red`, `issue-tag-blue`)
Tinted architectural ink panel with corner Ben-Day halftone fade, inset `top-3 left-3` `№XX` issue stamp that never clips against overflow edges, elevated `z-20` Spider-Man SFX mark when earned, and high-contrast `{colors.secondary-strong}` actions.

### Unified Button Family (`button-primary`, `button-secondary`)
One coherent control language across Hero, Projects, Experience, Blog, and Contact: crisp `4px` corners, `44px` minimum height, Spidey Crimson primary fill with cobalt/dark relief shadow, and slate-glass secondary frames with electric blue hover border.

### Touch-Ready Media & Carousel (`glass-pill`)
Swipeable (`touch-action: pan-y`) and keyboard-navigable (`ArrowLeft`/`ArrowRight`) image carousels with frosted dark-glass dot trays so indicators remain legible over bright photos, paired with unified comic-framed click-to-play YouTube facades.

### Floating Theme Pill (`SpideyMode`)
Always anchored cleanly in the bottom-right corner (alongside the footer spider emblem and Konami code) so the top navigation bar stays uncluttered: toggles between **Brand New Day** and **Beyond the Spider-Verse** (`data-spidey="on"`), firing a brief `"THWIP!"` burst and displaying `"Beyond the Spider-Verse · Esc"` while active.

## Do's and Don'ts

- **Do** keep the resting experience calm, scannable, and recruiter-ready (*Brand New Day* clarity) while letting hover relief, focal typography, and Spidey Sense deliver unmistakable *Spider-Verse* energy.
- **Do** maintain ≥ 4.5:1 contrast for all body text and interactive links — especially inside tinted `ComicPanel` gradients and on the brand wordmark.
- **Do** use one unified `4px` architectural corner radius across comic panels, timelines, blog cards, and video embeds.
- **Do** theme browser chrome (`color-scheme: dark`, `::selection`, `accent-color`, `scrollbar-color`, `:focus-visible`).
- **Don't** place tracked-out `ALL CAPS` eyebrow kickers above section or page headings.
- **Don't** use pure `#000000` borders or shadows alone against `#080b12` — always pair ink seams with luminous steel borders and visible cobalt/crimson relief.
- **Don't** hide below-the-fold sections at `opacity: 0` on load; content must remain immediately readable on deep links, fast scrolls, and full-page views.
- **Don't** use `Inter` as the body font, `font-black` (`900`) on faces that ship up to `800`, `transition: all`, or raw OS emojis in place of drawn SVG icons.
- **Don't** clip rotated `IssueTag` badges inside `overflow-hidden` bounds or bury `PowMark` layers behind preview containers.
