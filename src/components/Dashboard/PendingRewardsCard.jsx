import { useAppStore } from '../../store/useAppStore.js';
import { formatShortDate } from '../../lib/scheduler.js';

/**
 * REWARD REQUESTS WAITING ON YOU. (Dec 20, 2026 cleanup audit.)
 *
 * Requests that need a grown-up's yes sat in the Rewards tab of Parent Setup,
 * which is opened rarely, and two had waited since October. The same queue,
 * with the same two buttons, now shows on the weekly board. Shows nothing
 * when nothing is waiting. Deny refunds in full (resolveRedemption).
 */
export function PendingRewardsCard() {
  const redemptions = useAppStore((s) => s.rewardRedemptions);
  const resolveRedemption = useAppStore((s) => s.resolveRedemption);
  const pending = (redemptions || [])
    .filter((r) => r && r.kind === 'reward' && r.status === 'pending')
    .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
  if (pending.length === 0) return null;

  return (
    <div className="rounded-xl border border-signal-amber/40 bg-space-800 p-5 shadow-panel">
      <p className="text-xs font-display uppercase tracking-widest text-signal-amber">
        Reward requests waiting on you · {pending.length}
      </p>
      <div className="mt-3 space-y-2">
        {pending.map((r) => (
          <div
            key={r.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-signal-amber/30 bg-signal-amber/10 px-3 py-2"
          >
            <div className="min-w-0">
              <p className="font-display text-sm font-700 text-ink-100">{r.rewardName}</p>
              <p className="text-[11px] text-ink-500">
                {r.cost} {r.currency === 'credit' ? 'Credits' : 'Coins'}
                {r.createdAt ? ` · asked ${formatShortDate(new Date(r.createdAt))}` : ''}
              </p>
            </div>
            <div className="flex flex-none gap-2">
              <button
                type="button"
                onClick={() => resolveRedemption(r.id, 'fulfilled')}
                className="rounded-md bg-signal-green px-3 py-1 text-xs font-display font-700 text-space-950 transition hover:brightness-110"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => resolveRedemption(r.id, 'denied')}
                className="rounded-md border border-signal-red/50 px-3 py-1 text-xs font-display font-700 text-signal-red transition hover:bg-signal-red/10"
              >
                Deny &amp; refund
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
