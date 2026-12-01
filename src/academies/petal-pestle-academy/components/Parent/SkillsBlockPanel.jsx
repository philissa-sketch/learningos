// ---------------------------------------------------------------------------
// SKILLS BLOCK PROGRESS — the Grown-Up Corner's one window into a practice
// block that otherwise leaves no mark anywhere a grown-up looks. Added
// Nov 30 2026.
//
// ---- WHY THIS PANEL EXISTS AT ALL ----
//
// Nothing the Skills Block does lands in the Gradebook, on purpose — see
// lib/skillsBlock.js's header. That is correct for Azianna's record and
// would be a blind spot for Gigi: a block that ran every day for a month
// with no trace anywhere a grown-up looks is a block a grown-up cannot tell
// apart from one that was never opened. This panel is that trace, read from
// the same small state the block itself writes (skillsBlockState), never
// from attempts or reviewItems.
//
// ---- WHAT IT DOES NOT SHOW, AND WHY ----
//
// No score, no percentage, no "X of Y right". §9's rule for the warm-up
// applies here with the same force: the moment this panel turns into a
// report card, the Skills Block becomes a test she sits every day it runs.
// What it shows instead is the one thing worth a grown-up's attention — her
// current adaptive math tier, and whether today's session has run — because
// those are the two facts a grown-up would otherwise have no way to know.
// ---------------------------------------------------------------------------

import { useAppStore } from '../../store/useAppStore.js';
import { MATH_TIER_LABELS, MATH_TIER_COUNT, skillsBlockPlanForDay } from '../../lib/skillsBlock.js';

const card = 'panel px-5 py-5';

export function SkillsBlockPanel() {
  const state = useAppStore((s) => s.skillsBlockState);
  const doneToday = useAppStore((s) => s.skillsBlockDoneToday());
  const plan = skillsBlockPlanForDay(new Date());

  const tier = state?.mathTier || 1;
  const lastDay = state?.lastSkillsDay || null;

  return (
    <div className="space-y-5">
      <section className={card}>
        <h2 className="font-display text-lg text-ink-900">Skills Block</h2>
        <p className="mt-1 text-sm text-ink-700">
          A short daily practice block — Math Fluency, Reading &amp; Writing Foundations, and a Missed-Questions
          Review round. It is not a test: nothing here is graded, and none of it appears in the Gradebook.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-petal border-2 border-cream-300 bg-cream-100 px-4 py-3">
            <p className="label-caps">Math Fluency — current level</p>
            <p className="mt-1 font-display text-xl text-ink-900">
              Tier {tier} of {MATH_TIER_COUNT}
            </p>
            <p className="mt-1 text-xs text-ink-700">{MATH_TIER_LABELS[tier]}</p>
          </div>
          <div className="rounded-petal border-2 border-cream-300 bg-cream-100 px-4 py-3">
            <p className="label-caps">Today's session</p>
            <p className="mt-1 font-display text-xl text-ink-900">{doneToday ? 'Done' : 'Not yet'}</p>
            <p className="mt-1 text-xs text-ink-700">
              {lastDay ? `Last run: ${lastDay}` : 'Hasn’t run yet'}
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs text-ink-500">
          Today's plan: {plan.math} math facts, {plan.wordUnscramble + plan.sentenceFix} reading &amp; writing
          items, and up to {plan.review} review questions pulled from what she has already learned.
        </p>

        <p className="mt-3 text-xs text-ink-500">
          The math tier moves on its own — up after three right answers in a row, back down after two wrong —
          so it is a read on where her fluency practice sits today, not a grade and not a goal to push toward.
        </p>
      </section>
    </div>
  );
}
