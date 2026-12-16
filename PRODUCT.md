# Product

<!-- impeccable:product-schema 1 -->

> Written without a live interview (the owner could not be asked during this run). Facts read from the repository are stated plainly; anything marked [inferred] is a hypothesis to confirm.

## Platform

web

## Users

Civil engineering students preparing partial exams ("parciales"), colloquia and finals for specific courses of the degree, organised by year of study (1° to 5° Año). [inferred] The core audience is the owner and classmates at an Argentine engineering faculty, studying alone in short, repeated sessions on a laptop or a phone in the days before an exam.

## Product Purpose

A self-quiz drill for specific university courses. It draws random questions from course question banks and lets the student answer, reveal the answer, and keep score, so the bank can be worked through until it is mastered. Success is a student who has seen every question of a bank and knows which ones still fail.

## Positioning

The banks are the course's own exam material, transcribed per subject and per exam (1° Parcial, 2° Parcial, Coloquio, Final - Teoría, Final - Práctica), not generic flashcards. A neighbouring flashcard app cannot copy that content.

## Operating Context

- Navigation is by year of study, then subject, then exam. Years 1, 2 and 4 currently have no exams.
- Subjects and routes: Tecnología del Hormigón (`/tdh/1P`, `/tdh/2P`, `/tdh/Coloquio`), Hidráulica General y Aplicada (`/hidraulica/final`), Puertos y Vías Navegables (`/pyvn/1P`, `/pyvn/2P`, `/pyvn/final`), Construcciones Metálicas y de Madera (`/metalicas/final`), Ferrocarriles (`/ferrocarriles/final`), Análisis Estructural 2 (`/ae2/final`), Organización y Conducción de Obras (`/organizacion-obras/final-teoria`, `/organizacion-obras/final-practica`). `/` shows Tecnología del Hormigón 1° Parcial.
- Question formats: true/false with automatic scoring and a list of failed questions; open questions with "Mostrar respuesta" and self-grading (Correcta / Incorrecta / Siguiente pregunta) with per-unit tallies and a unit filter; spaced-review mode (Repasar / Dominada) with a progress bar and a text-to-speech player (es-ES) that reads questions and answers aloud; a numeric concrete-mix exercise (pastón) checked field by field; practical exercises with a revealable worked solution.
- Feedback after an answer is a short timed SweetAlert2 dialog.

## Capabilities and Constraints

- Create React App (react-scripts 5), React 18, react-router 6, react-bootstrap 2 with Bootstrap 5.1 loaded from a CDN, Sass, SweetAlert2, Font Awesome.
- All question content lives in `src/data/*.json`; content, scoring and routes must not change in a visual pass.
- Progress is in memory per session (plus the selected units in `localStorage` for some screens).
- Spanish only (`es`).

## Brand Commitments

None recorded. The product has no logo or name beyond the page title "Simulacro de Parcial". [inferred]

## Evidence on Hand

Real question banks in `src/data/`. No users, statistics, testimonials or institutional endorsement exist; do not invent any, and do not name a specific university.

## Product Principles

1. The question is the screen: everything else is secondary to reading and answering it.
2. Fast loops: answer, see the result, next question, with no friction between attempts.
3. Honest score: the student always knows how many answered, how many failed, and which.
4. Course-shaped navigation: year, subject, exam, as the student thinks about the degree.

## Accessibility & Inclusion

Long study sessions, often on a phone: readable question text, large touch targets, keyboard use on desktop, and no meaning carried by colour alone (correct/incorrect also carry an icon or word). [inferred]
