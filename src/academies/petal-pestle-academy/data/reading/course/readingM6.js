// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 6 · HERBS IN THE KITCHEN · Quarter 2, weeks 11-12
//
// New skill: COMPARE AND CONTRAST. Modules 1-5 covered a surprising-teller
// story, an informational theme, a where-people-live theme, order of events,
// and problem and solution. This is the natural next step in sequence. The
// herbalist thread keeps running on purpose (Gigi's standing preference):
// every lesson puts two real kitchen herbs side by side and asks what is the
// same and what is different.
//
// Measured by analyse() against the Quarter 2 cap: 12 words a sentence, 7%
// long words (lib/readingCaps.js). No floor in Q2.
// ---------------------------------------------------------------------------

export const READING_M6 = {
  id: 'rd-m6',
  module: 6,
  quarter: 2,
  title: 'Herbs in the Kitchen',
  genre: 'nonfiction',
  skill: 'compare and contrast',
  khanWatch: null,
  book: {
    title: "Errol's Garden",
    author: 'Gillian Hibbs',
    publisher: "Child's Play",
    ages: 'Interest age 4-6, reading age 5+ (Booktrust)',
    note: 'A boy turns a neglected rooftop space into a garden that brings his whole building together.',
    verifiedOn: '2026-11-30',
    source: 'https://www.booktrust.org.uk/book-recommendations/bookfinder/errols-garden/'
  },
  lessons: [
    {
      id: 'rd-m6-01',
      module: 6,
      week: 11,
      day: 1,
      title: 'Two Different Leaves',
      skill: 'compare and contrast',
      text: `Deja helped her grandmother in the kitchen every Saturday. Today, two plants sat side by side on the counter.

One had wide, dark green leaves. The other had small, round leaves. Grandma picked up the first plant. "This is basil," she said. "It smells sweet, almost like licorice."

She picked up the second plant. "This is mint," she said. "Smell it. It is sharp and cool."

Deja sniffed both leaves. The basil smelled warm and sweet. The mint smelled cold and fresh. They looked different. They smelled different too.

"Which one goes in spaghetti sauce?" Grandma asked. Deja pointed to the basil. She was learning to tell the herbs apart.`,
      questions: [
        {
          id: 'rd-m6-01-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Deja comparing two different herbs, basil and mint', 'Deja making spaghetti sauce alone', 'Grandma buying new pots', 'Deja planting seeds outside'],
          answer: 0,
          feedback: [null, 'No sauce is cooked in this passage.', 'No pots are bought here.', 'Planting is not described here.'],
          why: 'The whole passage compares how basil and mint look and smell.'
        },
        {
          id: 'rd-m6-01-q2',
          kind: 'detail',
          prompt: 'How does the text say mint smells?',
          choices: ['Sweet, like licorice', 'Sharp and cool', 'Like spaghetti sauce', 'Like dirt'],
          answer: 1,
          feedback: ["That describes basil's smell, not mint's.", null, 'Sauce is not a smell described here.', 'Dirt is not mentioned.'],
          why: "Grandma says mint is 'sharp and cool' when Deja smells it."
        },
        {
          id: 'rd-m6-01-q3',
          kind: 'word',
          prompt: "The passage says basil smells 'warm and sweet' while mint smells 'cold and fresh.' What does this comparison show?",
          choices: ['The two herbs look exactly the same', 'Deja cannot tell the herbs apart', 'The two herbs have very different smells', 'Mint is a kind of basil'],
          answer: 2,
          feedback: ['They look different too, not the same.', 'She is learning the difference, not failing.', null, 'Mint and basil are different plants, not the same kind.'],
          why: 'Comparing warm-and-sweet to cold-and-fresh shows exactly how different the two smells are.'
        },
        {
          id: 'rd-m6-01-q4',
          kind: 'inference',
          prompt: 'Why does Grandma ask Deja which herb goes in spaghetti sauce at the end?',
          choices: ['To tell Deja she answered wrong', 'To change the subject to mint', 'To get rid of the basil plant', 'To check if Deja learned to tell the herbs apart'],
          answer: 3,
          feedback: ['Deja answers correctly; it is a check, not a correction.', 'The subject stays on basil, not mint.', 'No plant is thrown away.', null],
          why: 'The whole lesson has been teaching Deja to tell basil and mint apart, so the question at the end checks what she learned.'
        }
      ]
    },
    {
      id: 'rd-m6-02',
      module: 6,
      week: 11,
      day: 2,
      title: 'Same Job, Different Herb',
      skill: 'compare and contrast',
      text: `The next Saturday, Grandma set out two small jars. One held dried rosemary. The other held dried thyme.

"Both of these go on roasted chicken," Grandma said. "But they are not the same."

She rubbed a pinch of rosemary between her fingers. The needles were long and stiff, like tiny pine branches. The smell was strong and piney.

Then she rubbed a pinch of thyme. The leaves were tiny and soft. The smell was lighter, almost lemony.

"Rosemary is bold," Grandma said. "A little goes a long way. Thyme is gentler. You can use more of it."

Deja smelled both jars again. Same chicken. Same oven. Two very different herbs.`,
      questions: [
        {
          id: 'rd-m6-02-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Rosemary and thyme both used on chicken, but very different herbs', 'Deja cooking chicken by herself', 'Grandma buying new jars', 'A recipe for lemon chicken'],
          answer: 0,
          feedback: [null, 'Grandma does the explaining; Deja is learning.', 'The jars are already full; none are bought here.', 'No full recipe is given.'],
          why: 'The passage compares rosemary and thyme side by side, even though both are used for the same dish.'
        },
        {
          id: 'rd-m6-02-q2',
          kind: 'detail',
          prompt: "How does the passage describe rosemary's shape?",
          choices: ['Tiny and soft', 'Long and stiff, like tiny pine branches', 'Round like a coin', 'Flat and wide'],
          answer: 1,
          feedback: ['That describes thyme, not rosemary.', null, 'No coin shape is mentioned.', 'No flat, wide shape is mentioned.'],
          why: "The passage says rosemary needles were 'long and stiff, like tiny pine branches.'"
        },
        {
          id: 'rd-m6-02-q3',
          kind: 'word',
          prompt: "Grandma says rosemary is 'bold' and 'a little goes a long way.' What does this tell you about rosemary's flavor?",
          choices: ['It has almost no flavor at all', 'It needs to be used in huge amounts', 'It has a strong flavor, so only a small amount is needed', 'It tastes exactly like thyme'],
          answer: 2,
          feedback: ['Bold means strong, not weak.', 'The passage says a little is enough, not a lot.', null, 'The passage says the two herbs are different.'],
          why: "'Bold' and 'a little goes a long way' both point to a strong flavor that needs only a small amount."
        },
        {
          id: 'rd-m6-02-q4',
          kind: 'inference',
          prompt: 'Why might Grandma want Deja to smell both jars again at the end?',
          choices: ['To trick Deja into forgetting rosemary', 'To end the lesson with a joke', 'To see if Deja still likes chicken', 'To help Deja remember how different the two smells really are'],
          answer: 3,
          feedback: ['Nothing is trying to trick her.', 'No joke is told here.', 'Her feelings about chicken are not the point.', null],
          why: "Smelling both jars again right after comparing them helps the difference stick in Deja's memory."
        }
      ]
    },
    {
      id: 'rd-m6-03',
      module: 6,
      week: 11,
      day: 3,
      title: 'Fresh or Dried',
      skill: 'compare and contrast',
      text: `On Sunday, Deja found two bags of basil in the kitchen. One bag held fresh, green basil leaves. The other bag held small, dry, crumbled basil.

"Why are there two kinds?" Deja asked.

"Fresh basil is soft and full of water," Grandma said. "It goes bad in about a week. Dried basil is tougher. It can sit in a jar for a year."

"Which one tastes stronger?" Deja asked.

"Fresh basil tastes brighter, but you need a lot of it," Grandma said. "Dried basil is weaker per leaf, but it is packed tighter. A small spoonful of dried basil can equal a big handful of fresh."

Deja looked at both bags. Same plant. Very different jobs in the kitchen.`,
      questions: [
        {
          id: 'rd-m6-03-q1',
          kind: 'main',
          prompt: 'What is this passage comparing?',
          choices: ['Fresh basil and dried basil', 'Basil and mint', 'Rosemary and thyme', 'Two different kitchens'],
          answer: 0,
          feedback: [null, 'Mint is not part of this passage.', 'Rosemary and thyme are not part of this passage.', 'Only one kitchen is shown.'],
          why: 'The whole passage compares fresh basil to dried basil.'
        },
        {
          id: 'rd-m6-03-q2',
          kind: 'detail',
          prompt: 'How long does Grandma say fresh basil lasts?',
          choices: ['A year', 'About a week', 'One day', 'It never goes bad'],
          answer: 1,
          feedback: ['A year is how long dried basil lasts, not fresh.', null, 'One day is not mentioned.', 'The passage says it does go bad.'],
          why: "Grandma says fresh basil 'goes bad in about a week.'"
        },
        {
          id: 'rd-m6-03-q3',
          kind: 'word',
          prompt: "The passage says dried basil is 'packed tighter.' What does this mean?",
          choices: ['Dried basil has no flavor at all', 'Dried basil is bigger than fresh basil', 'A small amount of dried basil holds a lot of flavor', 'Dried basil is always wet'],
          answer: 2,
          feedback: ['It still has flavor, just concentrated.', 'Dried basil is smaller, not bigger.', null, 'Dried basil is described as tougher and dry, not wet.'],
          why: "'Packed tighter' explains why a small spoonful of dried basil can equal a big handful of fresh basil."
        },
        {
          id: 'rd-m6-03-q4',
          kind: 'inference',
          prompt: 'Why might a cook choose dried basil over fresh basil?',
          choices: ['Dried basil tastes nothing like basil', 'Fresh basil never runs out', 'Dried basil is illegal to use fresh', 'Dried basil lasts much longer in the kitchen'],
          answer: 3,
          feedback: ['It is still basil flavor, just different.', 'Fresh basil goes bad quickly, so it does run out.', 'Nothing here is about legality.', null],
          why: "Since dried basil 'can sit in a jar for a year,' a cook might choose it so it does not spoil as fast as fresh basil."
        }
      ]
    },
    {
      id: 'rd-m6-04',
      module: 6,
      week: 12,
      day: 1,
      title: 'Mint for Tea, Mint for Salad',
      skill: 'compare and contrast',
      text: `Grandma grew two kinds of mint in small pots. One was spearmint. The other was peppermint.

"They look almost the same," Deja said.

"Look closer," Grandma said. "Spearmint leaves are smoother. Peppermint leaves are a little fuzzy and have a purple stem."

Deja touched both leaves. She could feel the difference now.

"Spearmint is milder," Grandma said. "I use it in salads and fruit. Peppermint is stronger. I use it for tea, because hot water pulls out that sharp, cool taste."

Deja tasted a small spearmint leaf, then a small peppermint leaf. "Peppermint is way stronger," she said.

"Now you know why we do not use peppermint in salad," Grandma said. "It would take over every bite."`,
      questions: [
        {
          id: 'rd-m6-04-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Comparing spearmint and peppermint, and how each is used', 'Deja planting a new garden', 'Grandma making fruit salad alone', 'A recipe for mint tea'],
          answer: 0,
          feedback: [null, 'No planting happens in this passage.', 'Deja tastes the mint too; it is not Grandma alone.', 'No full tea recipe is given.'],
          why: 'The passage compares how spearmint and peppermint look, taste, and get used.'
        },
        {
          id: 'rd-m6-04-q2',
          kind: 'detail',
          prompt: 'How does the passage say peppermint leaves look different from spearmint?',
          choices: ['Peppermint leaves are smooth and shiny', 'Peppermint leaves are a little fuzzy with a purple stem', 'Peppermint leaves are bright red', 'Peppermint leaves have thorns'],
          answer: 1,
          feedback: ['Smooth describes spearmint, not peppermint.', null, 'No red color is mentioned.', 'No thorns are mentioned.'],
          why: "Grandma says, 'Peppermint leaves are a little fuzzy and have a purple stem.'"
        },
        {
          id: 'rd-m6-04-q3',
          kind: 'word',
          prompt: "The passage says peppermint has a 'sharp, cool taste.' Based on the passage, why is peppermint used in tea instead of salad?",
          choices: ['Because tea is always served cold', 'Because peppermint does not grow near the kitchen', "Because its strong taste would take over a salad, but works well in hot tea", 'Because peppermint cannot be eaten raw'],
          answer: 2,
          feedback: ['Tea here is hot, not cold.', 'Both mints grow in pots nearby.', null, 'Deja tastes a raw peppermint leaf in the passage.'],
          why: "Grandma explains peppermint is strong enough to 'take over every bite' of salad, but its sharp taste works well in hot tea."
        },
        {
          id: 'rd-m6-04-q4',
          kind: 'inference',
          prompt: "Why does Deja say 'Peppermint is way stronger' after tasting both leaves?",
          choices: ['Because Grandma told her the answer first', 'Because peppermint grows taller', 'Because spearmint was sour', 'Because she noticed the real taste difference for herself'],
          answer: 3,
          feedback: ['Grandma explains before, but Deja confirms it by tasting.', 'Height is not discussed.', 'Sourness is not mentioned.', null],
          why: 'Deja tastes both leaves herself and then describes the difference, showing she experienced it directly, not just repeated what she was told.'
        }
      ]
    },
    {
      id: 'rd-m6-05',
      module: 6,
      week: 12,
      day: 2,
      title: 'Which Herb Would You Choose?',
      skill: 'compare and contrast — applying it',
      text: `Grandma gave Deja a small test. "Here are two recipes," she said. "Tell me which herb fits each one."

The first recipe was tomato soup. It needed a sweet, warm herb. Deja thought about basil's warm, sweet smell.

"Basil," Deja said. Grandma nodded.

The second recipe was roasted chicken. It needed a bold herb that could stand up to a long time in the oven.

Deja thought about rosemary's strong, piney smell. She thought about how a little rosemary goes a long way.

"Rosemary," Deja said.

"You compared what each herb does best," Grandma said. "That is exactly how real cooks choose."`,
      questions: [
        {
          id: 'rd-m6-05-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Deja using what she learned to choose the right herb for each recipe', 'Grandma cooking both recipes alone', 'Deja failing the test', 'A new herb Deja has never heard of'],
          answer: 0,
          feedback: [null, 'Deja does the choosing, not Grandma alone.', 'Deja gets both answers right.', 'Both herbs named were already taught before this lesson.'],
          why: 'The passage shows Deja applying earlier lessons about basil and rosemary to pick the right herb each time.'
        },
        {
          id: 'rd-m6-05-q2',
          kind: 'detail',
          prompt: 'Which herb did Deja choose for the tomato soup?',
          choices: ['Rosemary', 'Basil', 'Mint', 'Thyme'],
          answer: 1,
          feedback: ['Rosemary was chosen for the chicken.', null, 'Mint is not part of this passage.', 'Thyme is not part of this passage.'],
          why: "Deja says 'Basil' right after thinking about its warm, sweet smell matching the soup."
        },
        {
          id: 'rd-m6-05-q3',
          kind: 'word',
          prompt: "The passage says the chicken recipe needed a herb that could 'stand up to a long time in the oven.' What does this phrase mean?",
          choices: ['The herb needed to be planted standing up', 'The herb needed to taste sweet', "The herb's flavor needed to last through a long cooking time", 'The herb needed to be very tall'],
          answer: 2,
          feedback: ['This is about flavor lasting, not planting.', 'Sweetness fits the soup herb, not this one.', null, 'Height is not what is meant here.'],
          why: "'Stand up to' a long oven time means the flavor needs to stay strong instead of fading away during cooking."
        },
        {
          id: 'rd-m6-05-q4',
          kind: 'inference',
          prompt: "Why does Grandma say Deja is choosing herbs 'exactly how real cooks choose'?",
          choices: ['Because Deja guessed randomly', 'Because Deja only used one herb the whole time', 'Because Deja memorized a list without thinking', "Because Deja compared each herb's qualities to what each recipe actually needed"],
          answer: 3,
          feedback: ['She reasoned it out, not guessed.', 'She used two different herbs.', 'She thought it through, not just memorized.', null],
          why: "Deja matched basil's sweetness to the soup and rosemary's boldness to the chicken — comparing qualities to needs is how real cooks decide."
        }
      ]
    },
    {
      id: 'rd-m6-06',
      module: 6,
      week: 12,
      day: 3,
      title: 'A Whole Garden of Differences',
      skill: 'compare and contrast — looking back',
      text: `By the end of the month, Deja knew five herbs by sight, smell, and taste.

She could tell basil from mint. She could tell rosemary from thyme. She knew when to use fresh herbs and when dried ones worked better.

Her little cousin Tomas visited one afternoon. He picked up a sprig of mint. "What is this?" he asked.

Deja smiled. "Let me show you how to tell herbs apart," she said.

She held up mint next to basil. "Smell this one. Now smell this one. See how different they are?"

Tomas sniffed both leaves slowly. "They really are different," he said, surprised.

"That is the trick," Deja said. "You compare them side by side. Then you notice everything."`,
      questions: [
        {
          id: 'rd-m6-06-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Deja teaching her cousin how to compare herbs the way she learned', 'Tomas growing his own herb garden', 'Deja forgetting what rosemary smells like', 'A trip to the store for new herbs'],
          answer: 0,
          feedback: [null, 'No garden of his own is mentioned.', 'She remembers clearly and teaches him.', 'No store trip happens here.'],
          why: 'The passage shows Deja passing on the comparing skill she learned all month to her cousin Tomas.'
        },
        {
          id: 'rd-m6-06-q2',
          kind: 'detail',
          prompt: 'What does Tomas pick up at the start?',
          choices: ['A sprig of basil', 'A sprig of mint', 'A jar of dried rosemary', 'A tomato'],
          answer: 1,
          feedback: ['Basil is not what he picks up first.', null, 'No jar of rosemary is picked up here.', 'No tomato appears in this passage.'],
          why: "The passage says, 'He picked up a sprig of mint.'"
        },
        {
          id: 'rd-m6-06-q3',
          kind: 'word',
          prompt: "Deja says, 'You compare them side by side. Then you notice everything.' What does this tell you about comparing things?",
          choices: ['Comparing things is only for grown-ups', 'Comparing only works with herbs, nothing else', 'Looking at two things together helps you notice details you might otherwise miss', 'You should never compare two things at once'],
          answer: 2,
          feedback: ['Deja, a kid, is the one comparing here.', 'The skill could work for other things too, though the passage only shows herbs.', null, 'The whole lesson is about comparing two things at once.'],
          why: "Deja explains that putting two things side by side is exactly what helps you 'notice everything' about each one."
        },
        {
          id: 'rd-m6-06-q4',
          kind: 'inference',
          prompt: 'Why might Deja feel proud at the end of this passage?',
          choices: ['Because she finally got a new herb garden', 'Because Tomas liked mint the best', 'Because Grandma praised her cooking', 'Because she was able to teach someone else the skill she worked all month to learn'],
          answer: 3,
          feedback: ['No new garden is given to her here.', 'His favorite herb is not stated.', 'Grandma does not appear in this passage.', null],
          why: 'Teaching Tomas shows Deja has mastered comparing herbs well enough to explain it to someone new — a sign of real understanding.'
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m6-t1',
      module: 6,
      week: 11,
      kind: 'weekly',
      readAloud: false,
      title: "Grandma's Kitchen and Ms. Patel's Kitchen",
      text: `Deja visited her neighbor, Ms. Patel, one Saturday. Ms. Patel grew herbs too, but her kitchen looked different from Grandma's.

Grandma kept her herbs in small clay pots on the windowsill. Ms. Patel kept hers in a tall rack by the stove, each herb in its own glass jar.

"I like to see the fresh plant growing," Grandma always said. Ms. Patel mostly used dried herbs instead.

"Dried herbs last longer in my busy kitchen," Ms. Patel explained. "I cook fast, so I grab a jar and go."

Both kitchens smelled wonderful. Both cooks loved their herbs. They simply organized them in different ways.

Deja realized there was more than one right way to keep herbs close at hand.`,
      questions: [
        {
          id: 'rd-m6-t1-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Comparing how Grandma and Ms. Patel each keep and use their herbs', 'Ms. Patel growing vegetables instead of herbs', "Grandma visiting Ms. Patel's old house", 'A new herb neither of them has tried'],
          answer: 0,
          feedback: [null, 'Herbs, not vegetables, are what both grow.', "The visit happens at Ms. Patel's kitchen as it is now, not an old house.", 'No new, unknown herb is introduced.'],
          why: "The whole passage sets Grandma's way of keeping herbs side by side with Ms. Patel's different way."
        },
        {
          id: 'rd-m6-t1-q2',
          kind: 'detail',
          prompt: 'How does Grandma keep her herbs?',
          choices: ['In a tall rack by the stove', 'In small clay pots on the windowsill', 'In the freezer', 'In paper bags'],
          answer: 1,
          feedback: ["That describes Ms. Patel's rack, not Grandma's pots.", null, 'No freezer is mentioned.', 'No paper bags are mentioned.'],
          why: "The passage says Grandma 'kept her herbs in small clay pots on the windowsill.'"
        },
        {
          id: 'rd-m6-t1-q3',
          kind: 'detail',
          prompt: 'Why does Ms. Patel prefer dried herbs?',
          choices: ['She does not like the smell of fresh herbs', 'She has no room for pots', 'Dried herbs last longer and are quick to grab in her busy kitchen', 'Dried herbs are cheaper to buy'],
          answer: 2,
          feedback: ['Both kitchens are said to smell wonderful.', 'Room for pots is not discussed.', null, 'Cost is never mentioned.'],
          why: "Ms. Patel says, 'Dried herbs last longer in my busy kitchen... I grab a jar and go.'"
        },
        {
          id: 'rd-m6-t1-q4',
          kind: 'detail',
          prompt: 'What is the same about both Grandma and Ms. Patel?',
          choices: ['They both keep herbs in jars', 'They both grow only mint', 'They both have busy kitchens all day', 'They both love their herbs and their kitchens smell wonderful'],
          answer: 3,
          feedback: ['Only Ms. Patel uses jars; Grandma uses pots.', 'Mint is not the only herb mentioned for either.', "Only Ms. Patel's kitchen is called busy.", null],
          why: "The passage says, 'Both kitchens smelled wonderful. Both cooks loved their herbs.'"
        },
        {
          id: 'rd-m6-t1-q5',
          kind: 'inference',
          prompt: 'What does Deja realize by the end of the passage?',
          choices: ['There is more than one right way to keep herbs close at hand', "Ms. Patel's way is the only correct way", 'Grandma should switch to dried herbs only', 'Fresh herbs are never useful in cooking'],
          answer: 0,
          feedback: [null, 'The passage says both ways work, not just one.', 'No switch is suggested.', 'Fresh herbs are shown working well for Grandma.'],
          why: "The last line states directly, 'there was more than one right way to keep herbs close at hand.'"
        },
        {
          id: 'rd-m6-t1-q6',
          kind: 'word',
          prompt: "The passage says Ms. Patel 'cooks fast.' What does this tell you about why she likes dried herbs?",
          choices: ['Dried herbs take longer to prepare than fresh ones', 'Dried herbs are quick to grab, which fits a fast way of cooking', 'Fast cooking means she never uses herbs', 'Dried herbs need to be watered first'],
          answer: 1,
          feedback: ['The passage says the opposite — dried herbs are quick.', null, 'She uses herbs often in her cooking.', 'Dried herbs do not need watering; that is for fresh plants.'],
          why: "Because Ms. Patel 'cooks fast,' grabbing a ready jar of dried herbs fits her kitchen better than tending fresh pots."
        }
      ]
    },
    {
      id: 'rd-m6-t2',
      module: 6,
      week: 12,
      kind: 'weekly',
      readAloud: false,
      title: 'Summer Herbs, Winter Herbs',
      text: `In summer, Deja's garden was full of fresh herbs. She could pick basil, mint, and thyme any time she wanted.

In winter, the garden plants died back. The pots sat empty and brown.

"Does that mean no herbs all winter?" Deja asked.

"Not at all," Grandma said. She opened a cupboard full of jars. Every jar held herbs dried over the summer. "We dried extra all season so winter cooking would not be plain."

In summer, Deja snipped a sprig fresh from the plant. In winter, she opened a jar and took a pinch instead.

"Same herbs," Grandma said. "Just a different season, and a different way of keeping them ready."

Deja understood now why Grandma always dried extra herbs in July and August, even when the garden was bursting with fresh ones.`,
      questions: [
        {
          id: 'rd-m6-t2-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Deja growing herbs for the very first time', 'A recipe using only winter herbs', 'Comparing how Deja uses herbs in summer versus winter', 'Grandma throwing away the summer herbs'],
          answer: 2,
          feedback: ['She has clearly grown herbs before.', 'No single recipe is given.', null, 'The herbs are dried and kept, not thrown away.'],
          why: 'The passage compares picking fresh herbs in summer to using dried herbs from jars in winter.'
        },
        {
          id: 'rd-m6-t2-q2',
          kind: 'detail',
          prompt: 'What happens to the garden pots in winter?',
          choices: ['They grow even more herbs', 'They get replaced with new ones', 'They turn into dried herb jars', 'They sit empty and brown'],
          answer: 3,
          feedback: ['The opposite happens; the plants die back.', 'No new pots are bought.', 'The jars are separate from the pots.', null],
          why: "The passage says, 'the pots sat empty and brown.'"
        },
        {
          id: 'rd-m6-t2-q3',
          kind: 'detail',
          prompt: 'Why did Grandma dry extra herbs during the summer?',
          choices: ['So winter cooking would not be plain, since fresh herbs would not be available', 'Because dried herbs taste better than fresh ones', 'Because she ran out of pots for fresh herbs', 'Because Deja asked her to'],
          answer: 0,
          feedback: [null, 'The passage never compares which tastes better.', 'Pot space is not the reason given.', 'Deja is not shown asking for this.'],
          why: "Grandma explains, 'We dried extra all season so winter cooking would not be plain.'"
        },
        {
          id: 'rd-m6-t2-q4',
          kind: 'detail',
          prompt: 'How does Deja get herbs in summer compared to winter?',
          choices: ['She buys them at a store in both seasons', 'She snips a fresh sprig in summer, but opens a jar in winter', 'She always uses dried herbs, even in summer', 'She grows no herbs at all in summer'],
          answer: 1,
          feedback: ['No store trip is mentioned.', null, 'In summer she uses fresh herbs, not dried.', 'Summer is when her garden is full of fresh herbs.'],
          why: "The passage says, 'In summer, Deja snipped a sprig fresh from the plant. In winter, she opened a jar and took a pinch instead.'"
        },
        {
          id: 'rd-m6-t2-q5',
          kind: 'inference',
          prompt: "What does Grandma mean by 'same herbs, just a different season, and a different way of keeping them ready'?",
          choices: ['The herbs completely change their flavor each season', 'Winter herbs are a totally different plant from summer herbs', 'The herb itself stays the same, but how it is stored and used changes with the season', 'Herbs are useless once summer ends'],
          answer: 2,
          feedback: ['No change in flavor is claimed here.', 'It is the same herb, not a different plant.', null, 'Winter use is exactly what this passage describes.'],
          why: "Grandma's line draws the comparison directly: the herb itself does not change, only the season and the way it is kept."
        },
        {
          id: 'rd-m6-t2-q6',
          kind: 'word',
          prompt: "The passage says winter cooking would be 'plain' without dried herbs. What does plain mean here?",
          choices: ['Spicy and bold', 'Full of fresh ingredients', 'Very expensive', 'Lacking flavor and interest'],
          answer: 3,
          feedback: ['The point is the opposite — without herbs food is less exciting.', 'Fresh ingredients are exactly what is missing in winter.', 'Cost is not discussed.', null],
          why: "Drying extra herbs is what keeps winter food from being 'plain,' meaning dull or lacking in flavor."
        }
      ]
    }
  ]
};
