// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 12 · GARDEN MYSTERIES · Quarter 3, weeks 23-24.
// LAST MODULE OF QUARTER 3 — carries the Q3 quarterTest (2 parts, 6 questions
// each), following the shape set by rd-q1-exam (readingM4.js) and rd-q2-exam
// (readingM8.js).
//
// New skill: DRAWING CONCLUSIONS. A six-lesson mystery, following the Alden
// children (The Boxcar Children) as they investigate trouble at a community
// garden — original narrative inspired by the real book below, not copied
// from it.
//
// Quarter 3 cap: 14 words a sentence, FLOOR 6.5, long-word cap 10%
// (lib/readingCaps.js, READING_CAPS[3]). Sentences kept short on purpose.
//
// DRAFTING NOTE: every question drafted with correct answer at index 0 and
// feedback[0] = null, then rebalanced by a separate script pass. Kind order
// fixed per lesson/test (main, detail, word, inference) so no kind goes
// missing.
// ---------------------------------------------------------------------------

export const READING_M12 = {
  id: 'rd-m12',
  module: 12,
  quarter: 3,
  title: 'Garden Mysteries',
  genre: 'mystery',
  skill: 'drawing conclusions',
  khanWatch: null,
  book: {
    title: 'The Garden Thief',
    author: 'Gertrude Chandler Warner',
    series: 'The Boxcar Children',
    publisher: 'Albert Whitman & Company',
    publicationYear: 2012,
    ages: 'Lower grades / AR 4.1 (library catalog listing)',
    verifiedOn: '2026-12-01',
    source: 'https://catalog.spanishfork.org/Record/63597',
    note: 'The lesson story below is an original mystery inspired by this real book\'s premise (stolen produce and damage at a community garden), not a retelling of its plot.'
  },
  lessons: [
    {
      id: 'rd-m12-01',
      module: 12,
      week: 23,
      day: 1,
      title: 'Something Is Wrong at the Garden',
      skill: 'drawing conclusions',
      text: `Every Saturday, Henry and Jessie helped out at the community garden. This week, something was wrong.

Three rows of ripe tomatoes were gone. Only broken stems remained, with no tomatoes anywhere nearby.

"Someone took them," Henry said. Jessie looked closer at the dirt. She saw small, pointed tracks near the broken stems. No shoe had made those tracks.`,
      questions: [
        {
          id: 'rd-m12-01-q1',
          kind: 'main',
          prompt: 'What is the main problem introduced in this passage?',
          choices: ['Rows of tomatoes have disappeared from the garden', 'Henry and Jessie forgot to water the garden', 'A fence around the garden has broken down', 'The garden ran out of room for new plants'],
          answer: 0,
          feedback: [null, 'No watering mistake is mentioned.', 'No fence is mentioned.', 'Space is not the issue described.'],
          why: 'The passage says, "Three rows of ripe tomatoes were gone," which is the mystery the children now face.'
        },
        {
          id: 'rd-m12-01-q2',
          kind: 'detail',
          prompt: 'What did Jessie notice near the broken stems?',
          choices: ["A torn piece of clothing","Small, pointed tracks in the dirt","A note left behind","A trail of tomato seeds"],
          answer: 1,
          feedback: ["No clothing is mentioned.",null,"No note is mentioned.","Seeds are not mentioned."],
          why: 'The passage says, "She saw small, pointed tracks near the broken stems."'
        },
        {
          id: 'rd-m12-01-q3',
          kind: 'word',
          prompt: "The passage says the tomatoes were 'ripe.' What does this word mean?",
          choices: ["Covered in dirt","Still small and green","Fully grown and ready to eat","Planted very recently"],
          answer: 2,
          feedback: ["Dirt is not what ripe describes.","Ripe means the opposite of still-growing.",null,"Ripe describes readiness, not planting time."],
          why: "'Ripe' describes fruit that has fully grown and is ready to pick and eat, which is why its disappearance is a loss."
        },
        {
          id: 'rd-m12-01-q4',
          kind: 'inference',
          prompt: "Jessie saw small, pointed tracks instead of shoe prints. What can you conclude from this clue?",
          choices: ["The tracks have nothing to do with the missing tomatoes","The tomatoes were never actually planted","Henry made the tracks by accident","An animal, not a person, may have been at the garden"],
          answer: 3,
          feedback: ["The tracks appear right where the tomatoes vanished, so they likely connect.","The passage says the tomatoes were ripe and growing, so they were planted.","The tracks are described as different from a shoe print.",null],
          why: "Since the tracks are small, pointed, and clearly not from a shoe, a reader can reasonably conclude an animal may be involved, even though the passage never says so directly."
        }
      ]
    },
    {
      id: 'rd-m12-02',
      module: 12,
      week: 23,
      day: 2,
      title: 'Footprints and Clues',
      skill: 'drawing conclusions',
      text: `Violet and Benny came to help look for clues. They found more small tracks leading toward the fence.

Near the fence, a gap had been dug under the wire. The gap was narrow, just wide enough for a small creature to squeeze through.

Benny spotted bits of fur caught on the wire. The fur was gray and soft.`,
      questions: [
        {
          id: 'rd-m12-02-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['New clues the children find near the garden fence', 'Violet planting new tomato seeds', 'Benny repairing the garden fence', 'A storm that damaged the garden'],
          answer: 0,
          feedback: [null, 'No new planting is described.', 'No repair work is described.', 'No storm is mentioned.'],
          why: 'The passage describes the tracks, the gap under the fence, and the fur the children discover.'
        },
        {
          id: 'rd-m12-02-q2',
          kind: 'detail',
          prompt: 'What did Benny find caught on the wire?',
          choices: ["A torn gardening glove","Bits of gray, soft fur","A piece of rope","A small key"],
          answer: 1,
          feedback: ["No glove is mentioned.",null,"No rope is mentioned.","No key is mentioned."],
          why: 'The passage says, "Benny spotted bits of fur caught on the wire. The fur was gray and soft."'
        },
        {
          id: 'rd-m12-02-q3',
          kind: 'word',
          prompt: "The passage describes the gap under the fence as 'narrow.' What does this word mean here?",
          choices: ["Extremely long","Very deep","Not very wide","Covered in dirt"],
          answer: 2,
          feedback: ["Length is not described here.","The passage describes width, not depth.",null,"Being covered in dirt is a different idea."],
          why: "'Narrow' describes something with very little width, which is why the passage adds that it was 'just wide enough for a small creature to squeeze through.'"
        },
        {
          id: 'rd-m12-02-q4',
          kind: 'inference',
          prompt: 'What can you conclude from the gap under the fence and the gray fur?',
          choices: ["The fur belongs to a lost pet with no connection to the garden","A person cut a hole in the fence on purpose","The fence was never finished being built","A small, furry animal has been getting into the garden"],
          answer: 3,
          feedback: ["The fur is found right at the gap, so it likely connects to the mystery.","The gap is described as narrow, too small for a person.","Nothing suggests the fence was left unfinished.",null],
          why: 'A narrow dug gap plus soft gray fur both point toward a small animal, not a person, getting in and out of the garden.'
        }
      ]
    },
    {
      id: 'rd-m12-03',
      module: 12,
      week: 23,
      day: 3,
      title: 'A List of Suspects',
      skill: 'drawing conclusions',
      text: `That evening, the children made a list. Jessie wrote down every animal that might fit the clues.

"A deer would leave bigger tracks," Henry said. "A deer couldn't fit through such a narrow gap, either."

"A rabbit's fur is usually brown or white around here, not gray," Violet added. Benny thought about raccoons, since he had seen one near the garden before.`,
      questions: [
        {
          id: 'rd-m12-03-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['The children narrowing down which animal it could be', 'The children deciding to give up on the mystery', 'Henry building a trap for the animal', 'Violet planting new vegetables to replace the lost ones'],
          answer: 0,
          feedback: [null, 'The children keep working on the mystery, not giving up.', 'No trap is mentioned.', 'No new planting is described here.'],
          why: 'The passage shows the children using clues to rule animals in or out.'
        },
        {
          id: 'rd-m12-03-q2',
          kind: 'detail',
          prompt: 'Why does Henry say it is probably not a deer?',
          choices: ["A deer does not like the taste of tomatoes","A deer would leave bigger tracks and could not fit through the gap","A deer would have left behind fur, not tracks","Nobody has ever seen a deer near the garden"],
          answer: 1,
          feedback: ["Taste preference is not mentioned.",null,"Henry is talking about tracks and size, not fur.","Whether anyone saw a deer nearby is not stated here."],
          why: 'The passage says, "A deer would leave bigger tracks. A deer couldn\'t fit through such a narrow gap, either."'
        },
        {
          id: 'rd-m12-03-q3',
          kind: 'word',
          prompt: "The passage says the children are trying to figure out which animal could 'fit the clues.' What does this phrase mean?",
          choices: ["Live comfortably inside the garden fence","Be captured in a photograph","Match everything the evidence shows so far","Be written down on Jessie's list first"],
          answer: 2,
          feedback: ["Living inside the fence is not what this phrase means.","No photograph is mentioned.",null,"Order on the list is not what this phrase refers to."],
          why: "To 'fit the clues' means to match every piece of evidence found so far, which is exactly what the children are testing each animal against."
        },
        {
          id: 'rd-m12-03-q4',
          kind: 'inference',
          prompt: 'Based on this passage, which animal seems like the strongest possibility so far?',
          choices: ["None of the animals mentioned fit any of the clues","A deer, since deer are common in gardens","A rabbit, since its fur color matches","A raccoon, since Benny has actually seen one near the garden"],
          answer: 3,
          feedback: ["A raccoon has not yet been ruled out, so this is not accurate.","The passage says a deer would not fit the clues.","The passage says local rabbit fur does not match the gray fur found.",null],
          why: 'The deer and rabbit are both ruled out by the clues, leaving the raccoon, which Benny has already seen nearby, as the strongest remaining possibility.'
        }
      ]
    },
    {
      id: 'rd-m12-04',
      module: 12,
      week: 24,
      day: 1,
      title: 'Watching and Waiting',
      skill: 'drawing conclusions',
      text: `The next evening, the children hid behind the garden shed. They wanted to see the thief for themselves.

As the sky grew dark, Benny heard rustling near the fence. A small shape squeezed through the gap in the wire.

The shape had a round, striped tail and a dark patch of fur around each eye, like a tiny mask.`,
      questions: [
        {
          id: 'rd-m12-04-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['The children watching and finally seeing the mystery animal', 'The children building a new fence around the garden', 'Benny falling asleep behind the shed', 'A neighbor coming to help with the investigation'],
          answer: 0,
          feedback: [null, 'No new fence is being built here.', 'Benny stays awake and alert in this passage.', 'No neighbor appears in this passage.'],
          why: 'The passage shows the children waiting quietly until they finally spot the animal.'
        },
        {
          id: 'rd-m12-04-q2',
          kind: 'detail',
          prompt: 'What did Benny hear first, before he saw anything?',
          choices: ["A loud bark","Rustling near the fence","Footsteps on the path","A car engine"],
          answer: 1,
          feedback: ["No bark is mentioned.",null,"No footsteps are described.","No car is mentioned."],
          why: 'The passage says, "Benny heard rustling near the fence" just before the shape appeared.'
        },
        {
          id: 'rd-m12-04-q3',
          kind: 'word',
          prompt: "The passage describes dark fur 'like a tiny mask' around the animal's eyes. What does this comparison help you picture?",
          choices: ["The animal's eyes being completely hidden from view","The animal actually wearing a cloth mask","Dark patches shaped like a mask covering the area around the eyes","A costume the children made for the animal"],
          answer: 2,
          feedback: ["The passage describes the eyes as visible within the dark patches.","This is a comparison, not a real mask being worn.",null,"No costume is mentioned."],
          why: "Comparing the fur to 'a tiny mask' helps the reader picture dark patches shaped the way a mask covers the area around someone's eyes."
        },
        {
          id: 'rd-m12-04-q4',
          kind: 'inference',
          prompt: 'Based on the striped tail and the mask-like fur around its eyes, what animal can you conclude this is?',
          choices: ["A dog","A deer","A rabbit","A raccoon"],
          answer: 3,
          feedback: ["Dogs do not typically have this marking either.","Deer do not have a mask-like marking around their eyes.","Rabbits do not have a striped tail.",null],
          why: 'A round, striped tail and dark mask-like fur around the eyes are both well-known features of a raccoon, letting the reader draw the conclusion before it is stated outright.'
        }
      ]
    },
    {
      id: 'rd-m12-05',
      module: 12,
      week: 24,
      day: 2,
      title: 'The Raccoon\'s Reason',
      skill: 'drawing conclusions',
      text: `The children watched the raccoon carefully. It did not eat right away.

Instead, it carried a tomato back through the gap in the fence. The children followed quietly at a distance.

On the other side of the fence, three small raccoon kits waited in a hollow log. The mother raccoon dropped the tomato in front of them.`,
      questions: [
        {
          id: 'rd-m12-05-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['The children discovering why the raccoon has been taking tomatoes', 'The children deciding to chase the raccoon away', 'The raccoon getting caught in a trap', 'The children losing sight of the raccoon completely'],
          answer: 0,
          feedback: [null, 'The children do not chase the raccoon away in this passage.', 'No trap is mentioned.', 'The children follow and keep sight of the raccoon.'],
          why: 'The passage follows the raccoon to reveal the real reason behind the missing tomatoes.'
        },
        {
          id: 'rd-m12-05-q2',
          kind: 'detail',
          prompt: 'What was waiting for the raccoon on the other side of the fence?',
          choices: ["A second, bigger raccoon","Three raccoon kits in a hollow log","An empty garden bed","A pile of other stolen vegetables"],
          answer: 1,
          feedback: ["No second raccoon is described.",null,"A hollow log with kits is described, not an empty bed.","No pile of other vegetables is mentioned."],
          why: 'The passage says, "three small raccoon kits waited in a hollow log."'
        },
        {
          id: 'rd-m12-05-q3',
          kind: 'word',
          prompt: "The passage calls the baby raccoons 'kits.' What does this word mean?",
          choices: ["A type of raccoon food","Adult raccoons","Baby raccoons","A raccoon's hiding spot"],
          answer: 2,
          feedback: ["Food is not what this word refers to.","The passage describes them as small, which points to babies, not adults.",null,"A hiding spot is a different idea from the animals themselves."],
          why: "'Kits' is the word for baby raccoons, which is why the passage calls them 'small' and shows the mother feeding them."
        },
        {
          id: 'rd-m12-05-q4',
          kind: 'inference',
          prompt: 'Based on this passage, why has the raccoon really been taking tomatoes?',
          choices: ["To trade them with another animal nearby","To build a nest out of tomato stems","Because she simply prefers tomatoes over other food","To feed her babies, who are too young to find food on their own"],
          answer: 3,
          feedback: ["No trading with another animal is suggested.","Nest-building with stems is not shown or suggested.","No preference for taste is discussed here.",null],
          why: 'Seeing the mother raccoon drop the tomato in front of her waiting kits lets the reader conclude she has been gathering food for her babies.'
        }
      ]
    },
    {
      id: 'rd-m12-06',
      module: 12,
      week: 24,
      day: 3,
      title: 'Case Closed',
      skill: 'drawing conclusions',
      text: `The children told the garden keeper everything they had seen. Together, they came up with a plan.

They fixed the gap in the fence so the raccoon family could not get back into the garden. Then they left a small bowl of vegetable scraps near the raccoon's log instead.

"Mystery solved," Benny said. "And nobody has to go hungry, either."`,
      questions: [
        {
          id: 'rd-m12-06-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['The children solving the mystery in a kind way for everyone', 'The children getting in trouble with the garden keeper', 'The raccoon family being taken away from the area', 'The children deciding to close the garden completely'],
          answer: 0,
          feedback: [null, 'The children are not described as getting in trouble.', 'The raccoon family is not taken away in this passage.', 'The garden is not closed in this passage.'],
          why: 'The passage shows the children fixing the problem while also caring for the raccoon family.'
        },
        {
          id: 'rd-m12-06-q2',
          kind: 'detail',
          prompt: 'What did the children do instead of just fixing the fence?',
          choices: ["Called an animal control service","Left a bowl of vegetable scraps near the raccoon's log","Set a trap to catch the raccoons","Built a bigger fence around the whole garden"],
          answer: 1,
          feedback: ["No animal control call is mentioned.",null,"No trap is mentioned here.","No bigger fence is described."],
          why: 'The passage says, "Then they left a small bowl of vegetable scraps near the raccoon\'s log instead."'
        },
        {
          id: 'rd-m12-06-q3',
          kind: 'word',
          prompt: "Benny says, 'Mystery solved.' What does this phrase mean here?",
          choices: ["Something has gone missing again","A new mystery has just started","The puzzle has finally been figured out","The garden keeper is confused"],
          answer: 2,
          feedback: ["Nothing new is described as missing here.","This phrase marks an ending, not a new beginning.",null,"The garden keeper is not described as confused."],
          why: "'Mystery solved' means the puzzle the children have been working on has finally been figured out."
        },
        {
          id: 'rd-m12-06-q4',
          kind: 'inference',
          prompt: 'What can you conclude about the kind of people Henry, Jessie, Violet, and Benny are, based on how they solved this mystery?',
          choices: ["They do not actually care whether the mystery gets solved","They only care about protecting the garden, no matter the cost","They are afraid of raccoons and want them gone completely","They care about solving problems fairly, without hurting the animals involved"],
          answer: 3,
          feedback: ["They clearly work hard throughout to solve the mystery.","Their actions show care for the raccoons, not disregard for cost to them.","Their actions do not show fear, since they approach and help the raccoons.",null],
          why: 'Fixing the fence while also feeding the raccoon family shows the children solving the problem in a way that is fair to both the garden and the animals.'
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m12-t1',
      module: 12,
      week: 23,
      kind: 'weekly',
      readAloud: false,
      title: 'Clues at the Garden',
      text: `Henry and Jessie found three rows of tomatoes missing from the community garden. Only broken stems were left behind.

Jessie noticed small, pointed tracks in the dirt, too small to belong to a person. Near the fence, Violet and Benny found a narrow gap dug under the wire.

Benny also spotted bits of soft, gray fur caught on the wire. That evening, the children made a list of animals that might fit all these clues.`,
      questions: [
        {
          id: 'rd-m12-t1-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['The children gathering clues about who took the garden\'s tomatoes', 'The children planting a brand new row of tomatoes', 'A storm that knocked over the garden fence', 'The children deciding to close the garden early'],
          answer: 0,
          feedback: [null, 'No new planting is described here.', 'No storm is mentioned.', 'Closing the garden is not mentioned.'],
          why: 'The passage follows the children as they find and record one clue after another.'
        },
        {
          id: 'rd-m12-t1-q2',
          kind: 'detail',
          prompt: 'What did Jessie notice in the dirt?',
          choices: ["A torn glove","Small, pointed tracks","A missing shoe","A broken tool"],
          answer: 1,
          feedback: ["No glove is mentioned.",null,"No shoe is mentioned.","No tool is mentioned."],
          why: 'The passage says, "Jessie noticed small, pointed tracks in the dirt."'
        },
        {
          id: 'rd-m12-t1-q3',
          kind: 'detail',
          prompt: 'What did Violet and Benny find near the fence?',
          choices: ["A broken garden gate","A hole cut with scissors","A narrow gap dug under the wire","A pile of leaves"],
          answer: 2,
          feedback: ["No gate is mentioned.","Nothing suggests scissors were used.",null,"No pile of leaves is mentioned."],
          why: 'The passage says, "Violet and Benny found a narrow gap dug under the wire."'
        },
        {
          id: 'rd-m12-t1-q4',
          kind: 'detail',
          prompt: 'What color was the fur Benny found on the wire?',
          choices: ["Black","Brown","White","Gray"],
          answer: 3,
          feedback: ["The passage describes a different color.","The passage describes a different color.","The passage describes a different color.",null],
          why: 'The passage says, "Benny also spotted bits of soft, gray fur caught on the wire."'
        },
        {
          id: 'rd-m12-t1-q5',
          kind: 'inference',
          prompt: 'Based on all the clues in this passage, what can you conclude about the thief?',
          choices: ['It is likely a small animal, not a person', 'It is definitely a neighbor from down the street', 'It is most likely a strong wind', 'There is not enough evidence to guess anything'],
          answer: 0,
          feedback: [null, 'No neighbor is mentioned anywhere in the clues.', 'Wind would not leave tracks or fur.', 'The tracks, gap size, and fur together do point toward something.'],
          why: 'Small tracks, a narrow gap, and soft fur all point toward a small animal rather than a person.'
        },
        {
          id: 'rd-m12-t1-q6',
          kind: 'word',
          prompt: "The passage says the tracks were 'too small to belong to a person.' What does this phrase tell the reader?",
          choices: ["The tracks were made very carefully","The tracks rule out a person as the culprit","The tracks belong to Henry or Jessie","The tracks are not actually real tracks"],
          answer: 1,
          feedback: ["Carefulness is not what this phrase describes.",null,"The children are the ones finding the tracks, not making them.","The passage treats the tracks as real evidence."],
          why: "Saying the tracks were 'too small to belong to a person' directly rules out a person as the one who left them."
        }
      ]
    },
    {
      id: 'rd-m12-t2',
      module: 12,
      week: 24,
      kind: 'weekly',
      readAloud: false,
      title: 'The Raccoon Family',
      text: `The children hid and waited until they finally saw the thief: a raccoon with a striped tail and a mask-like patch of fur around each eye.

Instead of eating the tomato, the raccoon carried it back through the gap in the fence. The children followed at a distance and found three raccoon kits waiting in a hollow log.

The children fixed the fence gap and left vegetable scraps near the log instead. "Mystery solved," Benny said, "and nobody has to go hungry, either."`,
      questions: [
        {
          id: 'rd-m12-t2-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ["The children deciding to give up on the mystery","The raccoon being chased completely out of the area","The children discovering and kindly solving the garden mystery","A second animal joining the first raccoon at the garden"],
          answer: 2,
          feedback: ["The children do not give up; they solve it.","The raccoon is not chased away in this passage.",null,"No second animal is introduced here."],
          why: 'The passage shows the children identifying the raccoon and then solving the problem kindly.'
        },
        {
          id: 'rd-m12-t2-q2',
          kind: 'detail',
          prompt: 'What two features helped the children identify the animal as a raccoon?',
          choices: ["A long snout and a loud bark","Long ears and a fluffy white tail","Antlers and brown fur","A striped tail and a mask-like patch of fur around its eyes"],
          answer: 3,
          feedback: ["A bark is not described here.","Ears and a white tail are not described here.","Antlers are not described here.",null],
          why: 'The passage says, "a raccoon with a striped tail and a mask-like patch of fur around each eye."'
        },
        {
          id: 'rd-m12-t2-q3',
          kind: 'detail',
          prompt: 'Where did the children find the raccoon kits?',
          choices: ['Waiting in a hollow log', 'Hiding under the garden shed', 'Inside a pile of leaves', 'Behind the garden gate'],
          answer: 0,
          feedback: [null, 'No shed hiding spot is described here.', 'No leaf pile is described here.', 'No garden gate location is described here.'],
          why: 'The passage says, "found three raccoon kits waiting in a hollow log."'
        },
        {
          id: 'rd-m12-t2-q4',
          kind: 'detail',
          prompt: 'What did the children do instead of chasing the raccoon family away completely?',
          choices: ["Reported the raccoons to animal control","Fixed the fence gap and left food near the log","Built a trap near the hollow log","Moved the entire garden to a new location"],
          answer: 1,
          feedback: ["No animal control call is mentioned.",null,"No trap is mentioned.","No garden move is described."],
          why: 'The passage says, "The children fixed the fence gap and left vegetable scraps near the log instead."'
        },
        {
          id: 'rd-m12-t2-q5',
          kind: 'inference',
          prompt: 'What can you conclude about why the raccoon was taking tomatoes in the first place?',
          choices: ["She was simply curious about the garden","She wanted to build a nest from the tomatoes","She needed to feed her hungry kits","She was being chased by another animal"],
          answer: 2,
          feedback: ["Curiosity alone does not explain carrying food back to a den.","Nothing suggests a nest built from tomatoes.",null,"No other animal chasing her is mentioned."],
          why: 'Carrying the tomato straight to her waiting kits shows the raccoon was gathering food to feed her family.'
        },
        {
          id: 'rd-m12-t2-q6',
          kind: 'word',
          prompt: "Benny says, 'nobody has to go hungry, either.' What does the word 'either' suggest here?",
          choices: ["That the raccoon family has already left the area","That Benny is still hungry himself","That the garden will now go without food","That both the garden and the raccoon family are now taken care of"],
          answer: 3,
          feedback: ["Nothing suggests the raccoon family has left.","Benny's own hunger is not the subject here.","The opposite is true — food is being provided.",null],
          why: "'Either' points back to the garden being protected and adds that the raccoon family is cared for too, so both sides come out all right."
        }
      ]
    }
  ],
  quarterTest: {
    id: 'rd-q3-exam',
    quarter: 3,
    kind: 'quarter',
    readAloud: false,
    parts: [
      {
        id: 'rd-q3-exam-p1',
        title: 'The Missing Watering Can',
        text: `Every afternoon, Mr. Alvarez waters the tomatoes using a bright red watering can. One Tuesday, the can was gone.

Mr. Alvarez searched near the shed, but he found only a smooth, round dent in the soft dirt. The dent was shaped like the bottom of his can.

Nearby, he spotted a single bicycle tire track leading out of the garden. Many people believe bicycles should not be allowed in community gardens at all, though that is simply an opinion.

Mr. Alvarez followed the tire track to his neighbor's porch. There sat his red watering can, right where his neighbor had borrowed it the day before and forgotten to mention it.`,
        questions: [
          {
            id: 'rd-q3-exam-p1-q1',
            kind: 'main',
            prompt: 'What is this passage mostly about?',
            choices: ['Mr. Alvarez using clues to find his missing watering can', 'Mr. Alvarez planting a brand new garden', 'A storm that damaged Mr. Alvarez\'s shed', 'Mr. Alvarez buying a new bicycle'],
            answer: 0,
            feedback: [null, 'No new garden planting is described.', 'No storm is mentioned.', 'No bicycle purchase is mentioned.'],
            why: 'The passage follows Mr. Alvarez from noticing the missing can to finding it using clues.'
          },
          {
            id: 'rd-q3-exam-p1-q2',
            kind: 'detail',
            prompt: 'What shape was the dent Mr. Alvarez found in the dirt?',
            choices: ["Long and thin, like a shovel","Smooth and round, like the bottom of his can","Square, like a small box","Jagged, like a broken branch"],
            answer: 1,
            feedback: ["A shovel shape is not described here.",null,"A square shape is not described here.","A jagged shape is not described here."],
            why: 'The passage says, "a smooth, round dent in the soft dirt. The dent was shaped like the bottom of his can."'
          },
          {
            id: 'rd-q3-exam-p1-q3',
            kind: 'detail',
            prompt: 'What led Mr. Alvarez to his neighbor\'s porch?',
            choices: ["Footprints matching his neighbor's shoes","A note left near the shed","A bicycle tire track leading out of the garden","A phone call from his neighbor"],
            answer: 2,
            feedback: ["No footprints are mentioned.","No note is mentioned.",null,"No phone call is mentioned."],
            why: 'The passage says, "he spotted a single bicycle tire track leading out of the garden" and that he "followed the tire track to his neighbor\'s porch."'
          },
          {
            id: 'rd-q3-exam-p1-q4',
            kind: 'word',
            prompt: "The passage says Mr. Alvarez's neighbor had 'borrowed' the can. What does this word mean?",
            choices: ["Built something completely new","Bought something from a store","Thrown something away by accident","Taken something with plans to give it back"],
            answer: 3,
            feedback: ["Nothing new was built in this passage.","No purchase is described here.","The can was not thrown away; it was found intact.",null],
            why: "'Borrowed' means taking something with the intention of returning it, which fits the neighbor simply forgetting to mention it, not stealing it."
          },
          {
            id: 'rd-q3-exam-p1-q5',
            kind: 'inference',
            prompt: 'What can you conclude caused the round dent in the dirt?',
            choices: ['The watering can was likely set down there before being moved', 'A ball rolled through the garden', 'An animal dug a hole in that spot', 'The dent has nothing to do with the missing can'],
            answer: 0,
            feedback: [null, 'A ball is not mentioned or suggested here.', 'The dent is described as smooth and shaped like the can, not like a dug hole.', 'The shape closely matches the can, so a connection is very likely.'],
            why: "A dent shaped exactly like the bottom of the can, in the very spot it usually sits, lets the reader conclude the can was set down there before it disappeared."
          },
          {
            id: 'rd-q3-exam-p1-q6',
            kind: 'inference',
            prompt: 'Which sentence in the passage is an OPINION, not a fact?',
            choices: ["'Mr. Alvarez waters the tomatoes using a bright red watering can' is a fact","'Bicycles should not be allowed in community gardens at all' is a statement of opinion","'He found only a smooth, round dent in the soft dirt' is a fact","'He spotted a single bicycle tire track' is a fact"],
            answer: 1,
            feedback: ["This sentence states something that can be checked and proven true.",null,"This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true."],
            why: 'The passage says, "Many people believe bicycles should not be allowed in community gardens at all, though that is simply an opinion."'
          }
        ]
      },
      {
        id: 'rd-q3-exam-p2',
        title: 'Why the Bees Came Back',
        text: `Last spring, the garden had almost no bees. Without bees, the flowers could not turn into fruit.

Mr. Alvarez decided to plant a new row of lavender along the fence. He chose lavender on purpose, because bees are drawn to its strong smell and bright purple color.

Within two weeks, bees returned to the garden in large numbers. Soon after, the tomato plants were covered in fruit again.

This happened because the lavender attracted the bees, and the bees then visited the tomato flowers too, carrying pollen from one flower to the next.`,
        questions: [
          {
            id: 'rd-q3-exam-p2-q1',
            kind: 'main',
            prompt: 'What is this passage mostly about?',
            choices: ["A new type of tomato Mr. Alvarez discovered","How to build a beehive from scratch","How planting lavender brought the bees, and the fruit, back to the garden","The history of beekeeping around the world"],
            answer: 2,
            feedback: ["No new tomato type is introduced.","No beehive-building steps are given.",null,"Beekeeping history is not discussed here."],
            why: 'The passage explains the chain of events from planting lavender to the return of fruit.'
          },
          {
            id: 'rd-q3-exam-p2-q2',
            kind: 'detail',
            prompt: 'Why did Mr. Alvarez choose to plant lavender specifically?',
            choices: ["Because lavender was the cheapest plant available","Because lavender needs very little water","Because lavender grows faster than tomatoes","Because bees are drawn to its strong smell and bright color"],
            answer: 3,
            feedback: ["Cost is not discussed in this passage.","Water needs are not discussed in this passage.","Growth speed is not discussed in this passage.",null],
            why: 'The passage says, "He chose lavender on purpose, because bees are drawn to its strong smell and bright purple color."'
          },
          {
            id: 'rd-q3-exam-p2-q3',
            kind: 'detail',
            prompt: 'What happened within two weeks of planting the lavender?',
            choices: ['Bees returned to the garden in large numbers', 'The lavender itself died from the cold', 'The tomato plants had to be replanted', 'Mr. Alvarez removed the lavender again'],
            answer: 0,
            feedback: [null, 'No cold damage is mentioned.', 'No replanting of tomatoes is mentioned.', 'The lavender is not removed in this passage.'],
            why: 'The passage says, "Within two weeks, bees returned to the garden in large numbers."'
          },
          {
            id: 'rd-q3-exam-p2-q4',
            kind: 'word',
            prompt: "The passage says bees carry 'pollen' from one flower to the next. Based on the passage, what does this word likely refer to?",
            choices: ["A type of insect that lives in flowers","A substance flowers need passed between them to grow fruit","A tool gardeners use to water plants","A color that attracts bees to a flower"],
            answer: 1,
            feedback: ["Pollen is described as something carried, not a living insect.",null,"No watering tool is discussed here.","Color is discussed separately from pollen in this passage."],
            why: "The passage links carrying pollen directly to the tomato plants becoming 'covered in fruit again,' showing pollen is what flowers need passed between them to produce fruit."
          },
          {
            id: 'rd-q3-exam-p2-q5',
            kind: 'inference',
            prompt: 'Why did the tomato plants produce fruit again after the lavender was planted?',
            choices: ["Mr. Alvarez secretly planted new tomato seeds too","The lavender itself turned into tomatoes over time","The bees that came for the lavender also visited and pollinated the tomato flowers","The weather simply improved around the same time"],
            answer: 2,
            feedback: ["No secret replanting is mentioned.","Lavender and tomatoes are different plants and cannot turn into one another.",null,"Weather is not mentioned anywhere in this passage."],
            why: 'The passage states directly that the lavender attracted bees, and those bees then carried pollen between flowers, which is why the fruit returned.'
          },
          {
            id: 'rd-q3-exam-p2-q6',
            kind: 'detail',
            prompt: 'What was the effect of the garden having almost no bees last spring?',
            choices: ["Mr. Alvarez stopped gardening completely","The lavender grew out of control","The garden fence fell down","The flowers could not turn into fruit"],
            answer: 3,
            feedback: ["Mr. Alvarez continues gardening throughout the passage.","Lavender had not even been planted yet at that point.","No fence problem is mentioned.",null],
            why: 'The passage says, "Without bees, the flowers could not turn into fruit," explaining the effect of the missing bees.'
          }
        ]
      }
    ]
  }
};
