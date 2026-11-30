// ---------------------------------------------------------------------------
// MATHEMATICS PLACEMENT DIAGNOSTIC — built to the shape of his IXL report.
//
// ---- WHY A LADDER AND NOT A GRADE-LEVEL TEST (Nov 30, 2026) ----
//
// The parent handed over his IXL Diagnostic Action Plan of Aug 7, 2026 and
// said: "we do something similar." The thing that makes that report useful is
// not its 0-1300 number -- that comes from IXL's normed sample and cannot be
// reproduced here. It is the SHAPE: a band per strand, and a named next skill
// carrying the grade it belongs to.
//
// And the report carries its own design lesson. His Fractions band was
// 370-570, with a FIFTH GRADE recommendation, while Algebra sat at 700-780. A
// test written entirely at seventh grade cannot tell you where a child sitting
// at fifth is -- he simply gets them all wrong and you learn one bit. So every
// strand here ladders 4th/5th -> 8th. The ladder is what locates him.
//
// ---- WHAT EACH ITEM OWES ----
//
//   * `grade` is the grade whose standard the item assesses, and the items in
//     a strand are in ascending order. The placement engine depends on that.
//   * every wrong option carries `m`, the specific mistake it was written to
//     catch -- the same contract the Q2 Aerospace sheets use.
//   * `skill` is what gets recommended if he misses it, worded the way IXL
//     worded its recommendations, so the two reports read alike.
//
// Strands mirror the IXL report's math strands on purpose, so his August
// bands sit beside the new ones and she can read them together. `ixlBand` is
// his real Aug 7 figure, carried for display ONLY -- it is a different scale
// and is never compared point-to-point with a grade placement.
// ---------------------------------------------------------------------------

