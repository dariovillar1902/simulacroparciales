---
name: Lámina
description: Each exam is a technical drawing sheet in diazo-blue ink, with an IRAM-style title block.
mode: operate
---

# Design: Lámina

Every exam screen is a drawing sheet ("lámina") from the student's own drafting courses: diazo-blue ink on cool paper, line weight as hierarchy, and a title block ("rótulo") that names the subject, the exam and the year. Bootstrap 5 (CDN) and react-bootstrap stay as the component layer; `src/styles/styles.scss` themes them. Decided without the owner in an unattended run; see `.impeccable/surfaces/src-routers-dashboardroutes-js.md` for the direction contract.

## Colour

Strategy: restrained, with a committed ink shell. One ink ramp is the only tonal scale.

| Token | Value | Use |
|---|---|---|
| `--tinta-50` / `--papel` | #f6f7fb | page ground (paper) |
| `--tinta-100` | #e6e9f4 | hover, table heads, open accordion |
| `--tinta-200` | #c9cfe6 | hairlines, focus halo, selection |
| `--tinta-400` | #6f78ae | input borders, player outlines |
| `--tinta-600` | #3a4389 | frames, labels, placeholders, focus ring |
| `--tinta-800` | #1f2557 | header band, primary buttons, sheet frame |
| `--tinta-900` | #141838 | body text |
| `--papel-panel` | #ffffff | question panels, title block |
| `--verde-aprobado` | #1d6b45 | Verdadero / Correcta / Dominada, correct answers |
| `--rojo-correccion` | #b42318 | Falso / Incorrecta / Repasar, wrong answers (the professor's red pen) |

State colour is never alone: buttons carry words, score markers carry icons.

## Type

- Barlow 400–700 for body, controls and questions (Google Fonts, `public/index.html`).
- Barlow Semi Condensed 500–700, uppercase, tracked 0.04–0.08em, for the title block, view titles, table heads, card captions and menu headers: the drawing's lettering.
- Tabular figures everywhere (`font-variant-numeric: tabular-nums` on body).
- Scale: 0.75 (rótulo labels) · 0.875 · 1 (body) · 1.0625 (h5 / scores) · 1.25 (view titles, questions in cards) · 1.375 (player question) · 1.75rem (subject in the title block). Fixed rem, no fluid type.

## Line weights

Hierarchy is drawn, not shaded:

- hairline `1px --tinta-200`: separators, accordion and table cell rules;
- frame `1px --tinta-600`: question panels, inputs' focus, title block inner cells;
- sheet `2px --tinta-800`: title block, player card, alerts.
- View titles (`.titulo-vista`) are underlined with a 3px double rule, as on a drawing.

Corners are 3px (`--radio`). Shadows are minimal (`0 1px 2px` on panels; a soft offset shadow on dropdown menus only).

## Components

- **Header (`NavBar.js`)**: ink band, wordmark "Simulacro de Parcial" left (links to `/`), five year dropdowns built from `src/data/examenes.js`. The year that holds the current exam keeps a light frame (`.anio-actual`). Empty years show "Todavía no hay exámenes de este año." Skip link to `#contenido`.
- **Title block (`Rotulo.js`)**: subject as the page `h1` in condensed caps; Examen and Año as a `dl` of cells. Stacks to one column under 576px. Screens no longer repeat the subject or exam in their own headings.
- **Question panel**: Bootstrap `.card` without colour variants: white, 1px ink frame, caption header in condensed caps, question as `.card-title` (1.25rem, 600, max 70ch).
- **Buttons**: primary = ink fill; success/danger = green/red fill for answers and self-grading; secondary/info/outline = white with ink frame. Minimum height 44px.
- **Scores and lists**: accordions with hairline frames; the score column sits one step quieter than the question.
- **Audio review player (AE2, Organización de Obras)**: ink band, outlined round controls with aria-labels, paper play button; progress bar is a 6px ink bar on `--tinta-100`. Self-grading uses Font Awesome icons (no emoji).
- **Alerts**: SweetAlert2 restyled with the sheet frame and ink title.

## Motion

One authored moment: the revealed answer (`.answer-text`) is drawn left to right with a `clip-path` wipe, 320ms, expo-out. Everything else is a 150ms colour transition. `prefers-reduced-motion` removes both.

## Layout

Bootstrap container and grid. Page = header, title block, then the screen's own grid. Score accordions in the Puertos/Hidráulica screens sit in an auto-fit grid (`.marcadores`) so they never overflow on phones. EjercicioHF answer rows wrap: label on its own line, input and check button below.
