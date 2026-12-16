/**
 * This school's one screen: the self-study kit, handed this school's content.
 *
 * A loader, not a component — content.js is read in plain Node by the check
 * scripts, and a loader is only called when the tab is opened.
 */
export const views = {
  study: { load: () => import('./screens/Study.jsx').then((m) => ({ default: m.Study })) }
};
