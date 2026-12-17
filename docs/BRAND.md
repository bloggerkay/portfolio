# Brand identity: "Signal & Ink"

A technical, editorial identity built on the one colour that was consistent on the original site: the cyan-blue
(hue 199). The idea: **ink** (deep blue-black or warm paper) is the page, **signal** (cyan) is the thing that
carries meaning: a link, a status, the next step.

## Colour
All colours are HSL design tokens in `src/index.css`; components use Tailwind names (`bg-primary`, `text-signal-ink`).

| Role | Token | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| Signal (brand) | `--primary` | `199 89% 48%` | `199 89% 52%` | Primary buttons, the dot in the logo, focus accents |
| Signal ink (text-safe) | `--signal-ink` | `199 92% 28%` | `197 92% 64%` | Cyan **text** and links (passes AA contrast on both backgrounds) |
| Signal soft | `--signal-soft` | `199 80% 92%` | `199 60% 14%` | Tinted backgrounds |
| Ink / paper | `--background` | `42 28% 96%` | `206 44% 5%` | Page background |
| Text | `--foreground` | `206 50% 8%` | `200 22% 93%` | Headings and body |
| Muted text | `--muted-foreground` | `206 16% 33%` | `205 14% 66%` | Secondary copy |
| Hairlines | `--border` | `40 14% 82%` | `206 26% 17%` | Dividers (the layout leans on rules, not boxes) |
| Ember | `--ember` | `38 96% 52%` | `38 95% 60%` | One small warm accent: the availability dot. Never for large areas |

Rules: never put white text on the cyan (use the dark `--primary-foreground`); never use `--primary` for small text on
light backgrounds (use `--signal-ink`); one cyan moment per view is enough.

## Typography
- **Display:** Instrument Serif (regular and *italic*). Headlines, case-study titles. The italic is the signature: one phrase per headline, set in cyan.
- **Text and UI:** Geist (variable). Body copy, buttons, navigation.
- **Labels:** Geist Mono, uppercase, wide tracking (`.eyebrow`). Section numbers, metadata, tags.
- Fonts are self-hosted through `@fontsource` (no third-party font requests).

## Logo
The **EL monogram**: an E whose base runs on as the foot of an L, ending in the signal dot (`src/components/Logo.tsx`,
`public/favicon.svg`). Used with the "Eric Lartey" serif wordmark. Keep clear space equal to the dot's diameter; the dot
is always cyan, the letterforms follow the text colour.

## Graphic language
- **Dot grid and ticks:** a faint dot-grid in the hero and registration ticks on framed images (`.dot-grid`, `.ticks`), evoking blueprint and instrument panels.
- **Generated project covers:** five abstract patterns (orbit, layers, nodes, grid, blocks) used when a project has no screenshot, so nothing fake is shown as a UI. Drop a real screenshot into `src/assets/projects/<slug>.webp` and it is picked up automatically.
- **Architecture diagrams:** simple boxed flows on case-study pages, drawn only from documented architecture.
- **Icons:** Lucide, 1.5px stroke, always paired with text or an accessible label.

## Components and layout
- Buttons: solid cyan (primary), hairline outline (secondary), ghost for icon buttons. Radius 0.5rem; minimum 24px target (most are 40px+).
- Cards are avoided. Content is organised by horizontal rules, numbered rows and asymmetric two-column compositions.
- Container max width 1280px; 12-column grid; generous vertical rhythm (96px/128px section padding).
- Motion is limited to a gentle reveal on scroll and hover lifts, and is disabled under `prefers-reduced-motion`.

## Photography and imagery
One honest portrait, cropped with registration ticks. Project imagery should be real screenshots or design files, shown flat or in a simple frame, with no stock mock-ups.
Design pieces appear in the Craft section under their original titles, with a neutral type label (flyer, label, banner) rather than a claim about who commissioned them.
