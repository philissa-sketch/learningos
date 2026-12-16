# The self-study kit

Screens and rules shared by every school built for an adult learning on their
own. A school built on the kit is a folder under `src/academies/` that holds
**only its content** and hands it to the kit.

## What the kit gives a school

| Screen | What it does |
|---|---|
| **Path** | Lessons ordered along the school's own stages — or, if the school declares `parts` (for example levels), by part, with the stage shown beside each lesson. Never by calendar. Suggests the next lesson; never locks ahead unless the school asks (`lockAhead`). Says "welcome back" after a long gap. |
| **Lesson** | Read → practice (feedback straight away, not scored) → check (scored, answers at the end) → results. Missed check questions come back in review the next day. |
| **Read more** | Each lesson's official links, plus links the learner adds herself (a video, an article), kept in this browser. All open in a new tab. |
| **Review** | Spaced review, most overdue first, capped per session (`reviewPerSession`). Nothing expires; after weeks away it is one ordinary session. |
| **Glossary** | Search by term, other name, abbreviation or any word in the meaning. Each term carries its meaning, where it shows up in the software, and why it matters to the money. |
| **Case notebook** | Dated notes on a live, real case, filed by stage. Stored **only in this browser** — never in the project files. |
| **Back up my records** | Downloads every record of this school as one file. |

## Question types

`choice`, `identify` (a document image + choices) and `written` (a situation,
a model answer, and key points the learner ticks honestly). See
`lib/questions.js`. A new type is one new entry in `QUESTION_TYPES`.

## Building a new school on the kit

1. Copy an existing kit school folder (for example
   `src/academies/contractor-services/`) to `src/academies/<new-id>/`.
   In its `db/db.js`, give `OWN_DB_PREFIX` a new, unique value.
2. Edit its `school/` files: name, subjects, stages, lessons, glossary,
   settings.
3. Run `node scripts/verify-self-study.mjs` — it checks every kit school's
   files and names each problem in a sentence.
4. Create the Academy at the front door and choose the new folder as its
   curriculum.

## Rules

- **The kit names no school and no subject.** Content belongs in a school's
  folder. The kit is shared by all of them.
- **The kit never touches the platform's shared files** (`src/engine`,
  `src/db/db.js`, `src/content/`). Each school opens its own database from
  its own `db/db.js` (the platform's rule for a school with its own records);
  the kit supplies the tables and helpers in `records.js`.
- **Settings are numbers in a school's own folder** (`settings.js` lists them
  all), never numbers typed into a screen.
