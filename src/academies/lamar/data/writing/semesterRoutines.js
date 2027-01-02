/**
 * SECOND-SEMESTER ROUTINES (approved by the parent Jan 1, 2027).
 *
 * Every piece here comes from the research-based plan, and each one points
 * at the reason this school exists: training an aerospace engineer.
 *
 * KHAN_LESSON_STEPS: the same short loop in every Khan block. A warm-up from
 * an older unit (spaced retrieval, Dunlosky 2013), practice to Proficient
 * with a rewatch after two misses (mastery learning, Kulik 1990), one worked
 * problem in the notebook (explaining fixes skipped last steps) and a
 * 2-minute self-check (metacognition, EEF +8 months). Reading adds predict /
 * one question / one-sentence summary (IES reading guide, EEF +7 months).
 *
 * WORD_PARTS: one aerospace word part a week (morphology instruction,
 * Bowers 2010). The parts are the ones engineers read every day.
 */
export const KHAN_LESSON_STEPS = Object.freeze({
  math: Object.freeze([
    '5 min: 3 warm-up problems from an older unit',
    '25-30 min: watch the video, then practise until the skill reaches Proficient. Miss 2 in a row? Rewatch first',
    '5-10 min: write one worked problem in your notebook, every step, and check the last step',
    '2 min: self-check. My goal today, what I got wrong, what I will do next time'
  ]),
  reading: Object.freeze([
    'Before: read the title and predict what the passage is about',
    'During: write one question you have',
    'After: practise until Proficient, then write a one-sentence summary in your notebook',
    '2 min: self-check. My goal today, what I got wrong, what I will do next time'
  ]),
  science: Object.freeze([
    '5 min: 3 warm-up questions from an older unit',
    '25-30 min: watch the video, then practise until Proficient. Miss 2 in a row? Rewatch first',
    '5 min: one sentence in your notebook on where this shows up in a plane or a rocket',
    '2 min: self-check. My goal today, what I got wrong, what I will do next time'
  ])
});

export const WORD_PARTS = Object.freeze({
  startsOn: '2027-01-04',
  parts: Object.freeze([
    { part: 'aero', meaning: 'air', examples: 'aerospace, aerodynamic, aerosol' },
    { part: 'astro / aster', meaning: 'star', examples: 'astronaut, astronomy, asteroid' },
    { part: 'naut', meaning: 'sailor', examples: 'astronaut, nautical, cosmonaut' },
    { part: 'therm', meaning: 'heat', examples: 'thermal, thermometer, thermostat' },
    { part: 'dyna', meaning: 'power, force', examples: 'dynamic, dynamite, aerodynamics' },
    { part: 'grav', meaning: 'heavy', examples: 'gravity, gravitational, grave' },
    { part: 'tele', meaning: 'far', examples: 'telescope, telemetry, telephone' },
    { part: 'scope', meaning: 'look at', examples: 'telescope, microscope, periscope' },
    { part: 'meter / metr', meaning: 'measure', examples: 'altimeter, thermometer, geometry' },
    { part: 'alti', meaning: 'high', examples: 'altitude, altimeter' },
    { part: 'propel / pel', meaning: 'push, drive', examples: 'propeller, propulsion, expel' },
    { part: 'tract', meaning: 'pull', examples: 'traction, tractor, retract' },
    { part: 'port', meaning: 'carry', examples: 'transport, portable, payload port' },
    { part: 'sphere', meaning: 'ball, globe', examples: 'atmosphere, hemisphere, stratosphere' },
    { part: 'hydro', meaning: 'water', examples: 'hydrogen, hydraulic, dehydrate' },
    { part: 'geo', meaning: 'earth', examples: 'geosynchronous, geography, geology' },
    { part: 'orbit / orb', meaning: 'circle, path', examples: 'orbit, orbital, orb' },
    { part: 'tri / quad', meaning: 'three / four', examples: 'triangle, tripod, quadcopter' },
    { part: 'sub', meaning: 'under, below', examples: 'subsonic, submarine, subsystem' },
    { part: 'super / hyper', meaning: 'above, beyond', examples: 'supersonic, hypersonic, superstructure' },
    { part: 'struct', meaning: 'build', examples: 'structure, construct, instruction' }
  ])
});
