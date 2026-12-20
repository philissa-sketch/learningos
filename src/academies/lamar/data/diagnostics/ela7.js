// ---------------------------------------------------------------------------
// READING & LANGUAGE ARTS PLACEMENT DIAGNOSTIC (Dec 20, 2026).
//
// The parent, Dec 20: "it was supposed to be a full diagnostics check so i
// can know if home school is working for him." The Nov 30 build covered
// maths only. This is one of the four that complete it (ela7, science7,
// socialStudies7 beside math7), all on the Placement tab, all the same shape:
//
//   * every strand ladders 4th -> 8th, one item per grade, ascending — the
//     placement engine (src/lib/diagnosticPlacement.js) needs that order;
//   * every wrong option carries `m`, the mistake it was written to catch;
//   * `skill` is what gets recommended when he misses it;
//   * `passage` (optional) is shown above the question. Passages are short
//     and original, written for this test, so nothing is copied and he cannot
//     have seen them before.
//
// Strands mirror his IXL Diagnostic Action Plan (Jul 27 / Aug 7, 2026 — the
// two reports are identical), and `ixlBand` carries his real figure for
// display only (different scale, never compared point-to-point). Grammar &
// Mechanics (440–500, 4th–5th grade recommendations: prefix spelling, perfect
// verb tenses) was his lowest band; those exact skills sit on the ladder.
//
// Reading and language are taught on Khan Academy. This does not replace
// Khan's mastery record — it is an outside check on it, sat twice a year.
// ---------------------------------------------------------------------------

const P_LIT_4 = 'Mia held the cracked kite and said nothing. Her brother had flown it into the oak tree, the same tree she had warned him about twice. He stared at his shoes. "We can fix it," he whispered.';
const P_LIT_6 = 'Every morning Grandpa Leon walked to the river before anyone else woke. He never fished and never brought a camera. When Dez finally asked why, Grandpa only said, "Somebody has to say good morning to it."';
const P_LIT_8 = 'The lab was silent except for the hum of the freezer. Dr. Okafor read the result a third time, then a fourth. Twelve years of work, and the number on the screen was the one she had been told was impossible. She did not call anyone yet. First she ran the test again.';

const P_INFO_4 = 'Bats are not blind. Most bats can see, and many species also use echolocation. They make high-pitched sounds and listen for the echoes that bounce back. The echoes tell a bat where insects are, even in total darkness.';
const P_INFO_6 = 'In 1961 the U.S. space program faced a problem: its electronic computers were new and engineers did not fully trust them. Before John Glenn\'s 1962 orbital flight, he asked that mathematician Katherine Johnson check the computer\'s trajectory numbers by hand. "If she says they\'re good," he reportedly said, "then I\'m ready to go." Her calculations matched.';
const P_INFO_8 = 'Supporters of a four-day school week argue it saves money on buses and heating and improves teacher morale. Critics respond that the savings are usually under two percent of a district\'s budget, and that families with working parents must pay for a fifth day of childcare. One 2021 study found small drops in reading scores; another found no measurable change.';

