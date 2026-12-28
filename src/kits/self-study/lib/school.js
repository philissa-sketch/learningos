// ---------------------------------------------------------------------------
// WHAT A SCHOOL HANDS THE KIT, AND THE CHECK THAT IT IS SOUND.
//
// A school built on the kit hands over one object:
//
//   {
//     name: 'What the school is called',
//     tagline: 'One line under the name (optional)',
//     subjects: [{ id, label }],
//     stages:   [{ id, label, blurb? }],       // the path, in real-life order
//     parts:    [{ id, label, blurb? }],       // optional: build the path from
//                                              // these instead (e.g. levels);
//                                              // then every lesson names a part
//     lessons:  [ lesson, ... ],
//     glossary: [ term, ... ],                  // see lib/glossary.js
//     settings: { ...overrides },               // see settings.js (optional)
//     today:    { minutes, focus?, mixed?, exam? }  // optional daily session; see lib/today.js
//   }
//
// A lesson:
//
//   {
//     id, title,
//     subject: 'subject id',
//     stage:   'stage id',
//     part:    'part id',                       // only when the school has parts
//     order:   1,                               // place within its part (or stage)
//     resources: [{ label, url }],              // optional "Read more" links
//     summary: 'One or two sentences.',
//     sections: [{ heading?, text }],           // the teaching, in plain text
//     terms:   ['term id', ...],                // glossary terms it uses
//     caseLink: 'A prompt that ties the lesson to the live case (optional)',
//     practice: [ question, ... ],              // unscored, feedback straight away
//     check:    [ question, ... ]               // scored, decides "passed"
//     bank:     [ question, ... ]               // optional: extra exam-style questions,
//                                              // used only by mixed review and the practice exam
//   }
//
// Questions: see lib/questions.js.
// ---------------------------------------------------------------------------

import { glossaryProblems } from './glossary.js';
import { questionProblems } from './questions.js';
import { settingsFor } from '../settings.js';
import { todayProblems } from './today.js';
import { mockProblems } from './mock.js';

/** Problems with a school, as sentences. Empty when it is sound. */
export function schoolProblems(school) {
  const problems = [];
  if (!school || typeof school !== 'object') return ['the school is not an object'];
  if (!school.name) problems.push('the school has no name');

  const subjectIds = new Set();
  for (const s of school.subjects || []) {
    if (!s?.id || !s?.label) problems.push('a subject needs an id and a label');
    else if (subjectIds.has(s.id)) problems.push(`two subjects share the id "${s.id}"`);
    else subjectIds.add(s.id);
  }

  const stageIds = new Set();
  for (const s of school.stages || []) {
    if (!s?.id || !s?.label) problems.push('a stage needs an id and a label');
    else if (stageIds.has(s.id)) problems.push(`two stages share the id "${s.id}"`);
    else stageIds.add(s.id);
  }

  const partIds = new Set();
  for (const s of school.parts || []) {
    if (!s?.id || !s?.label) problems.push('a part needs an id and a label');
    else if (partIds.has(s.id)) problems.push(`two parts share the id "${s.id}"`);
    else partIds.add(s.id);
  }

  problems.push(...glossaryProblems(school.glossary || []));
  const termIds = new Set((school.glossary || []).map((t) => t?.id));

  const lessonIds = new Set();
  const questionIds = new Set();
  for (const l of school.lessons || []) {
    if (!l?.id) { problems.push('a lesson has no id'); continue; }
    if (lessonIds.has(l.id)) problems.push(`two lessons share the id "${l.id}"`);
    lessonIds.add(l.id);
    if (!l.title) problems.push(`lesson "${l.id}" has no title`);
    if (!subjectIds.has(l.subject)) problems.push(`lesson "${l.id}" names subject "${l.subject}", which the school does not have`);
    if (!stageIds.has(l.stage)) problems.push(`lesson "${l.id}" names stage "${l.stage}", which is not on the path`);
    if (partIds.size && !partIds.has(l.part)) problems.push(`lesson "${l.id}" names part "${l.part}", which the school does not have`);
    for (const r of l.resources || []) {
      if (!r?.label || !/^https?:\/\//.test(r?.url || '')) problems.push(`lesson "${l.id}" has a resource without a label or a web address`);
    }
    for (const t of l.terms || []) {
      if (!termIds.has(t)) problems.push(`lesson "${l.id}" uses term "${t}", which is not in the glossary`);
    }
    if (!(l.check || []).length) problems.push(`lesson "${l.id}" has no check questions, so it can never be passed`);
    for (const q of [...(l.practice || []), ...(l.check || []), ...(l.bank || [])]) {
      problems.push(...questionProblems(q, `lesson "${l.id}" `));
      if (q?.id) {
        if (questionIds.has(q.id)) problems.push(`question id "${q.id}" is used twice — review history would mix them`);
        questionIds.add(q.id);
      }
    }
  }

  problems.push(...todayProblems(school.today, school));
  problems.push(...mockProblems(school.mock, school));
  problems.push(...settingsFor(school.settings).problems.map((p) => `settings: ${p}`));
  return problems;
}
