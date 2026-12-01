// ---------------------------------------------------------------------------
// SENTENCE FIX — a small, hand-written fill-in bank for the Skills Block's
// Reading & Writing Foundations track. Added Nov 30 2026.
//
// ---- WHY THIS EXISTS AS ITS OWN FILE, NOT REUSED FROM lib/sentenceMechanics.js ----
//
// sentenceMechanics.js counts facts in HER OWN journal writing — it does not
// judge, and it is not a bank of questions with a right answer. It cannot
// power a quiz. These thirty items are written for that purpose instead:
// each is ONE sentence with ONE thing wrong, and ONE word (or short phrase)
// that fixes it, typed, never multiple choice — the Skills Block's standing
// rule for all three of its tracks.
//
// ---- WHY FILL-IN AND NOT MULTIPLE CHOICE ----
//
// §9 / the Nov 30 2026 approval: "Math Fluency (fill-in, never multiple
// choice)" generalizes to the whole Skills Block by the same reasoning — a
// child who can pick the fixed sentence out of four has not necessarily
// produced it herself, and producing it is the actual skill.
//
// ---- GRADING ----
//
// Matched the same way lib/wordStudy.js grades a spelling word: trimmed,
// case-insensitive. A nine-year-old who types "Dog " has written dog.
//
// `skill` groups items for the Grown-Up Corner ("she keeps missing commas in
// a series") without ever showing Azianna a label like "capitalization" —
// the same rule that keeps "behind" and "missed" off her own screens.
// ---------------------------------------------------------------------------

