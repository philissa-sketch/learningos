// ---------------------------------------------------------------------------
// QUESTION TYPES — a registry, so a new kind of question is one new entry.
//
// Each type answers three things: is this question written correctly
// (`problems`), what does it look like once it is ready to show (`prepare`),
// and was this answer right (`grade`). The screen asks the registry; it never
// switches on a type name itself.
//
//   choice    — pick one. Written in the fact-bank shape:
//                 { type: 'choice', id, prompt, correct, explanation,
//                   distractors: [{ text, feedback }, ...] }
//               Every wrong answer carries its own explanation of why it is
//               wrong. Choices are shuffled by the platform's own builder.
//
//   identify  — "here is a document: what are you looking at?" Same as choice,
//               plus `image` (a URL) and optional `caption`. Use blank or
//               sample forms only — never a real person's or client's papers.
//
//   written   — "here is the situation: what is actually needed?"
//                 { type: 'written', id, prompt, scenario?, modelAnswer,
//                   keyPoints: ['...', '...'] }
//               The learner writes an answer, then sees the model answer and
//               ticks the key points her answer covered. It counts as right
//               when the share ticked reaches the school's writtenPassShare.
//               Self-checked on purpose: there is nobody else to grade it, and
//               the key points make the check honest rather than a feeling.
// ---------------------------------------------------------------------------

import { buildFactBankQuestion } from '../../../engine/problemTemplates.js';

function choiceProblems(q) {
  const p = [];
  if (!q.prompt) p.push('has no prompt');
  if (!q.correct) p.push('has no correct answer');
  if (!Array.isArray(q.distractors) || q.distractors.length < 1) p.push('needs at least one wrong answer');
  else if (q.distractors.some((d) => !d || !d.text)) p.push('has a wrong answer with no text');
  else if (q.distractors.some((d) => !d.feedback)) p.push('has a wrong answer with no explanation of why it is wrong');
  if (!q.explanation) p.push('has no explanation');
  return p;
}

function prepareChoice(q) {
  const built = buildFactBankQuestion(q);
  return { ...built, id: q.id, kind: 'choice', image: q.image || null, caption: q.caption || null };
}

const gradeChoice = (prepared, answer) => answer === prepared.answer;

export const QUESTION_TYPES = Object.freeze({
  choice: { problems: choiceProblems, prepare: prepareChoice, grade: gradeChoice },

  identify: {
    problems: (q) => [...choiceProblems(q), ...(q.image ? [] : ['has no image to identify'])],
    prepare: prepareChoice,
    grade: gradeChoice
  },

  written: {
    problems: (q) => {
      const p = [];
      if (!q.prompt) p.push('has no prompt');
      if (!q.modelAnswer) p.push('has no model answer');
      if (!Array.isArray(q.keyPoints) || q.keyPoints.length < 1) p.push('needs at least one key point to check against');
      return p;
    },
    prepare: (q) => ({
      id: q.id,
      kind: 'written',
      prompt: q.prompt,
      scenario: q.scenario || null,
      modelAnswer: q.modelAnswer,
      keyPoints: [...q.keyPoints]
    }),
    /** `answer` is { text, covered: [indexes of key points ticked] }. */
    grade: (prepared, answer, settings) => {
      const covered = new Set((answer?.covered || []).filter((i) => i >= 0 && i < prepared.keyPoints.length));
      return covered.size / prepared.keyPoints.length >= (settings?.writtenPassShare ?? 0.75);
    }
  }
});

const typeOf = (q) => QUESTION_TYPES[q?.type || 'choice'];

/** Problems with one question, as sentences naming it. */
export function questionProblems(q, where = '') {
  const label = `${where}question "${q?.id || '?'}"`;
  if (!q || typeof q !== 'object') return [`${label} is not an object`];
  if (!q.id) return [`${label} has no id`];
  const type = typeOf(q);
  if (!type) return [`${label} has an unknown type "${q.type}"`];
  return type.problems(q).map((p) => `${label} ${p}`);
}

/** A question ready to show. Call once per showing — choices are reshuffled. */
export function prepareQuestion(q) {
  return typeOf(q).prepare(q);
}

/** Whether an answer to a prepared question was right. */
export function gradeAnswer(prepared, answer, settings) {
  const type = QUESTION_TYPES[prepared.kind];
  return Boolean(type && type.grade(prepared, answer, settings));
}