export const ELA_DIAGNOSTIC = {
  id: 'diag-ela-7',
  subject: 'ela',
  title: 'Reading & Language Arts Placement Diagnostic',
  strands: [
    {
      id: 'literature',
      label: 'Reading: Stories',
      ixlBand: '680–790 (Reading Strategies)',
      items: [
        { grade: 4, skill: 'Infer a character\'s feelings', passage: P_LIT_4,
          prompt: 'How does the brother most likely feel?',
          o: [{ t: 'Guilty', ok: true },
              { t: 'Angry at Mia', m: 'Took the silence as conflict instead of reading his actions' },
              { t: 'Excited', m: 'Did not use the clues — staring at shoes, whispering' },
              { t: 'Bored', m: 'Answered without returning to the text' }],
          re: 'Actions are evidence: looking at his shoes and whispering show guilt.' },
        { grade: 5, skill: 'Identify the theme of a story', passage: P_LIT_4,
          prompt: 'Which lesson does the passage suggest?',
          o: [{ t: 'Owning a mistake is the first step to fixing it', ok: true },
              { t: 'Kites are hard to fly', m: 'Named a topic, not a theme' },
              { t: 'Never listen to your sister', m: 'Reversed what the story shows' },
              { t: 'Oak trees are dangerous', m: 'Picked a detail instead of the message' }],
          re: 'A theme is a lesson about life, not the subject of the story.' },
        { grade: 6, skill: 'Interpret figurative language', passage: P_LIT_6,
          prompt: 'What does Grandpa\'s answer, "Somebody has to say good morning to it," show about him?',
          o: [{ t: 'He values the river and the quiet ritual of visiting it', ok: true },
              { t: 'He thinks the river can hear him', m: 'Read figurative language literally' },
              { t: 'He is hiding that he goes fishing', m: 'Ignored "never fished"' },
              { t: 'He is annoyed by Dez\'s question', m: 'Added a feeling the text does not support' }],
          re: 'Figurative language says something true about a character without saying it directly.' },
        { grade: 7, skill: 'Analyze how a setting shapes a character', passage: P_LIT_6,
          prompt: 'Why does the author include that Grandpa goes "before anyone else woke"?',
          o: [{ t: 'It shows the visit is private and important to him', ok: true },
              { t: 'It explains that he cannot sleep', m: 'Invented a cause not in the text' },
              { t: 'It shows the family is lazy', m: 'Judged other characters instead of Grandpa' },
              { t: 'It tells what time the river opens', m: 'Read a craft choice as plain information' }],
          re: 'Ask why the author chose a detail, not only what it says.' },
        { grade: 8, skill: 'Analyze how pacing and detail build tension', passage: P_LIT_8,
          prompt: 'Why does the author have Dr. Okafor read the result "a third time, then a fourth"?',
          o: [{ t: 'To slow the moment down and show her disbelief', ok: true },
              { t: 'To show she reads slowly', m: 'Read the repetition literally' },
              { t: 'To show the screen is broken', m: 'Invented a problem the text never states' },
              { t: 'To fill space before the ending', m: 'Treated a deliberate choice as filler' }],
          re: 'Repetition slows time in a story — a writer uses it at the moment that matters most.' }
      ]
    },
    {
      id: 'informational',
      label: 'Reading: Nonfiction',
      ixlBand: '680–790 (Reading Strategies)',
      items: [
        { grade: 4, skill: 'Find the main idea', passage: P_INFO_4,
          prompt: 'What is the main idea?',
          o: [{ t: 'Bats can see and use echolocation to find food', ok: true },
              { t: 'Bats eat insects', m: 'Picked one detail instead of the main idea' },
              { t: 'Bats are blind', m: 'Chose the myth the passage corrects' },
              { t: 'Echoes are loud', m: 'Answered from a single word in the text' }],
          re: 'The main idea is what the whole passage is about — every detail supports it.' },
        { grade: 5, skill: 'Explain how a detail supports a point', passage: P_INFO_4,
          prompt: 'Which detail best supports the idea that bats can hunt in the dark?',
          o: [{ t: 'The echoes tell a bat where insects are, even in total darkness', ok: true },
              { t: 'Bats are not blind', m: 'This supports a different point' },
              { t: 'Most bats can see', m: 'Seeing does not explain hunting in darkness' },
              { t: 'They make high-pitched sounds', m: 'Half the process — sounds alone do not locate food' }],
          re: 'Match the detail to the exact claim, not just the topic.' },
        { grade: 6, skill: 'Determine an author\'s purpose', passage: P_INFO_6,
          prompt: 'Why does the author include John Glenn\'s quotation?',
          o: [{ t: 'To show how much he trusted Katherine Johnson\'s work', ok: true },
              { t: 'To prove computers never make mistakes', m: 'The text says engineers did NOT trust them' },
              { t: 'To describe what orbiting feels like', m: 'Off-topic — not in the passage' },
              { t: 'To entertain with a joke', m: 'Misread the tone of the quotation' }],
          re: 'A quotation is evidence. Ask what it proves.' },
        { grade: 7, skill: 'Evaluate word choice and qualifiers', passage: P_INFO_6,
          prompt: 'Why might the author write that Glenn "reportedly" said this?',
          o: [{ t: 'The exact words come from others\' accounts, not a recording', ok: true },
              { t: 'Glenn wrote it in a report', m: 'Confused "reportedly" with "in a report"' },
              { t: 'The author thinks it is false', m: 'Over-read a qualifier as a denial' },
              { t: 'It makes the sentence longer', m: 'Missed that word choice carries meaning' }],
          re: '"Reportedly" signals the source is second-hand. Careful writers flag that.' },
        { grade: 8, skill: 'Evaluate an argument and its evidence', passage: P_INFO_8,
          prompt: 'Which statement best describes the evidence about reading scores?',
          o: [{ t: 'It is mixed — one study found small drops, another found no change', ok: true },
              { t: 'It proves four-day weeks hurt reading', m: 'Ignored the second study' },
              { t: 'It proves four-day weeks have no effect', m: 'Ignored the first study' },
              { t: 'It shows reading scores rose', m: 'Neither study says that' }],
          re: 'When studies disagree, the honest summary is "mixed" — do not pick the one you like.' }
      ]
    },
    {
      id: 'vocabulary',
      label: 'Vocabulary',
      ixlBand: '700–880',
      items: [
        { grade: 4, skill: 'Use prefixes to find meaning', prompt: 'What does "preview" mean?',
          o: [{ t: 'To look at something before', ok: true },
              { t: 'To look at something again', m: 'Confused pre- with re-' },
              { t: 'To not look at something', m: 'Confused pre- with un- or dis-' },
              { t: 'To look at something badly', m: 'Confused pre- with mis-' }],
          re: 'pre- = before. re- = again. un-/dis- = not. mis- = wrongly.' },
        { grade: 5, skill: 'Use context clues', prompt: 'The trail was so arduous that even the experienced hikers stopped to rest every few minutes. What does "arduous" mean?',
          o: [{ t: 'Very difficult', ok: true },
              { t: 'Very beautiful', m: 'Did not use the clue "stopped to rest"' },
              { t: 'Very short', m: 'A short trail would not need constant rests' },
              { t: 'Very crowded', m: 'Guessed a meaning the context does not suggest' }],
          re: 'Look at what the sentence says happened because of the word.' },
        { grade: 6, skill: 'Use Greek and Latin roots', prompt: 'The root "chron" means time. What is a "chronological" list?',
          o: [{ t: 'A list in time order', ok: true },
              { t: 'A list in size order', m: 'Did not apply the root' },
              { t: 'A list in alphabetical order', m: 'Guessed a common type of order' },
              { t: 'A list that changes over time', m: 'Close — but the word describes order, not change' }],
          re: 'Roots carry meaning across many words: chronic, synchronize, chronicle.' },
        { grade: 7, skill: 'Distinguish connotation', prompt: 'Which word has the most NEGATIVE connotation for someone who saves money?',
          o: [{ t: 'Stingy', ok: true },
              { t: 'Thrifty', m: 'Thrifty is positive' },
              { t: 'Careful', m: 'Careful is neutral to positive' },
              { t: 'Frugal', m: 'Frugal is mostly neutral' }],
          re: 'Words with the same dictionary meaning can carry very different feelings.' },
        { grade: 8, skill: 'Interpret analogies', prompt: 'Telescope is to astronomer as stethoscope is to ___.',
          o: [{ t: 'Doctor', ok: true },
              { t: 'Heart', m: 'Matched what the tool examines, not who uses it' },
              { t: 'Hospital', m: 'Matched where, not who' },
              { t: 'Star', m: 'Matched the first pair\'s topic, not the relationship' }],
          re: 'Name the relationship first ("a tool used by"), then apply it.' }
      ]
    },
    {
      id: 'writingStrategies',
      label: 'Writing Strategies',
      ixlBand: '480–680',
      items: [
        { grade: 4, skill: 'Choose a topic sentence', prompt: 'Which sentence would make the best topic sentence for a paragraph about why dogs make good pets?',
          o: [{ t: 'Dogs make excellent pets for several reasons.', ok: true },
              { t: 'My dog is named Max.', m: 'A detail, not a sentence that covers the paragraph' },
              { t: 'Some people have cats.', m: 'Off the topic of the paragraph' },
              { t: 'Dogs need food every day.', m: 'A supporting detail, not the main point' }],
          re: 'A topic sentence tells the reader what the whole paragraph will prove.' },
        { grade: 5, skill: 'Use transition words', prompt: 'Choose the best transition: "The rocket was ready. ___, the weather turned bad and the launch was delayed."',
          o: [{ t: 'However', ok: true },
              { t: 'For example', m: 'Introduces an example, not a contrast' },
              { t: 'Similarly', m: 'Signals a comparison, but this is a contrast' },
              { t: 'In addition', m: 'Adds a point, but the second sentence goes against the first' }],
          re: 'Match the transition to the relationship: contrast, example, addition, or cause.' },
        { grade: 6, skill: 'Identify relevant sources', prompt: 'You are writing about how hurricanes form. Which source is MOST relevant and reliable?',
          o: [{ t: 'A National Weather Service page on hurricane formation', ok: true },
              { t: 'A blog post reviewing a hurricane movie', m: 'On the topic word, but not about how hurricanes form' },
              { t: 'A news story about one town\'s cleanup after a storm', m: 'About the effects, not the formation' },
              { t: 'A social media post from a stranger', m: 'No way to check whether it is reliable' }],
          re: 'Relevant = answers YOUR question. Reliable = comes from someone who would know.' },
        { grade: 7, skill: 'Choose evidence to support a claim', prompt: 'Claim: "Our school should start later in the morning." Which evidence best supports it?',
          o: [{ t: 'Studies show teenagers who sleep more score higher on tests.', ok: true },
              { t: 'Many students like breakfast.', m: 'True, but it does not support starting later' },
              { t: 'The school was built in 1985.', m: 'A fact unrelated to the claim' },
              { t: 'I always feel tired.', m: 'Personal feeling, weaker than research' }],
          re: 'The best evidence is directly connected to the claim and comes from a trustworthy source.' },
        { grade: 8, skill: 'Address a counterclaim', prompt: 'In an argument for a longer school year, which sentence best addresses a counterclaim?',
          o: [{ t: 'Some argue students need summer to rest; however, a shorter break with more frequent breaks still gives rest without the learning loss.', ok: true },
              { t: 'A longer school year is simply better.', m: 'Restates the claim; does not address the other side' },
              { t: 'People who disagree are wrong.', m: 'Dismisses the other side instead of answering it' },
              { t: 'Summer is the hottest season.', m: 'Off-topic fact' }],
          re: 'Name the other side fairly, then answer it with a reason.' }
      ]
    },
    {
      id: 'grammar',
      label: 'Grammar & Usage',
      ixlBand: '440–500 (Grammar & Mechanics)',
      items: [
        { grade: 4, skill: 'Use subject–verb agreement', prompt: 'Which sentence is correct?',
          o: [{ t: 'The dogs run to the gate.', ok: true },
              { t: 'The dogs runs to the gate.', m: 'Plural subject with a singular verb' },
              { t: 'The dog run to the gate.', m: 'Singular subject with a plural verb' },
              { t: 'The dogs is running to the gate.', m: 'Plural subject with "is"' }],
          re: 'Plural subjects take plural verbs: dogs run, a dog runs.' },
        { grade: 5, skill: 'Use the perfect verb tenses', prompt: 'Which sentence uses the present perfect tense correctly?',
          o: [{ t: 'She has finished her project already.', ok: true },
              { t: 'She has finish her project already.', m: 'Perfect tenses need the past participle — "finished"' },
              { t: 'She have finished her project already.', m: 'Singular subject needs "has", not "have"' },
              { t: 'She finishing her project already.', m: 'Missing the helping verb' }],
          re: 'Present perfect = has/have + past participle: has finished, have gone.' },
        { grade: 6, skill: 'Use pronouns correctly', prompt: 'Which sentence is correct?',
          o: [{ t: 'Marcus and I built the model.', ok: true },
              { t: 'Marcus and me built the model.', m: '"Me" cannot be a subject' },
              { t: 'Me and Marcus built the model.', m: '"Me" cannot be a subject' },
              { t: 'Myself and Marcus built the model.', m: '"Myself" needs an earlier "I"' }],
          re: 'Take the other person out: "I built it", not "me built it".' },
        { grade: 7, skill: 'Fix misplaced modifiers', prompt: 'Which sentence is clearest?',
          o: [{ t: 'Running to the bus, Jaylen dropped his phone.', ok: true },
              { t: 'Running to the bus, the phone fell from Jaylen\'s pocket.', m: 'Dangling modifier — the phone was not running' },
              { t: 'Jaylen dropped his phone running to the bus stop sign.', m: 'Modifier attaches to the wrong thing' },
              { t: 'His phone, running to the bus, Jaylen dropped.', m: 'Word order breaks the meaning' }],
          re: 'The opening phrase describes whoever comes right after the comma.' },
        { grade: 8, skill: 'Use verbs in active and passive voice', prompt: 'Which sentence is in the ACTIVE voice?',
          o: [{ t: 'The engineers tested the rocket.', ok: true },
              { t: 'The rocket was tested by the engineers.', m: 'This is passive — the subject receives the action' },
              { t: 'The rocket was tested.', m: 'Passive with the doer left out' },
              { t: 'The rocket had been being tested.', m: 'Passive and an awkward verb' }],
          re: 'Active: the subject does the action. Passive: the subject receives it.' }
      ]
    },
    {
      id: 'conventions',
      label: 'Punctuation & Sentences',
      ixlBand: '440–500 (Grammar & Mechanics)',
      items: [
        { grade: 4, skill: 'Use commas in a series', prompt: 'Which sentence is punctuated correctly?',
          o: [{ t: 'We packed water, snacks, and a map.', ok: true },
              { t: 'We packed water snacks and a map.', m: 'Missing the series commas' },
              { t: 'We packed, water, snacks, and a map.', m: 'Extra comma after the verb' },
              { t: 'We packed water, snacks, and, a map.', m: 'Comma after "and"' }],
          re: 'Commas separate items in a list.' },
        { grade: 5, skill: 'Use apostrophes for possession', prompt: 'Which is correct for one girl owning a bike?',
          o: [{ t: 'The girl\'s bike', ok: true },
              { t: 'The girls bike', m: 'Missing the apostrophe' },
              { t: 'The girls\' bike', m: 'That means more than one girl' },
              { t: 'The girl\'s\' bike', m: 'Doubled the apostrophe' }],
          re: 'One owner: \'s. Plural owners ending in s: s\'.' },
        { grade: 6, skill: 'Fix run-on sentences', prompt: 'Which is NOT a run-on sentence?',
          o: [{ t: 'The storm ended; the sky cleared.', ok: true },
              { t: 'The storm ended the sky cleared.', m: 'Two sentences with nothing joining them' },
              { t: 'The storm ended, the sky cleared.', m: 'Comma splice — a comma alone cannot join two sentences' },
              { t: 'The storm ended and, the sky cleared.', m: 'Comma in the wrong place' }],
          re: 'Join two complete sentences with a period, a semicolon, or a comma plus and/but/so.' },
        { grade: 7, skill: 'Use commas with introductory and nonessential elements', prompt: 'Which sentence is punctuated correctly?',
          o: [{ t: 'My cousin, who lives in Ohio, is visiting.', ok: true },
              { t: 'My cousin who lives in Ohio, is visiting.', m: 'Only one comma around the extra information' },
              { t: 'My cousin, who lives in Ohio is visiting.', m: 'Only one comma around the extra information' },
              { t: 'My, cousin who lives in Ohio is visiting.', m: 'Comma in the wrong place' }],
          re: 'Extra information gets a comma on BOTH sides.' },
        { grade: 8, skill: 'Use parallel structure', prompt: 'Which sentence uses parallel structure?',
          o: [{ t: 'She likes hiking, swimming, and biking.', ok: true },
              { t: 'She likes hiking, swimming, and to bike.', m: 'Mixed "-ing" words with "to" form' },
              { t: 'She likes to hike, swimming, and biking.', m: 'Mixed forms in the list' },
              { t: 'She likes hiking, to swim, and bikes.', m: 'Three different forms' }],
          re: 'Items in a list should share the same grammatical form.' }
      ]
    }
  ]
};
