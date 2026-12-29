import { Children, Fragment, cloneElement, isValidElement } from 'react';
import { toMinutes } from '../../lib/classBell.js';

/**
 * ============================================================================
 * TODAY'S LIST, IN THE ORDER THE TIMETABLE RUNS IT.
 * ============================================================================
 *
 * ---- WHY THIS EXISTS (Aug 20, 2026) ----
 *
 * The student, via his parent: **"[He] is complaining that he'd like the rest
 * of his day to be in sync with his Today's Routine."**
 *
 * He was reading two different orders for the same day, side by side on one
 * screen. The rail on the left, built from the timetable:
 *
 *     9:00 Mathematics · 10:00 Reading · 10:30 Science · 11:15 Typing
 *     12:30 Language Arts · 1:30 Spelling · 1:45 PE · 2:15 Rotating · 3:00 Guitar
 *
 * "The rest of today", four inches to the right, built from the order the JSX
 * happened to be written in:
 *
 *     PE · Typing · Language Arts · Mathematics · Science · Social Studies
 *     Technology · Reading · Book · Daily Writing
 *
 * Neither was wrong about WHAT. They disagreed about WHEN, and the list is the
 * one with the buttons on it — so following the list meant doing PE at nine in
 * the morning and Mathematics fourth.
 *
 * ---- WHY A SORTER AND NOT A REORDERED FILE ----
 *
 * The old order was not careless; it was reasoned about, one row at a time,
 * over about six weeks. The comments still say so — "PE first because movement
 * comes before the academic blocks", "guitar last, because 3:00 is the last
 * thing in his day", "the book sits directly above the drill because they are
 * the same block". Every one of those is a hand-maintained copy of a fact the
 * timetable already holds, and the eleventh row added is the one that lands in
 * the wrong place.
 *
 * So the rows no longer carry an order. They carry the BLOCK they belong to —
 * the same `block-2`, `block-7b`, `block-9` the compliance counter credits and
 * the rail draws — and this component reads her real `scheduleBlocks` for the
 * start times. Move Science to 8am in the Scheduler and this list moves with
 * it, because there is nothing here that could fail to be told.
 *
 * ---- THE TAIL ----
 *
 * A row with no block, or a block that is not on today's timetable, sorts to
 * the end rather than being dropped. Dropping it would be the fault this
 * project has already shipped twice in the parent's words — "I told him to
 * follow that schedule but that isn't there". Work he has been given always
 * appears; what changes is that it no longer pretends to be a 9am job.
 */
/*
 * ---- EXCEPT A BLOCK THAT DOES NOT RUN TODAY. (Dec 28, 2026.) ----
 *
 * The Quarter 3 timetable gives blocks `days`: Aerospace on Mon/Wed/Fri and
 * Technology on Tue/Thu in the same slot, spelling on Mon and Fri, and so on.
 * The parent asked for that to stop the list from overwhelming him ("This is
 * too much work for him"), so a row whose block has `days` that leave out
 * today is not today's work and is left off. Pass `weekday` (0-6) to turn this
 * on. A row with no block, or a block with no `days`, is never dropped: the
 * tail rule above still holds for everything else.
 */
export function TimetableOrder({ blocks = [], children, weekday = null }) {
  /**
   * Start time per block id, in minutes since midnight. Built from HER
   * timetable, never from a list written down in here.
   */
  const startOf = new Map();
  for (const block of blocks) {
    if (!block?.id || !block.startTime) continue;
    const mins = toMinutes(block.startTime);
    if (Number.isFinite(mins)) startOf.set(block.id, mins);
  }

  /**
   * `Children.toArray` flattens the `.map()` groups and drops nulls and
   * `false`, which is most of what this list is made of — every row in it is
   * behind a conditional. It also preserves the keys already on those rows.
   */
  const offToday = new Set(
    Number.isInteger(weekday)
      ? blocks.filter((b) => b?.id && Array.isArray(b.days) && !b.days.includes(weekday)).map((b) => b.id)
      : []
  );
  const rows = flattenFragments(Children.toArray(children).filter(isValidElement))
    .filter((node) => !offToday.has(node.props?.blockId));

  /**
   * INDEX IS THE TIEBREAK, AND IT IS LOAD-BEARING.
   *
   * Several blocks legitimately hold more than one row: the Reading lesson and
   * his book are both the 10:00 block, Spelling and Vocabulary are both 1:30,
   * the Writing Journal and the daily drill are both 12:30. Within a block the
   * file order IS the intended order — the drill before the weekly piece,
   * because the drill is today's — so the sort must not disturb it.
   *
   * Array.prototype.sort is stable in every engine this runs on, but the
   * tiebreak is written out anyway: a sort whose correctness depends on a
   * property nobody stated is one refactor away from being wrong.
   */
  const decorated = rows.map((node, index) => {
    const blockId = node.props?.blockId;
    const start = blockId ? startOf.get(blockId) : undefined;
    return { node, index, start, scheduled: start !== undefined };
  });

  decorated.sort((a, b) => {
    if (a.scheduled !== b.scheduled) return a.scheduled ? -1 : 1;
    if (a.scheduled && a.start !== b.start) return a.start - b.start;
    return a.index - b.index;
  });

  return decorated.map((row) => row.node);
}

/**
 * FRAGMENTS ARE OPENED, NOT SORTED AS ONE ROW. (Dec 28, 2026.)
 *
 * The lesson rows come wrapped in a Fragment (a "Review first" row can sit in
 * front of its lesson). A Fragment has no blockId, so the whole group sorted
 * as unscheduled and landed at the bottom: the parent's screenshot showed the
 * 10:15 and 2:30 lessons below the 3:00 row. Each row inside now sorts on its
 * own block, keeping its order within the group as the tiebreak. Keys are
 * prefixed with the group's key so two groups never collide.
 */
function flattenFragments(nodes) {
  const out = [];
  for (const node of nodes) {
    if (node.type === Fragment) {
      const inner = Children.toArray(node.props.children).filter(isValidElement);
      for (const child of flattenFragments(inner)) {
        out.push(cloneElement(child, { key: `${node.key ?? ''}/${child.key ?? ''}` }));
      }
    } else {
      out.push(node);
    }
  }
  return out;
}
