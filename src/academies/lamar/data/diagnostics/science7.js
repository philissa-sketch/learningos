// ---------------------------------------------------------------------------
// SCIENCE PLACEMENT DIAGNOSTIC (Dec 20, 2026).
//
// Part of the full check the parent asked for on Dec 20 (see ela7.js for the
// shape every diagnostic here follows: 4th -> 8th ladder, one item per grade,
// a named mistake on every wrong option).
//
// Georgia's middle-school sequence puts Earth science in 6th, Life science in
// 7th and Physical science in 8th, so each strand's top rungs follow that
// order. Science is taught on Khan Academy plus the aerospace and robotics
// builds; this checks the understanding underneath both.
// ---------------------------------------------------------------------------

export const SCIENCE_DIAGNOSTIC = {
  id: 'diag-science-7',
  subject: 'science',
  title: 'Science Placement Diagnostic',
  strands: [
    {
      id: 'life',
      label: 'Life Science',
      items: [
        { grade: 4, skill: 'Food chains', prompt: 'In the chain grass → rabbit → hawk, what is the rabbit?',
          o: [{ t: 'A consumer that eats producers', ok: true },
              { t: 'A producer', m: 'Producers make their own food — plants do, rabbits do not' },
              { t: 'A decomposer', m: 'Decomposers break down dead matter' },
              { t: 'The top predator', m: 'The hawk is at the top of this chain' }],
          re: 'Producers make food from sunlight; consumers eat other living things.' },
        { grade: 5, skill: 'Photosynthesis inputs', prompt: 'What do plants take in to make their own food?',
          o: [{ t: 'Sunlight, water, and carbon dioxide', ok: true },
              { t: 'Soil, oxygen, and sugar', m: 'Plants make sugar and release oxygen — not take them in' },
              { t: 'Only water from the soil', m: 'Missed light and carbon dioxide' },
              { t: 'Insects and sunlight', m: 'Most plants do not eat insects' }],
          re: 'Light + water + carbon dioxide → sugar + oxygen.' },
        { grade: 6, skill: 'Cell parts and functions', prompt: 'Which cell part controls the cell\'s activities and holds its DNA?',
          o: [{ t: 'Nucleus', ok: true },
              { t: 'Cell membrane', m: 'The membrane controls what enters and leaves' },
              { t: 'Mitochondria', m: 'Mitochondria release energy' },
              { t: 'Cell wall', m: 'The wall gives plant cells support' }],
          re: 'Nucleus = control center and DNA. Mitochondria = energy. Membrane = gatekeeper.' },
        { grade: 7, skill: 'Inheritance with Punnett squares', prompt: 'Two parents are both Bb, where B (brown eyes) is dominant over b (blue). What fraction of offspring are expected to have blue eyes?',
          o: [{ t: '1/4', ok: true },
              { t: '1/2', m: 'Counted Bb as blue — it shows the dominant trait' },
              { t: '3/4', m: 'That is the fraction expected to have brown eyes' },
              { t: '0', m: 'Missed that both parents carry b' }],
          re: 'Bb × Bb gives BB, Bb, Bb, bb. Only bb shows the recessive trait: 1 in 4.' },
        { grade: 8, skill: 'Natural selection', prompt: 'In a forest where tree bark turns darker, dark moths become more common over many generations. Why?',
          o: [{ t: 'Dark moths are harder for predators to see, so more survive to reproduce', ok: true },
              { t: 'Light moths decide to turn dark', m: 'Individuals cannot choose to change their traits' },
              { t: 'The bark paints the moths', m: 'The environment selects; it does not change an individual\'s genes' },
              { t: 'Dark moths eat the light moths', m: 'Invented a cause not in the scenario' }],
          re: 'Natural selection: traits that help survival get passed on more often.' }
      ]
    },
    {
      id: 'earth',
      label: 'Earth & Space Science',
      items: [
        { grade: 4, skill: 'Day and night', prompt: 'What causes day and night on Earth?',
          o: [{ t: 'Earth spinning on its axis', ok: true },
              { t: 'Earth orbiting the Sun', m: 'The orbit causes the year, not the day' },
              { t: 'The Sun moving around Earth', m: 'The Sun only appears to move' },
              { t: 'Clouds blocking the Sun', m: 'Clouds do not cause night' }],
          re: 'One spin = one day. One orbit = one year.' },
        { grade: 5, skill: 'The water cycle', prompt: 'Water vapor cools high in the sky and forms clouds. What is this step called?',
          o: [{ t: 'Condensation', ok: true },
              { t: 'Evaporation', m: 'Evaporation turns liquid into vapor' },
              { t: 'Precipitation', m: 'Precipitation is water falling as rain or snow' },
              { t: 'Runoff', m: 'Runoff is water flowing over land' }],
          re: 'Evaporation (up as vapor) → condensation (clouds) → precipitation (falls).' },
        { grade: 6, skill: 'Causes of the seasons', prompt: 'What causes Earth\'s seasons?',
          o: [{ t: 'The tilt of Earth\'s axis as it orbits the Sun', ok: true },
              { t: 'Earth getting closer to and farther from the Sun', m: 'The most common misconception — distance changes very little' },
              { t: 'The Sun getting hotter in summer', m: 'The Sun\'s output is nearly constant' },
              { t: 'The Moon blocking sunlight', m: 'The Moon does not cause seasons' }],
          re: 'Tilt changes how directly sunlight hits each hemisphere.' },
        { grade: 7, skill: 'Plate tectonics', prompt: 'What usually forms where two continental plates push into each other?',
          o: [{ t: 'Mountain ranges', ok: true },
              { t: 'Ocean ridges', m: 'Ridges form where plates pull apart' },
              { t: 'Deep ocean trenches', m: 'Trenches form where ocean plates sink under others' },
              { t: 'Flat plains', m: 'Collisions push land up, not flatten it' }],
          re: 'Collide → mountains (Himalayas). Pull apart → ridges and rifts.' },
        { grade: 8, skill: 'Gravity and orbits', prompt: 'What keeps the Moon in orbit around Earth?',
          o: [{ t: 'Gravity pulling it toward Earth while it moves forward', ok: true },
              { t: 'There is no gravity in space', m: 'Gravity reaches far into space — it is what makes orbits' },
              { t: 'The Moon\'s own engines', m: 'The Moon has no propulsion' },
              { t: 'Earth\'s magnetic field', m: 'Magnetism does not hold the Moon' }],
          re: 'An orbit is falling around a planet: forward motion plus gravity\'s pull.' }
      ]
    },
    {
      id: 'physical',
      label: 'Physical Science',
      items: [
        { grade: 4, skill: 'Conductors and insulators', prompt: 'Which material lets electricity flow through it most easily?',
          o: [{ t: 'Copper wire', ok: true },
              { t: 'Rubber', m: 'Rubber is an insulator' },
              { t: 'Plastic', m: 'Plastic is an insulator' },
              { t: 'Wood', m: 'Dry wood is an insulator' }],
          re: 'Metals conduct. Rubber, plastic and wood insulate.' },
        { grade: 5, skill: 'Physical and chemical changes', prompt: 'Which is a CHEMICAL change?',
          o: [{ t: 'A nail rusting', ok: true },
              { t: 'Ice melting', m: 'A change of state is physical' },
              { t: 'Paper being torn', m: 'Changing shape is physical' },
              { t: 'Sugar dissolving in water', m: 'Dissolving is physical — the sugar is still sugar' }],
          re: 'Chemical change makes a new substance (rust). Physical change does not.' },
        { grade: 6, skill: 'Forces and motion', prompt: 'A soccer ball is rolling across grass and slowly stops. Which force stopped it?',
          o: [{ t: 'Friction', ok: true },
              { t: 'Gravity', m: 'Gravity pulls down; it does not slow rolling across flat ground' },
              { t: 'Magnetism', m: 'Not involved here' },
              { t: 'No force — objects stop on their own', m: 'Objects keep moving unless a force acts (Newton\'s first law)' }],
          re: 'A moving object keeps moving until a force — here friction — slows it.' },
        { grade: 7, skill: 'Energy transformations', prompt: 'A roller coaster car is at the top of a hill. As it rolls down, what energy change happens?',
          o: [{ t: 'Potential energy changes to kinetic energy', ok: true },
              { t: 'Kinetic energy changes to potential energy', m: 'Reversed — that happens going UP' },
              { t: 'Energy is destroyed', m: 'Energy is never destroyed, only transformed' },
              { t: 'Chemical energy changes to sound only', m: 'Missed the main transformation' }],
          re: 'Height = stored (potential). Speed = motion (kinetic).' },
        { grade: 8, skill: 'Newton\'s second law', prompt: 'Two carts are pushed with the same force. Cart A has twice the mass of Cart B. How does Cart A\'s acceleration compare?',
          o: [{ t: 'Half of Cart B\'s', ok: true },
              { t: 'Twice Cart B\'s', m: 'Reversed — more mass means LESS acceleration' },
              { t: 'The same as Cart B\'s', m: 'Ignored the mass difference' },
              { t: 'Zero', m: 'Any unbalanced force causes acceleration' }],
          re: 'F = m × a. Same force, double mass → half the acceleration.' }
      ]
    },
    {
      id: 'practices',
      label: 'Scientific Thinking',
      items: [
        { grade: 4, skill: 'Make an observation', prompt: 'Which is an OBSERVATION, not an opinion?',
          o: [{ t: 'The plant grew 3 cm this week.', ok: true },
              { t: 'The plant is the prettiest one.', m: 'That is an opinion' },
              { t: 'The plant is happy.', m: 'Plants do not show feelings — this is a guess' },
              { t: 'The plant should be bigger.', m: 'That is a judgment' }],
          re: 'An observation is something you can measure or see.' },
        { grade: 5, skill: 'Fair tests', prompt: 'To test whether fertilizer helps plants grow, what must stay the SAME for both plants?',
          o: [{ t: 'Light, water, soil, and plant type', ok: true },
              { t: 'The amount of fertilizer', m: 'That is the thing being tested — it must change' },
              { t: 'Nothing needs to stay the same', m: 'Then you cannot tell what caused the difference' },
              { t: 'Only the pot color', m: 'Missed the conditions that actually affect growth' }],
          re: 'Change one thing. Keep everything else the same.' },
        { grade: 6, skill: 'Identify variables', prompt: 'A student drops a ball from different heights and measures how high it bounces. What is the independent variable?',
          o: [{ t: 'The drop height', ok: true },
              { t: 'The bounce height', m: 'That is the dependent variable — what you measure' },
              { t: 'The type of ball', m: 'That should be kept the same' },
              { t: 'The floor', m: 'That should be kept the same' }],
          re: 'Independent = what you change. Dependent = what you measure.' },
        { grade: 7, skill: 'Read data from a table', prompt: 'Trial 1: 20 cm. Trial 2: 24 cm. Trial 3: 22 cm. What is the mean bounce height?',
          o: [{ t: '22 cm', ok: true },
              { t: '24 cm', m: 'Picked the highest value' },
              { t: '66 cm', m: 'Gave the total without dividing' },
              { t: '4 cm', m: 'Gave the range' }],
          re: 'Mean = total ÷ number of trials: 66 ÷ 3 = 22.' },
        { grade: 8, skill: 'Evaluate a conclusion', prompt: 'A student tested one paper airplane design once and it flew farthest. What is the BEST conclusion?',
          o: [{ t: 'It may be best, but it needs more trials to be sure', ok: true },
              { t: 'It is definitely the best design', m: 'One trial is not enough evidence' },
              { t: 'The test proves nothing at all', m: 'Too far — it is weak evidence, not no evidence' },
              { t: 'All paper airplanes fly the same', m: 'The result contradicts that' }],
          re: 'Repeated trials make a conclusion reliable.' }
      ]
    }
  ]
};
