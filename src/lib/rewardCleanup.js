/**
 * =============================================================================
 * DELETED REWARD ROWS: why they piled up, and the one-time clear-out.
 * =============================================================================
 *
 * ---- WHAT HAPPENED (found Dec 22, 2026) ----
 *
 * A reward row is never removed when it is deleted; it is marked `deletedAt`
 * so the deletion can travel to the other computer. The import merges the
 * other computer's rewards against THIS computer's list, and that list holds
 * live rows only. So every deleted row in the incoming file looked new, and
 * was added again, as a deleted copy, on every import. Hundreds of hidden rows
 * built up that way. Nothing showed on screen, because everything that reads
 * the table filters `deletedAt` out, but every backup carried them.
 *
 * ---- THE FIX ----
 *
 * `importableRewards` keeps an incoming deleted row only when it deletes a row
 * that is live here. A deletion still travels; a copy of a deletion does not.
 *
 * `planRewardTombstonePurge` lists the deleted rows the one-time clear-out may
 * remove (parent approved it, Dec 22, 2026): every deleted row, except one
 * that a reward request still points at by id, so a past request never loses
 * the reward it names. Pure, so it is tested without a database.
 */

/** Ids of deleted reward rows that are safe to remove for good. */
export function planRewardTombstonePurge(rewards, redemptions = []) {
  const pointedAt = new Set(
    (redemptions || []).map((r) => r?.rewardId).filter((id) => id != null)
  );
  const deleteIds = [];
  for (const row of rewards || []) {
    if (!row || !row.deletedAt || row.id == null) continue;
    if (pointedAt.has(row.id)) continue;
    deleteIds.push(row.id);
  }
  return { deleteIds };
}

/**
 * The incoming rows worth merging. A deleted row is kept only when its key
 * matches a live row here (a real deletion from the other computer). `keyOf`
 * is the same key the merge uses.
 */
export function importableRewards(localLive, incoming, keyOf) {
  const liveKeys = new Set();
  for (const row of localLive || []) {
    if (!row || row.deletedAt) continue;
    const key = keyOf(row);
    if (key) liveKeys.add(key);
  }
  return (incoming || []).filter((row) => {
    if (!row) return false;
    if (!row.deletedAt) return true;
    const key = keyOf(row);
    return Boolean(key && liveKeys.has(key));
  });
}