export const MATH_DIAGNOSTIC = {
  id: 'diag-math-7',
  subject: 'math',
  title: 'Mathematics Placement Diagnostic',
  baseline: { source: 'IXL Real-Time Diagnostic', date: '2026-08-07' },
  strands: [
    {
      id: 'numbers',
      label: 'Numbers & Operations',
      ixlBand: '610–700',
      items: [
        { grade: 4, skill: 'Multiply by multiples of ten', prompt: 'What is 7 × 60?',
          o: [{ t: '420', ok: true },
              { t: '42', m: 'Multiplied 7 × 6 and ignored the zero' },
              { t: '4,200', m: 'Added an extra zero' },
              { t: '67', m: 'Added instead of multiplying' }],
          re: 'Multiply the non-zero digits, then put the zeros back.' },
        { grade: 5, skill: 'Multiply decimals', prompt: 'What is 4.2 × 0.3?',
          o: [{ t: '1.26', ok: true },
              { t: '12.6', m: 'Lost one decimal place' },
              { t: '0.126', m: 'Added an extra decimal place' },
              { t: '1.5', m: 'Added instead of multiplying' }],
          re: 'Multiply as whole numbers, then count the decimal places in BOTH factors.' },
        { grade: 6, skill: 'Divide whole numbers — 3-digit divisors', prompt: 'What is 8,424 ÷ 312?',
          o: [{ t: '27', ok: true },
              { t: '24', m: 'Division error in the final step' },
              { t: '28', m: 'Rounded up instead of finishing the division' },
              { t: '270', m: 'Misplaced a digit in the quotient' }],
          re: 'This is the exact skill his August diagnostic recommended. Long division, estimating each partial quotient.' },
        { grade: 7, skill: 'Subtract negative integers', prompt: 'What is −15 − (−6)?',
          o: [{ t: '−9', ok: true },
              { t: '−21', m: 'Treated subtracting a negative as subtracting' },
              { t: '9', m: 'Right size, wrong sign' },
              { t: '21', m: 'Both sign errors at once' }],
          re: 'Subtracting a negative adds. −15 − (−6) = −15 + 6.' }
      ]
    },
    {
      id: 'fractions',
      label: 'Fractions',
      ixlBand: '370–570',
      items: [
        { grade: 4, skill: 'Add fractions with like denominators', prompt: 'What is 2/4 + 1/4?',
          o: [{ t: '3/4', ok: true },
              { t: '3/8', m: 'Added the denominators as well as the numerators' },
              { t: '1/2', m: 'Simplified without adding' },
              { t: '2/8', m: 'Multiplied instead of adding' }],
          re: 'With the same denominator, add only the numerators.' },
        { grade: 5, skill: 'Add fractions with unlike denominators', prompt: 'What is 1/2 + 1/3?',
          o: [{ t: '5/6', ok: true },
              { t: '2/5', m: 'Added across — numerators and denominators both' },
              { t: '2/6', m: 'Found a common denominator but added the numerators wrongly' },
              { t: '1/6', m: 'Multiplied instead of adding' }],
          re: 'This is the exact skill his August diagnostic recommended. Common denominator first, then add numerators only.' },
        { grade: 6, skill: 'Divide by a fraction', prompt: 'What is 3/4 ÷ 1/2?',
          o: [{ t: '1 1/2', ok: true },
              { t: '3/8', m: 'Multiplied instead of dividing' },
              { t: '2/3', m: 'Flipped the wrong fraction' },
              { t: '3/4', m: 'Treated dividing by 1/2 as doing nothing' }],
          re: 'Dividing by a fraction multiplies by its reciprocal. Dividing by 1/2 makes the answer BIGGER.' },
        { grade: 7, skill: 'Scale a fraction in context', prompt: 'A recipe uses 2/3 cup of flour for 4 servings. How much is needed for 6 servings?',
          o: [{ t: '1 cup', ok: true },
              { t: '4/9 cup', m: 'Scaled down instead of up' },
              { t: '2 cups', m: 'Doubled rather than scaling by 1.5' },
              { t: '1 1/3 cups', m: 'Scaled by 2 servings rather than by the ratio' }],
          re: '6 servings is 1.5 × 4 servings, so the flour scales by 1.5 too.' }
      ]
    },
    {
      id: 'algebra',
      label: 'Algebra & Algebraic Thinking',
      ixlBand: '700–780',
      items: [
        { grade: 5, skill: 'Order of operations', prompt: 'What is 3 + 4 × 2?',
          o: [{ t: '11', ok: true },
              { t: '14', m: 'Worked left to right — added before multiplying' },
              { t: '24', m: 'Added everything, then multiplied' },
              { t: '9', m: 'Subtracted somewhere' }],
          re: 'Multiplication before addition.' },
        { grade: 6, skill: 'Solve one-step equations', prompt: 'Solve: x + 7 = 19',
          o: [{ t: 'x = 12', ok: true },
              { t: 'x = 26', m: 'Added 7 instead of subtracting it' },
              { t: 'x = −12', m: 'Sign error when isolating x' },
              { t: 'x = 13', m: 'Arithmetic slip' }],
          re: 'Undo the operation: subtract 7 from both sides.' },
        { grade: 7, skill: 'Solve two-step equations', prompt: 'Solve: 2x − 5 = 11',
          o: [{ t: 'x = 8', ok: true },
              { t: 'x = 3', m: 'Subtracted 5 instead of adding it back' },
              { t: 'x = 16', m: 'Added 5 but never divided by 2' },
              { t: 'x = 2', m: 'Divided before undoing the subtraction' }],
          re: 'Add 5 to both sides first, then divide by 2.' },
        { grade: 8, skill: 'Solve equations with the distributive property', prompt: 'Solve: 3(x − 2) = 12',
          o: [{ t: 'x = 6', ok: true },
              { t: 'x = 2', m: 'Divided by 3 but forgot the −2' },
              { t: 'x = 4', m: 'Distributed only to the x' },
              { t: 'x = 14', m: 'Added 2 before dividing' }],
          re: 'Either distribute first, or divide both sides by 3 first — both work, as long as the −2 is handled.' }
      ]
    },
    {
      id: 'geometry',
      label: 'Geometry',
      ixlBand: '610–680',
      items: [
        { grade: 5, skill: 'Volume of rectangular prisms', prompt: 'A box measures 3 cm by 4 cm by 5 cm. What is its volume?',
          o: [{ t: '60 cm³', ok: true },
              { t: '12 cm³', m: 'Multiplied only two of the three dimensions' },
              { t: '47 cm³', m: 'Found surface area instead of volume' },
              { t: '24 cm³', m: 'Added the dimensions, then doubled' }],
          re: 'This is the exact skill his August diagnostic recommended. Volume = length × width × height.' },
        { grade: 6, skill: 'Follow directions on a coordinate plane', prompt: 'In which quadrant does the point (3, −2) lie?',
          o: [{ t: 'Quadrant IV', ok: true },
              { t: 'Quadrant I', m: 'Ignored the negative y' },
              { t: 'Quadrant II', m: 'Swapped x and y' },
              { t: 'Quadrant III', m: 'Treated both coordinates as negative' }],
          re: 'This is the exact skill his August diagnostic recommended. Positive x, negative y puts a point below and right of the origin.' },
        { grade: 7, skill: 'Circumference of a circle', prompt: 'A circle has a radius of 4 cm. What is its circumference? (π ≈ 3.14)',
          o: [{ t: '25.12 cm', ok: true },
              { t: '50.24 cm', m: 'Used the diameter in place of the radius' },
              { t: '12.56 cm', m: 'Used πr rather than 2πr' },
              { t: '50.24 cm²', m: 'Found area, and in the wrong unit' }],
          re: 'Circumference = 2πr. Area = πr². Check whether the answer should be cm or cm².' },
        { grade: 8, skill: 'Pythagorean theorem', prompt: 'A right triangle has legs of 6 cm and 8 cm. How long is the hypotenuse?',
          o: [{ t: '10 cm', ok: true },
              { t: '14 cm', m: 'Added the legs instead of using the theorem' },
              { t: '100 cm', m: 'Forgot to take the square root' },
              { t: '48 cm', m: 'Multiplied the legs' }],
          re: 'a² + b² = c², then square-root. 36 + 64 = 100, so c = 10.' }
      ]
    },
    {
      id: 'measurement',
      label: 'Measurement',
      ixlBand: '620–700',
      items: [
        { grade: 4, skill: 'Convert customary units', prompt: 'How many inches are in 3 feet?',
          o: [{ t: '36', ok: true },
              { t: '15', m: 'Used 5 inches per foot' },
              { t: '30', m: 'Used 10 inches per foot' },
              { t: '12', m: 'Gave one foot, not three' }],
          re: '12 inches in a foot, so 3 × 12.' },
        { grade: 5, skill: 'Convert metric units', prompt: 'How many grams are in 2.5 kilograms?',
          o: [{ t: '2,500 g', ok: true },
              { t: '250 g', m: 'Moved the decimal two places instead of three' },
              { t: '25 g', m: 'Moved the decimal one place' },
              { t: '25,000 g', m: 'Moved the decimal four places' }],
          re: '1 kg = 1,000 g, so multiply by 1,000.' },
        { grade: 6, skill: 'Perimeter of a rectangle', prompt: 'A rectangle is 12 cm long and 5 cm wide. What is its perimeter?',
          o: [{ t: '34 cm', ok: true },
              { t: '60 cm', m: 'Found the area instead' },
              { t: '17 cm', m: 'Added the two sides once, not twice' },
              { t: '24 cm', m: 'Doubled only the length' }],
          re: 'Perimeter = 2(length + width). Area is the one that multiplies.' },
        { grade: 7, skill: 'Use a scale on a map or drawing', prompt: 'On a map, 1 cm represents 50 km. How far apart are two towns 3.5 cm apart on the map?',
          o: [{ t: '175 km', ok: true },
              { t: '53.5 km', m: 'Added instead of multiplying' },
              { t: '150 km', m: 'Used 3 cm and dropped the 0.5' },
              { t: '17.5 km', m: 'Multiplied by 5 instead of 50' }],
          re: 'Multiply the map distance by the scale: 3.5 × 50.' }
      ]
    },
    {
      id: 'data',
      label: 'Data, Statistics & Probability',
      ixlBand: '600–800',
      items: [
        { grade: 5, skill: 'Find the mean', prompt: 'What is the mean of 4, 8, 6 and 2?',
          o: [{ t: '5', ok: true },
              { t: '20', m: 'Gave the total without dividing' },
              { t: '6', m: 'Gave a middle value rather than the mean' },
              { t: '4', m: 'Divided by the wrong count' }],
          re: 'Add them, then divide by how many there are: 20 ÷ 4.' },
        { grade: 6, skill: 'Find the median', prompt: 'What is the median of 3, 9, 4, 7 and 5?',
          o: [{ t: '5', ok: true },
              { t: '4', m: 'Did not put the numbers in order first' },
              { t: '5.6', m: 'Found the mean instead of the median' },
              { t: '7', m: 'Took the middle of the unsorted list' }],
          re: 'Sort first — 3, 4, 5, 7, 9 — then take the middle one.' },
        { grade: 7, skill: 'Probability of a simple event', prompt: 'A spinner has 8 equal sections and 3 of them are red. What is the probability of landing on red?',
          o: [{ t: '3/8', ok: true },
              { t: '3/5', m: 'Part-to-part instead of part-to-whole' },
              { t: '5/8', m: 'Gave the probability of NOT red' },
              { t: '1/8', m: 'Counted only one section' }],
          re: 'Favourable ÷ total. The total is all 8 sections.' },
        { grade: 8, skill: 'Interpret a scatter plot', prompt: 'On a scatter plot, as the x-values increase the y-values steadily decrease. What does this show?',
          o: [{ t: 'A negative association', ok: true },
              { t: 'A positive association', m: 'Read the direction backwards' },
              { t: 'No association', m: 'Thinks only increasing pairs count as associated' },
              { t: 'A causal relationship', m: 'Read association as cause — a different claim entirely' }],
          re: 'Down-and-to-the-right is a negative association. Association is not causation.' }
      ]
    }
  ]
};
