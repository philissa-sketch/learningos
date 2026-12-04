// ---------------------------------------------------------------------------
// THE SKILLS BLOCK — Math Fluency, then Reading & Writing Foundations, then
// Missed-Questions Review. Added Nov 30 2026.
//
// ---- ONE STEP AT A TIME, NO MENU ----
//
// Azianna's own rule, recorded before this screen existed: she wants to be
// prompted one thing at a time, never handed a choice of what to do next.
// So this screen is a straight line — intro → math → reading & writing →
// review → done — and there is no control anywhere on it that lets her pick
// a track or skip ahead. `stage` only ever moves forward.
//
// ---- FILL-IN, NOT MULTIPLE CHOICE, AND NO READ-ALOUD ----
//
// Every question on this screen is typed, never tapped from a list of four —
// the Nov 30 2026 approval's rule for Math Fluency, carried through to
// Reading & Writing Foundations too (lib/skillsBlock.js's header explains
// why). There is no speaker icon anywhere on this screen, on purpose: §38
// would call reading these back to her the same mistake v3.80 fixed
// everywhere else, aimed at the one practice this app has that is actually
// about decoding and writing without help.
//
// ---- UNTIMED, AND NOTHING HERE IS A SCORE ----
//
// No clock, no running tally shown as a grade. Feedback is immediate on
// every item (unlike a scored test, where it waits for the end) because
// nothing here measures anything — it is the warm-up's rule, carried over
// whole: practice with delayed feedback rehearses the mistake.
// ---------------------------------------------------------------------------

import { useMemo, useState } from 'react';
import { useAppStore } from '../../store/useAppStore.js';
import { wordListFor } from '../../lib/wordStudy.js';
import { bankItemById } from '../../data/assessments/appBank.js';
import { presentQuestion } from '../../lib/assessmentEngine.js';
import { dayKeyOf } from '../../lib/reviewQueue.js';
import {
  skillsBlockPlanForDay,
  generateMathItem,
  gradeMathAnswer,
  applyMathOutcome,
  buildWordUnscramble,
  gradeWordUnscramble,
  pickSentenceFix,
  gradeSentenceFix,
  MATH_TIER_LABELS
} from '../../lib/skillsBlock.js';

