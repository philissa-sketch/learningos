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
//
// ---- THE ONE EXCEPTION: FRIDAY CHECK-INS (Dec 4 2026) ----
//
// The Friday Skills Check-In exists to answer "is the practice working?", and
// that question cannot be answered without numbers. So check-ins — and only
// check-ins — are shown as right-out-of-total per track, with the math tier
// she started and ended on beside them (a harder tier lowers accuracy, so
// accuracy alone would hide progress). They are still not grades: nothing
// here reaches the Gradebook, and she never sees this table.
// ---------------------------------------------------------------------------

import { useAppStore } from '../../store/useAppStore.js';
import { MATH_TIER_LABELS, MATH_TIER_COUNT, skillsBlockPlanForDay } from '../../lib/skillsBlock.js';

const card = 'panel px-5 py-5';

function Score({ part }) {
  if (!part || !part.total) return <span className="text-ink-500">—</span>;
  return (
    <span className="tnum">
      {part.right}/{part.total}
    </span>
  );
}

/** Up, down or level, comparing this check-in's share right to the one before. */
function trend(now, before) {
  if (!now?.total || !before?.total) return '';
  const a = now.right / now.total;
  const b = before.right / before.total;
  if (a > b + 0.05) return ' ↑';
  if (a < b - 0.05) return ' ↓';
  return ' →';
}

export function SkillsBlockPanel() {
  const state = useAppStore((s) => s.skillsBlockState);
  const doneToday = useAppStore((s) => s.skillsBlockDoneToday());
  const plan = skillsBlockPlanForDay(new Date());

  const tier = state?.mathTier || 1;
  const lastDay = state?.lastSkillsDay || null;
  const checkIns = state?.checkIns || [];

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
          {plan.kind === 'checkIn' ? 'Today is the Friday check-in: ' : "Today's plan: "}
          {plan.math} math facts, {plan.wordUnscramble + plan.sentenceFix} reading &amp; writing
          items, and up to {plan.review} review questions pulled from what she has already learned.
          {plan.parts &&
            ` In three parts: Math Fluency ${plan.parts.math} min, Reading & Writing Foundations ${plan.parts.reading} min, Missed-Questions Review ${plan.parts.review} min.`}
        </p>
        <p className="mt-2 text-xs text-ink-500">
          The week: 80 minutes in three parts Monday and Wednesday, a 15-minute blended session Tuesday and Thursday,
          and a short check-in on Friday.
        </p>

        <p className="mt-3 text-xs text-ink-500">
          The math tier moves on its own — up after three right answers in a row, back down after two wrong —
          so it is a read on where her fluency practice sits today, not a grade and not a goal to push toward.
        </p>
      </section>

      <section className={card}>
        <h2 className="font-display text-lg text-ink-900">Friday check-ins</h2>
        <p className="mt-1 text-sm text-ink-700">
          A short check every Friday on the same three skills, kept so you can see whether the practice is
          working. Not a grade — none of this reaches the Gradebook, and she does not see this table.
        </p>
        {checkIns.length === 0 ? (
          <p className="mt-3 text-xs text-ink-500">No check-ins yet. The first one runs on Friday.</p>
        ) : (
          <table className="mt-3 w-full text-left text-xs text-ink-700">
            <thead>
              <tr className="label-caps">
                <th className="py-1 pr-2">Friday</th>
                <th className="py-1 pr-2">Math tier</th>
                <th className="py-1 pr-2">Math</th>
                <th className="py-1 pr-2">Reading &amp; Writing</th>
                <th className="py-1">Review</th>
              </tr>
            </thead>
            <tbody>
              {checkIns.map((c, idx) => {
                const prev = checkIns[idx + 1];
                return (
                  <tr key={c.dayKey} className="border-t border-cream-300">
                    <td className="py-1.5 pr-2 tnum">{c.dayKey}</td>
                    <td className="py-1.5 pr-2 tnum">
                      {c.mathTierStart === c.mathTierEnd ? c.mathTierEnd : `${c.mathTierStart} → ${c.mathTierEnd}`}
                    </td>
                    <td className="py-1.5 pr-2">
                      <Score part={c.math} />
                      {trend(c.math, prev?.math)}
                    </td>
                    <td className="py-1.5 pr-2">
                      <Score part={c.reading} />
                      {trend(c.reading, prev?.reading)}
                    </td>
                    <td className="py-1.5">
                      <Score part={c.review} />
                      {trend(c.review, prev?.review)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
        <p className="mt-3 text-xs text-ink-500">
          ↑ / ↓ compare with the Friday before. Read the math column with the tier beside it: a lower score at a
          higher tier can still be progress.
        </p>
      </section>
    </div>
  );
}
