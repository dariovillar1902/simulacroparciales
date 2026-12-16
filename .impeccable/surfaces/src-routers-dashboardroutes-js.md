---
version: 1
slug: "src-routers-dashboardroutes-js"
primary_target: "src/routers/DashboardRoutes.js"
related_targets: []
---

# Surface: Simulacro de Parcial (all exam routes)

Scope: the whole app shell and every exam screen (`/`, `/tdh/*`, `/hidraulica/final`, `/pyvn/*`, `/metalicas/final`, `/ferrocarriles/final`, `/ae2/final`, `/organizacion-obras/*`). Visitor mode: Operate (drill questions), with Read moments (revealed answers, worked solutions).

Audience and task: a civil engineering student drilling one exam's question bank before the exam, on a laptop or phone. Task: read the question, answer or reveal, self-grade, next. Constraints: all banks, scoring, routes, TTS player and copy meaning unchanged; react-bootstrap components stay.

Decided without the owner (unattended run); the roll's assignment was built. Challengers weighed: factory-records catalog (declined), streaming wall (declined), monochrome product marketing (declined), star atlas (declined), airport yellow wayfinding (competitive on clarity), exposure-record zone sheets (declined).

## Direction contract

THESIS: Every exam is a drawing sheet ("lámina") from the student's own drafting courses: diazo-blue ink on cool paper, line weight as hierarchy, and an IRAM title block that says which subject, exam and year you are in. It refuses the flashcard-app default of rainbow cards on a grey page and the gamified neon opposite.

OWN-WORLD: Cool paper ground (#f6f7fb) and a deep diazo-blue ink (#1f2557) for text, rules and the header band; one five-step ink ramp is the only tonal scale. Correction red (#b42318) and pass green (#1d6b45) carry state only. Barlow for body and controls, Barlow Semi Condensed caps for the title block, view titles and table heads; tabular figures. Three line weights: hairline 1px ramp-200, frame 1px ink, sheet 2px ink. Square-ish corners (3px). Raise (factory catalog): nothing labelled twice; the title block owns subject and exam, so section and card captions never repeat it. Raise (streaming wall): the question owns the contrast; scores and lists sit one step lighter. Raise (airport wayfinding): the year holding the current exam stays marked in the nav. Raise (exposure record): the ink ramp is the only tonal tokens. Raise (star atlas): line weight is a fixed hierarchy ramp, never decoration.

STORY: The student sees where they are (title block), reads one question in a framed panel, answers with standard buttons, sees the tally beside it, and moves on.

FIRST VIEWPORT: Ink header band: wordmark left, year dropdowns as standard toggles. Below, the title block spanning the content width: asignatura large left, cells for Examen and Año right. Then the first question panel and its score column; primary answer buttons inside the panel.

FORM: Lámina IRAM (technical drawing sheet with title block), candidate 7 of 7 on the grounded list; seed:d0c95e30ae36ec79.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
