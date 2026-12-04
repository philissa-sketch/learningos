import { useAppStore } from '../../store/useAppStore.js';
import { MarigoldMessage } from '../Mentor/MarigoldMessage.jsx';
import { dayRecap } from '../../lib/dayRecap.js';
import { resolveRewards } from '../../data/rewards/seedRewards.js';
import { lessonById } from '../../data/lessons/appCourses.js';

/**
 * The end-of-day recap (Dec 4 2026), shown on Today once the school day is
 * over — in the place "School is finished for today" used to stand alone.
 *
 * Everything it says comes from lib/dayRecap.js. The reward it names comes
 * from the LIVE catalog (resolveRewards: the defaults plus a grown-up's edits)
 * and her marked Dream Reward (dreamGoalId) — no reward is named here, so a
 * redesigned catalog only has to be handed in the same way.
 */
export function DayRecap({ onNavigate }) {
  // Subscribed so the recap updates as soon as anything lands.
  const ledger = useAppStore((s) => s.ledger);
  const attempts = useAppStore((s) => s.attempts);
  const lessonReads = useAppStore((s) => s.lessonReads);
  const journal = useAppStore((s) => s.journal);
  const rewardEdits = useAppStore((s) => s.rewardEdits);
  const wantedId = useAppStore((s) => s.dreamGoalId);

  const st = useAppStore.getState();
  const spendable = st.seedBalance();
  const saved = st.seedsReserved();
  const seedTotal = spendable + saved;
  const goal = st.dreamGoalProgress();

  const recap = dayRecap({
    ledger,
    attempts,
    lessonReads,
    journal,
    lessonTitle: (id) => lessonById(id)?.title || id,
    seedTotal,
    rewards: resolveRewards(rewardEdits),
    wantedId,
    // Her Dream Reward counts the grown-up match on what she has saved, the
    // same sum the Market's goal bar shows.
    haveFor: (r) => (r.id === wantedId ? spendable + goal.total : seedTotal)
  });
  const t = recap.target;

  return (
    <div className="space-y-3" data-day-recap>
      <MarigoldMessage text={recap.congrats} tone="done" />
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="rounded-petal border-2 border-gold-500/60 bg-white px-4 py-3">
          <p className="label-caps">Seeds today</p>
          <p className="mt-1 font-display text-2xl text-ink-900">🌟 {recap.seedsToday}</p>
        </div>
        <div className="rounded-petal border-2 border-gold-500/60 bg-white px-4 py-3">
          <p className="label-caps">All your seeds</p>
          <p className="mt-1 font-display text-2xl text-ink-900">🌟 {recap.seedTotal}</p>
          {saved > 0 && <p className="text-[0.7rem] text-ink-500">{saved} saved toward your Dream Reward</p>}
        </div>
        {t && (
          <button
            type="button"
            onClick={() => onNavigate?.('market')}
            className="rounded-petal border-2 border-sage-500/60 bg-white px-4 py-3 text-left hover:border-sage-500"
          >
            <p className="label-caps">{t.wanted ? 'Saving for' : 'Closest reward'}</p>
            <p className="mt-1 text-sm font-700 text-ink-900">
              {t.reward.icon ? `${t.reward.icon} ` : ''}
              {t.name}
            </p>
            <p className="text-xs text-ink-700">
              {t.need > 0 ? `${t.need} more seed${t.need === 1 ? '' : 's'} to go` : 'You have enough for this one!'}
            </p>
          </button>
        )}
      </div>
    </div>
  );
}

export default DayRecap;