export const SENTENCE_FIX_BANK = [
  { id: 'sf-001', skill: 'capitalization', prompt: 'i live in atlanta, georgia.', blankBefore: '', answer: 'I', blankAfter: ' live in atlanta, georgia.', why: 'The word “I” is always capitalized.' },
  { id: 'sf-002', skill: 'capitalization', prompt: 'My favorite month is ', blankBefore: 'My favorite month is ', answer: 'October', blankAfter: '.', why: 'Names of months are capitalized.' },
  { id: 'sf-003', skill: 'capitalization', prompt: 'We are reading about ', blankBefore: 'We are reading about ', answer: 'Mars', blankAfter: ' in science.', why: 'The names of planets are capitalized.' },
  { id: 'sf-004', skill: 'end-punctuation', prompt: 'Where did you put my shoes', blankBefore: 'Where did you put my shoes', answer: '?', blankAfter: '', why: 'A question ends with a question mark.' },
  { id: 'sf-005', skill: 'end-punctuation', prompt: 'Watch out, the floor is wet', blankBefore: 'Watch out, the floor is wet', answer: '!', blankAfter: '', why: 'A sentence of warning or strong feeling ends with an exclamation point.' },
  { id: 'sf-006', skill: 'end-punctuation', prompt: 'The garden has six tomato plants', blankBefore: 'The garden has six tomato plants', answer: '.', blankAfter: '', why: 'A statement ends with a period.' },
  { id: 'sf-007', skill: 'commas-series', prompt: 'We packed apples, bread', blankBefore: 'We packed apples, bread', answer: ',', blankAfter: ' and cheese for the trip.', why: 'A comma separates items in a list of three or more.' },
  { id: 'sf-008', skill: 'commas-series', prompt: 'The kit needs a trowel, gloves', blankBefore: 'The kit needs a trowel, gloves', answer: ',', blankAfter: ' and a small rake.', why: 'A comma separates items in a list of three or more.' },
  { id: 'sf-009', skill: 'possessive', prompt: 'The ', blankBefore: 'The ', answer: "dog's", blankAfter: ' leash is by the door.', why: 'An apostrophe plus s shows one dog owns the leash.' },
  { id: 'sf-010', skill: 'possessive', prompt: 'The two ', blankBefore: 'The two ', answer: "sisters'", blankAfter: ' rooms are upstairs.', why: 'For a plural that already ends in s, the apostrophe goes after the s.' },
  { id: 'sf-011', skill: 'plural', prompt: 'We saw three ', blankBefore: 'We saw three ', answer: 'foxes', blankAfter: ' near the tree line.', why: 'Words ending in x add -es to make the plural.' },
  { id: 'sf-012', skill: 'plural', prompt: 'She planted two ', blankBefore: 'She planted two ', answer: 'tomatoes', blankAfter: ' in the garden bed.', why: 'Most words ending in o add -es to make the plural.' },
  { id: 'sf-013', skill: 'subject-verb', prompt: 'She ', blankBefore: 'She ', answer: 'runs', blankAfter: ' every morning before school.', why: 'A singular subject (she) takes a verb ending in s.' },
  { id: 'sf-014', skill: 'subject-verb', prompt: 'The dogs ', blankBefore: 'The dogs ', answer: 'bark', blankAfter: ' at the mail truck.', why: 'A plural subject (dogs) takes a verb without the s.' },
  { id: 'sf-015', skill: 'past-tense', prompt: 'Yesterday we ', blankBefore: 'Yesterday we ', answer: 'planted', blankAfter: ' the seeds.', why: 'Most verbs add -ed to show something already happened.' },
  { id: 'sf-016', skill: 'past-tense', prompt: 'Last week she ', blankBefore: 'Last week she ', answer: 'wrote', blankAfter: ' a letter to her cousin.', why: '“Write” is an irregular verb — its past tense is “wrote”, not “writed”.' },
  { id: 'sf-017', skill: 'homophone', prompt: 'Put ', blankBefore: 'Put ', answer: 'your', blankAfter: ' shoes by the door.', why: '“Your” shows ownership; “you’re” means “you are”.' },
  { id: 'sf-018', skill: 'homophone', prompt: 'I think ', blankBefore: 'I think ', answer: "it's", blankAfter: ' going to rain today.', why: '“It’s” is short for “it is”; “its” shows ownership.' },
  { id: 'sf-019', skill: 'homophone', prompt: 'We left our bikes over ', blankBefore: 'We left our bikes over ', answer: 'there', blankAfter: ', by the fence.', why: '“There” names a place; “their” shows ownership and “they’re” means “they are”.' },
  { id: 'sf-020', skill: 'article', prompt: 'She picked ', blankBefore: 'She picked ', answer: 'an', blankAfter: ' orange from the tree.', why: '“An” comes before a word that starts with a vowel sound.' },
  { id: 'sf-021', skill: 'article', prompt: 'He found ', blankBefore: 'He found ', answer: 'a', blankAfter: ' quarter on the sidewalk.', why: '“A” comes before a word that starts with a consonant sound.' },
  { id: 'sf-022', skill: 'comparative', prompt: 'This trail is ', blankBefore: 'This trail is ', answer: 'shorter', blankAfter: ' than the one we hiked last month.', why: 'Comparing two things uses the -er ending.' },
  { id: 'sf-023', skill: 'superlative', prompt: 'That was the ', blankBefore: 'That was the ', answer: 'tallest', blankAfter: ' sunflower in the whole garden.', why: 'Comparing three or more things uses the -est ending.' },
  { id: 'sf-024', skill: 'run-on-fix', prompt: 'It started raining', blankBefore: 'It started raining', answer: ', so', blankAfter: ' we moved the picnic inside.', why: 'A comma plus a joining word like “so” connects two complete thoughts correctly.' },
  { id: 'sf-025', skill: 'quotation', prompt: '', blankBefore: '', answer: '"', blankAfter: 'Dinner is ready,” Mom called from the kitchen.', why: 'A quotation mark opens the exact words someone said.' },
  { id: 'sf-026', skill: 'capitalization', prompt: 'My little brother is named ', blankBefore: 'My little brother is named ', answer: 'Marcus', blankAfter: '.', why: 'A person’s name is always capitalized.' },
  { id: 'sf-027', skill: 'commas-series', prompt: 'The recipe calls for flour, sugar, butter', blankBefore: 'The recipe calls for flour, sugar, butter', answer: ',', blankAfter: ' and eggs.', why: 'A comma separates items in a list of three or more, including before “and”.' },
  { id: 'sf-028', skill: 'subject-verb', prompt: 'Those plants ', blankBefore: 'Those plants ', answer: 'need', blankAfter: ' water twice a week.', why: 'A plural subject (plants) takes a verb without the s.' },
  { id: 'sf-029', skill: 'past-tense', prompt: 'Two days ago he ', blankBefore: 'Two days ago he ', answer: 'went', blankAfter: ' to the greenhouse with Mom.', why: '“Go” is an irregular verb — its past tense is “went”, not “goed”.' },
  { id: 'sf-030', skill: 'homophone', prompt: 'Did you know ', blankBefore: 'Did you know ', answer: "they're", blankAfter: ' coming over tomorrow?', why: '“They’re” is short for “they are”; “their” shows ownership and “there” names a place.' }
];

export function sentenceFixById(id) {
  return SENTENCE_FIX_BANK.find((x) => x.id === id) || null;
}

/** Trimmed, case-insensitive — the same rule lib/wordStudy.js uses to grade a spelling word. */
export function gradeSentenceFix(item, typed) {
  const given = String(typed ?? '').trim();
  return given.toLowerCase() === String(item.answer).trim().toLowerCase();
}
