/**
 * This school's one screen: the course builder, then the self-study kit
 * running the course that was built. A loader, not a component, so content.js
 * stays readable in plain Node by the check scripts.
 */
export const views = {
  study: { load: () => import('./screens/Study.jsx').then((m) => ({ default: m.Study })) }
};