export function SkillsBlockView({ onExit }) {
  const skillsBlockState = useAppStore((s) => s.skillsBlockState);
  const lessonReads = useAppStore((s) => s.lessonReads);
  const spellingResults = useAppStore((s) => s.spellingResults);
  const skillsReviewPool = useAppStore((s) => s.skillsReviewPool);
  const reviewItems = useAppStore((s) => s.reviewItems);
  const recordSkillsBlockSession = useAppStore((s) => s.recordSkillsBlockSession);

  const lessonsRead = useMemo(() => Object.keys(lessonReads || {}), [lessonReads]);
  const dayKey = useMemo(() => dayKeyOf(), []);
  const plan = useMemo(() => skillsBlockPlanForDay(new Date()), []);

  // ---- READING & WRITING material, built once, same list her spelling test uses ----
  const spellingPlan = useMemo(
    () => wordListFor(lessonsRead, spellingResults),
    [lessonsRead, spellingResults]
  );
  const wordUnscramble = useMemo(
    () => buildWordUnscramble(spellingPlan.list, plan.wordUnscramble, `${dayKey}|wu`),
    [spellingPlan, plan.wordUnscramble, dayKey]
  );
  const sentenceFix = useMemo(
    () => pickSentenceFix(plan.sentenceFix, `${dayKey}|sf`, skillsBlockState?.recentSentenceFixIds || []),
    [plan.sentenceFix, dayKey, skillsBlockState]
  );
  const readingItems = useMemo(() => [...wordUnscramble, ...sentenceFix], [wordUnscramble, sentenceFix]);

  // ---- MISSED-QUESTIONS REVIEW, from the real spaced-review queue ----
  const reviewIds = useMemo(
    () => skillsReviewPool(plan.review),
    // reviewItems is read so this recomputes if her boxes move elsewhere
    // (e.g. this morning's warm-up) before she opens the Skills Block.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [plan.review, dayKey, reviewItems]
  );

  const [stage, setStage] = useState('intro');
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState('');
  const [settled, setSettled] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(null);
  const [saving, setSaving] = useState(false);

  // Per-track results, accumulated as she goes. mathState moves LIVE within
  // this session (applyMathOutcome after every answer) so a run of three
  // right in a row visibly moves her up before this set of items has ended —
  // not just the next time she opens the Skills Block. recordSkillsBlockSession
  // independently folds the same mathOutcomes over the same starting state
  // when the session is saved, so the two can never disagree about where she
  // lands; this is only what the SCREEN uses to pick the next question.
  const [mathState, setMathState] = useState(() => ({
    tier: skillsBlockState?.mathTier || 1,
    correctStreak: skillsBlockState?.mathCorrectStreak || 0,
    wrongStreak: skillsBlockState?.mathWrongStreak || 0
  }));
  const [mathOutcomes, setMathOutcomes] = useState([]);
  const [readingOutcomes, setReadingOutcomes] = useState([]);
  const [mathItem, setMathItem] = useState(null);

  // Dec 4 2026. Friday is the check-in; Monday/Wednesday is the 80-minute
  // version in three parts. Both are still one straight line with no menu —
  // the part label only tells her where she is in it.
  const isCheckIn = plan.kind === 'checkIn';
  const parts = plan.parts || null;
  const partLabel = (n, name, minutes) => (parts ? `Part ${n} of 3 · ${name} · about ${minutes} min` : name);
  const [reviewResults, setReviewResults] = useState([]);
  const [reviewQ, setReviewQ] = useState(null);
  const [reviewPicked, setReviewPicked] = useState(null);

  function startMath() {
    setMathItem(generateMathItem(mathState.tier, `${dayKey}|skillsMath|0`));
    setI(0);
    setStage('math');
  }

  function submitMath() {
    if (settled) return;
    const correct = gradeMathAnswer(mathItem, typed);
    setLastCorrect(correct);
    setSettled(true);
    setMathOutcomes((o) => [...o, correct]);
    setMathState((st) => applyMathOutcome(st, correct));
  }

  function afterMath() {
    const willContinue = i + 1 < plan.math;
    setTyped('');
    setSettled(false);
    setLastCorrect(null);
    if (willContinue) {
      const nextIndex = i + 1;
      setI(nextIndex);
      setMathItem(generateMathItem(mathState.tier, `${dayKey}|skillsMath|${nextIndex}`));
    } else {
      setI(0);
      setStage('reading');
    }
  }

  function submitReading() {
    if (settled) return;
    const item = readingItems[i];
    const correct = item.scrambled
      ? gradeWordUnscramble(item, typed)
      : gradeSentenceFix(item, typed);
    setLastCorrect(correct);
    setSettled(true);
    setReadingOutcomes((o) => [...o, correct]);
  }

  function afterReading() {
    setTyped('');
    setSettled(false);
    setLastCorrect(null);
    if (i + 1 < readingItems.length) {
      setI(i + 1);
    } else {
      setI(0);
      if (reviewIds.length) {
        const q = presentQuestion(bankItemById(reviewIds[0]), `${dayKey}|skillsReview`);
        setReviewQ(q);
        setStage('review');
      } else {
        finish();
      }
    }
  }

  function answerReview(choice) {
    if (reviewPicked !== null) return;
    setReviewPicked(choice);
    const correct = choice === reviewQ.answer;
    setReviewResults((r) => [...r, { questionId: reviewQ.id, correct, chosen: choice }]);
  }

  function afterReview() {
    setReviewPicked(null);
    if (i + 1 < reviewIds.length) {
      const nextIndex = i + 1;
      setI(nextIndex);
      setReviewQ(presentQuestion(bankItemById(reviewIds[nextIndex]), `${dayKey}|skillsReview`));
    } else {
      finish();
    }
  }

  async function finish() {
    if (saving) return;
    setSaving(true);
    await recordSkillsBlockSession({
      mathOutcomes,
      sentenceFixIds: sentenceFix.map((x) => x.id),
      reviewResults,
      checkIn: isCheckIn,
      readingOutcomes
    });
    setSaving(false);
    setStage('done');
  }

  // ---- intro ----------------------------------------------------------------

  if (stage === 'intro') {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <p className="label-caps">{isCheckIn ? 'Friday Skills Check-In' : 'Skills Block'}</p>
        <h1 className="mt-1 font-display text-2xl text-ink-900">
          {isCheckIn ? 'How is your practice going?' : parts ? 'Skills practice — three parts' : 'Quick practice'}
        </h1>
        <p className="mt-3 text-sm text-ink-700">
          {isCheckIn
            ? 'A short check of the same three things you practice: math facts, reading and writing, and review. It is not graded — it just shows how much you are growing.'
            : parts
              ? `Part 1 is math facts (about ${parts.math} min), Part 2 is reading and writing (about ${parts.reading} min), Part 3 is review (about ${parts.review} min). No clock — take your time. Nothing here is graded.`
              : 'Math, then some reading and writing, then a short review. Not a test — nothing here is graded.'}
        </p>
        <p className="mt-2 text-xs text-ink-500">
          {MATH_TIER_LABELS[mathState.tier]} today.
        </p>
        <button
          type="button"
          onClick={startMath}
          className="mt-5 w-full rounded-full bg-blush-500 px-5 py-2.5 text-sm font-700 text-white hover:bg-blush-700"
        >
          Start →
        </button>
        <button type="button" onClick={onExit} className="mt-3 text-xs font-700 text-lavender-700">
          ← Back
        </button>
      </main>
    );
  }

  // ---- math fluency -----------------------------------------------------------

  if (stage === 'math' && mathItem) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <p className="label-caps">{partLabel(1, 'Math Fluency', parts?.math)} · {i + 1} of {plan.math}</p>
        <div className="mt-4 rounded-petal border-2 border-lavender-300 bg-white px-5 py-6 text-center shadow-petal">
          <p className="font-display text-4xl text-ink-900">{mathItem.prompt} = ?</p>
          <input
            type="text"
            inputMode="numeric"
            autoFocus
            value={typed}
            disabled={settled}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') (settled ? afterMath() : submitMath()); }}
            className="mt-4 w-32 rounded-xl border-2 border-cream-300 px-3 py-2 text-center text-2xl font-700 text-ink-900 focus:border-lavender-500"
          />
          {settled && (
            <p className={`mt-3 text-sm font-700 ${lastCorrect ? 'text-sage-700' : 'text-clay-700'}`}>
              {lastCorrect ? 'Right!' : `The answer is ${mathItem.answer}.`}
            </p>
          )}
          <button
            type="button"
            onClick={settled ? afterMath : submitMath}
            className="mt-4 w-full rounded-full bg-blush-500 px-5 py-2 text-sm font-700 text-white hover:bg-blush-700"
          >
            {settled ? (i + 1 < plan.math ? 'Next →' : 'Keep going →') : 'Check'}
          </button>
        </div>
      </main>
    );
  }

  // ---- reading & writing foundations ------------------------------------------

  if (stage === 'reading' && readingItems[i]) {
    const item = readingItems[i];
    const isUnscramble = Boolean(item.scrambled);
    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <p className="label-caps">{partLabel(2, 'Reading & Writing', parts?.reading)} · {i + 1} of {readingItems.length}</p>
        <div className="mt-4 rounded-petal border-2 border-lavender-300 bg-white px-5 py-6 shadow-petal">
          {isUnscramble ? (
            <>
              <p className="text-sm text-ink-700">Unscramble the word:</p>
              <p className="mt-2 font-display text-3xl tracking-widest text-ink-900">{item.scrambled.toUpperCase()}</p>
            </>
          ) : (
            <p className="font-display text-lg leading-snug text-ink-900">
              {item.blankBefore}
              <span className="inline-block min-w-[3.5rem] border-b-2 border-ink-500">&nbsp;</span>
              {item.blankAfter}
            </p>
          )}
          <input
            type="text"
            autoFocus
            value={typed}
            disabled={settled}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') (settled ? afterReading() : submitReading()); }}
            className="mt-4 w-full rounded-xl border-2 border-cream-300 px-3 py-2 text-lg font-700 text-ink-900 focus:border-lavender-500"
          />
          {settled && (
            <p className={`mt-3 rounded-xl px-3.5 py-2.5 text-sm ${lastCorrect ? 'bg-sage-300/25 text-ink-900' : 'bg-gold-300/25 text-ink-900'}`}>
              {lastCorrect ? (
                <span className="font-700">Right!</span>
              ) : (
                <>
                  <span className="font-700">{isUnscramble ? item.word : item.answer}</span>
                  {item.why ? ` — ${item.why}` : ''}
                </>
              )}
            </p>
          )}
          <button
            type="button"
            onClick={settled ? afterReading : submitReading}
            className="mt-4 w-full rounded-full bg-blush-500 px-5 py-2 text-sm font-700 text-white hover:bg-blush-700"
          >
            {settled ? (i + 1 < readingItems.length ? 'Next →' : 'Keep going →') : 'Check'}
          </button>
        </div>
      </main>
    );
  }

  // ---- missed-questions review -------------------------------------------------

  if (stage === 'review' && reviewQ) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <p className="label-caps">{partLabel(3, 'Review', parts?.review)} · {i + 1} of {reviewIds.length}</p>
        <div className="mt-4 rounded-petal border-2 border-lavender-300 bg-white px-5 py-6 shadow-petal">
          <p className="font-display text-base leading-snug text-ink-900">{reviewQ.prompt}</p>
          <div className="mt-3 space-y-2">
            {reviewQ.choices.map((choice, ci) => {
              const isAnswer = reviewPicked !== null && ci === reviewQ.answer;
              const isWrongPick = reviewPicked === ci && ci !== reviewQ.answer;
              let cls = 'border-cream-300 bg-white hover:border-lavender-500';
              if (isAnswer) cls = 'border-sage-500 bg-sage-300/40';
              else if (isWrongPick) cls = 'border-clay-500 bg-clay-500/10';
              else if (reviewPicked !== null) cls = 'border-cream-300 bg-white opacity-60';
              return (
                <button
                  key={ci}
                  type="button"
                  disabled={reviewPicked !== null}
                  onClick={() => answerReview(ci)}
                  className={`flex w-full items-start gap-2.5 rounded-xl border-2 px-3.5 py-2.5 text-left text-sm ${cls}`}
                >
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-cream-200 text-[0.65rem] font-700 text-ink-700">
                    {String.fromCharCode(65 + ci)}
                  </span>
                  <span className="text-ink-900">{choice}</span>
                </button>
              );
            })}
          </div>
          {reviewPicked !== null && (
            <>
              <p className="mt-3 rounded-xl bg-cream-100 px-3.5 py-2.5 text-sm text-ink-900">
                <span className="font-700">{reviewQ.choices[reviewQ.answer]}</span> — {reviewQ.why}
              </p>
              <button
                type="button"
                onClick={afterReview}
                className="mt-3 w-full rounded-full bg-blush-500 px-5 py-2 text-sm font-700 text-white hover:bg-blush-700"
              >
                {i + 1 < reviewIds.length ? 'Next →' : 'Finish'}
              </button>
            </>
          )}
        </div>
      </main>
    );
  }

  // ---- done ----------------------------------------------------------------

  if (stage === 'done') {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="font-display text-2xl text-ink-900">Nice work 🌱</h1>
        <p className="mt-2 text-sm text-ink-700">
          {isCheckIn ? 'Check-in done. A grown-up can see how you are growing week by week.' : 'Skills Block done for today.'}
        </p>
        <button
          type="button"
          onClick={onExit}
          className="mt-5 w-full rounded-full bg-blush-500 px-5 py-2.5 text-sm font-700 text-white hover:bg-blush-700"
        >
          Back to Today
        </button>
      </main>
    );
  }

  // ---- a stage with nothing to show yet (loading, or saving at the end) ----
  //
  // This never happens in the ordinary run of the five stages above — it is
  // only the brief instant between pressing the last "Finish"/"Keep going"
  // and `recordSkillsBlockSession` resolving. Rendering nothing rather than
  // calling an action here matters: a side effect belongs in a handler, not
  // in render, and check-skills-block's self-test asserts this screen never
  // triggers a second save on a re-render.
  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <p className="text-sm text-ink-700">One moment…</p>
    </main>
  );
}
