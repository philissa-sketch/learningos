// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 7 · BEES, BUTTERFLIES AND HELPERS · Quarter 2, weeks 13-14
//
// New skill: MAIN IDEA AND SUPPORTING DETAILS. Modules 1-6 covered a
// surprising-teller story, an informational theme, a where-people-live
// theme, order of events, problem and solution, and compare and contrast.
// This module is nonfiction about garden pollinators and helpers, so the
// herbalist/garden thread keeps running on purpose (Gigi's standing
// preference). Every lesson states one main idea and backs it with details
// the questions can point back to.
//
// Measured by analyse() against the Quarter 2 cap: 12 words a sentence, 7%
// long words (lib/readingCaps.js). No floor in Q2.
// ---------------------------------------------------------------------------

export const READING_M7 = {
  id: 'rd-m7',
  module: 7,
  quarter: 2,
  title: 'Bees, Butterflies and Helpers',
  genre: 'nonfiction',
  skill: 'main idea and supporting details',
  khanWatch: null,
  book: {
    title: 'Give Bees a Chance',
    author: 'Bethany Barton',
    publisher: 'Puffin Books',
    ages: 'Ages 4-8 (publisher)',
    note: 'A cartoon-illustrated nonfiction book that explains how bees pollinate crops and make honey, and why they deserve respect.',
    verifiedOn: '2026-11-30',
    source: 'https://www.penguinrandomhouse.com/books/315651/give-bees-a-chance-by-bethany-barton-illustrated-by-bethany-barton/9780593113721'
  },
  lessons: [
    {
      id: 'rd-m7-01',
      module: 7,
      week: 13,
      day: 1,
      title: "The Bee's Job",
      skill: 'main idea and supporting details',
      text: `Deja watched a bee land on a flower in Grandma's garden. The bee was not just visiting. It was working.

A bee's main job is to move pollen from flower to flower. Tiny hairs on its legs catch the yellow pollen dust. When the bee lands on the next flower, some pollen rubs off.

This is called pollination. Without it, many plants cannot make seeds or fruit.

The bee also collects a sweet liquid called nectar. Back at the hive, the bees turn nectar into honey.

So a bee does two jobs at once. It moves pollen between flowers, and it gathers food for its hive.`,
      questions: [
        {
          id: 'rd-m7-01-q1',
          kind: 'main',
          prompt: 'What is the main idea of this passage?',
          choices: ['Bees never visit flowers', 'Bees only make honey', "A bee's main job is moving pollen between flowers", 'Deja planted a new flower'],
          answer: 2,
          feedback: ['The whole passage is about a bee visiting flowers.', 'Honey-making is a second job, not the only one.', null, 'No new flower is planted in this passage.'],
          why: 'The passage opens and closes with the same point: a bee moves pollen from flower to flower.'
        },
        {
          id: 'rd-m7-01-q2',
          kind: 'detail',
          prompt: 'What detail supports the idea that pollen moves with the bee?',
          choices: ['The bee sleeps inside the flower', 'The bee only visits one flower ever', 'Tiny hairs on its legs catch pollen dust', 'The flower moves toward the bee'],
          answer: 2,
          feedback: ['Sleeping is not mentioned.', 'The passage shows it visiting more than one flower.', null, 'Flowers do not move in this passage.'],
          why: 'The passage says, "Tiny hairs on its legs catch the yellow pollen dust."'
        },
        {
          id: 'rd-m7-01-q3',
          kind: 'word',
          prompt: "The passage calls moving pollen between flowers 'pollination.' Why does the passage say this matters?",
          choices: ['Because it keeps bees entertained', 'Because it stops bees from making honey', 'Because it makes flowers change color', 'Because without it, many plants cannot make seeds or fruit'],
          answer: 3,
          feedback: ['Entertainment is not mentioned.', 'Honey-making still happens alongside pollination.', 'Color change is not part of this passage.', null],
          why: 'The passage states directly, "Without it, many plants cannot make seeds or fruit."'
        },
        {
          id: 'rd-m7-01-q4',
          kind: 'inference',
          prompt: "Why does the passage say a bee does 'two jobs at once'?",
          choices: ['Because it makes two kinds of honey', 'Because it builds two hives', 'Because it visits two gardens a day', 'Because it both moves pollen and gathers food for its hive'],
          answer: 3,
          feedback: ['Only one kind of honey is described.', 'It builds one hive, not two.', 'Visiting two gardens is not mentioned.', null],
          why: 'The last lines name both jobs together: moving pollen and gathering nectar for the hive.'
        }
      ]
    },
    {
      id: 'rd-m7-02',
      module: 7,
      week: 13,
      day: 2,
      title: "A Butterfly's Whole Life",
      skill: 'main idea and supporting details',
      text: `A butterfly does not start out looking like one at all.

The main idea is this: its life has four very different stages. First, it is a tiny egg on a leaf. Next, it hatches into a caterpillar that eats and grows.

Then, it forms a hard shell called a chrysalis. Inside, its whole body changes. Finally, a butterfly breaks out, with wings instead of legs for crawling.

Each new stage looks nothing like the one before it. People call this whole change metamorphosis.

Deja found one once, stuck to a branch. She watched it every single day for two long weeks.`,
      questions: [
        {
          id: 'rd-m7-02-q1',
          kind: 'main',
          prompt: 'What is the main idea of this passage?',
          choices: ['Deja raised a butterfly as a pet', 'Butterflies only eat leaves', "A butterfly's life has four very different stages", 'A caterpillar never changes at all'],
          answer: 2,
          feedback: ["Deja only watched it; she did not raise it as a pet.", "Eating happens only in the caterpillar stage, not every stage.", null, "The whole point is that it changes completely."],
          why: 'The passage names this as "the main idea" directly, then lists the four stages one by one.'
        },
        {
          id: 'rd-m7-02-q2',
          kind: 'detail',
          prompt: 'What is the correct order of the four stages?',
          choices: ['Caterpillar, egg, chrysalis, butterfly', 'Butterfly, chrysalis, caterpillar, egg', 'Egg, caterpillar, chrysalis, butterfly', 'Egg, butterfly, caterpillar, chrysalis'],
          answer: 2,
          feedback: ['Caterpillar is listed before egg here, but egg comes first.', 'This lists every stage backward.', null, 'Butterfly is the last stage, not the second.'],
          why: 'The passage lists them in order: "First... egg... Next... caterpillar... Then... chrysalis... Finally, a butterfly."'
        },
        {
          id: 'rd-m7-02-q3',
          kind: 'word',
          prompt: "The passage says each stage 'looks nothing like the one before it.' Why does this detail support calling the change metamorphosis?",
          choices: ['It shows the stages all look the same', 'It shows caterpillars can fly', 'It shows the egg never hatches', 'It shows each stage changes so much that it becomes something new-looking'],
          answer: 3,
          feedback: ['It shows the opposite — the stages look very different.', 'Only the final stage has wings.', 'The passage says it does hatch.', null],
          why: 'Metamorphosis means a complete change in form, and "nothing like the one before it" is exactly that kind of change.'
        },
        {
          id: 'rd-m7-02-q4',
          kind: 'inference',
          prompt: 'Why might Deja have checked the chrysalis every day for two weeks?',
          choices: ['She wanted to paint it', 'She was waiting to see the big change happen', 'She thought it was broken', 'She forgot it was there'],
          answer: 1,
          feedback: ['No painting is mentioned.', null, 'Nothing suggests she thought it was broken.', 'Checking every day shows she remembered it clearly.'],
          why: 'Since the passage just explained how dramatically a chrysalis changes inside, watching it daily fits with waiting to see that change.'
        }
      ]
    },
    {
      id: 'rd-m7-03',
      module: 7,
      week: 13,
      day: 3,
      title: 'Not Every Bug Is a Pest',
      skill: 'main idea and supporting details',
      text: `Deja used to think all bugs in the garden were pests. Grandma showed her she was wrong.

Many small creatures in the garden actually help it grow. Ladybugs eat aphids, tiny bugs that damage leaves. One ladybug can eat dozens of aphids in a single day.

Earthworms tunnel through the soil. Their tunnels let air and water reach plant roots. Their waste even feeds the soil.

Spiders catch moths and other bugs that might eat the leaves.

"Not every bug is a pest," Grandma said. "Some of them are doing work for us, every single day."`,
      questions: [
        {
          id: 'rd-m7-03-q1',
          kind: 'main',
          prompt: 'What is the main idea of this passage?',
          choices: ['All bugs in a garden are harmful', 'Many small garden creatures actually help the garden grow', 'Ladybugs are the only helpful creature', 'Earthworms are dangerous to plants'],
          answer: 1,
          feedback: ['The passage argues against this idea.', null, 'Earthworms and spiders are also named as helpers.', 'Earthworms are shown helping, not harming.'],
          why: 'The passage states it directly: "Many small creatures in the garden actually help it grow."'
        },
        {
          id: 'rd-m7-03-q2',
          kind: 'detail',
          prompt: 'How many aphids can one ladybug eat in a day, according to the passage?',
          choices: ['Just one', 'A few', 'None at all', 'Dozens'],
          answer: 3,
          feedback: ['It eats far more than one.', 'The passage says a bigger number than "a few."', 'Ladybugs are shown eating many aphids.', null],
          why: 'The passage says, "One ladybug can eat dozens of aphids in a single day."'
        },
        {
          id: 'rd-m7-03-q3',
          kind: 'word',
          prompt: "The passage says earthworm tunnels let 'air and water reach plant roots.' Why is this detail included?",
          choices: ['To explain how earthworms help the soil, which supports the main idea', 'To explain why earthworms are pests', 'To describe what earthworms eat', 'To show that roots do not need water'],
          answer: 0,
          feedback: [null, 'Earthworms are called helpers in this passage, not pests.', 'Diet is not what this detail describes.', 'The detail says roots need water to reach them, not that they do not need it.'],
          why: 'This detail is one of the specific ways the passage backs up its main idea that small creatures help a garden grow.'
        },
        {
          id: 'rd-m7-03-q4',
          kind: 'inference',
          prompt: 'Why might Deja have assumed all bugs were pests before this lesson?',
          choices: ['Because she had never looked closely at what different bugs actually do', 'Because Grandma told her bugs were always helpful', 'Because she read a book about spiders only', 'Because all the bugs in her garden actually are pests'],
          answer: 0,
          feedback: [null, 'Grandma is the one correcting that idea in this passage.', 'No spider book is mentioned.', 'The passage shows several bugs that genuinely help.'],
          why: 'The opening line says Grandma had to show her she was wrong, suggesting Deja had not yet learned what these bugs actually do.'
        }
      ]
    },
    {
      id: 'rd-m7-04',
      module: 7,
      week: 14,
      day: 1,
      title: 'How Flowers Attract Helpers',
      skill: 'main idea and supporting details',
      text: `Flowers cannot walk or call out, yet bees and butterflies find them every day.

The main idea is that flowers use color and scent to attract the helpers they need. Bright colors, like red, purple, and yellow, stand out against green leaves. Bees can spot these colors from far away.

Many flowers also have a sweet smell. The scent travels on the wind and pulls insects closer.

Inside, the flower offers a reward: sweet nectar. The insect gets food. The flower gets its pollen moved.

Deja realized flowers were not just pretty. They were sending out a careful invitation.`,
      questions: [
        {
          id: 'rd-m7-04-q1',
          kind: 'main',
          prompt: 'What is the main idea of this passage?',
          choices: ['Nectar harms the insects that drink it', 'Flowers can walk toward bees', 'Bees never notice bright colors', 'Flowers use color and scent to attract the helpers they need'],
          answer: 3,
          feedback: ['Nectar is described as a reward, not a harm.', 'The passage says flowers cannot walk.', 'Bees are shown spotting bright colors easily.', null],
          why: 'The passage names this directly as "the main idea."'
        },
        {
          id: 'rd-m7-04-q2',
          kind: 'detail',
          prompt: 'What colors does the passage give as examples that stand out to bees?',
          choices: ['Gray, brown, and black', 'Red, purple, and yellow', 'White and only white', 'Colors are never mentioned'],
          answer: 1,
          feedback: ['These colors are not named.', null, 'More than one color is named.', 'Several colors are named.'],
          why: 'The passage lists "red, purple, and yellow" as colors that stand out against green leaves.'
        },
        {
          id: 'rd-m7-04-q3',
          kind: 'word',
          prompt: "The passage calls nectar 'a reward.' What does this detail support?",
          choices: ['The idea that flowers trick insects for no reason', 'The idea that flowers offer something in exchange for pollination', 'The idea that insects never visit flowers', 'The idea that nectar tastes bad'],
          answer: 1,
          feedback: ['There is a real reason, not a trick.', null, 'Insects are shown visiting flowers throughout, not avoiding them.', 'A reward is something good, not something bad-tasting.'],
          why: 'Calling nectar a "reward" supports the main idea that flowers attract helpers on purpose, by offering something back.'
        },
        {
          id: 'rd-m7-04-q4',
          kind: 'inference',
          prompt: "Why does Deja call the flower's color and scent 'a careful invitation'?",
          choices: ['Because an invitation means something is forbidden', 'Because flowers are sent in the mail', 'Because flowers use color and scent on purpose to draw helpers close', 'Because color and scent are accidents with no purpose'],
          answer: 2,
          feedback: ['An invitation means something is welcomed, not forbidden.', 'No mail is involved here.', null, 'The passage explains these features have a clear purpose.'],
          why: 'Since the color and scent are shown working together to draw bees and butterflies in, Deja sees it as a purposeful signal, like an invitation.'
        }
      ]
    },
    {
      id: 'rd-m7-05',
      module: 7,
      week: 14,
      day: 2,
      title: 'A Garden Without Helpers',
      skill: 'main idea and supporting details',
      text: `Grandma asked Deja to think of something strange: a garden with no bees, no butterflies, and no worms.

The main idea is that without these helpers, a garden would struggle badly. Without them, many flowers would never get pollinated. That means fewer fruits and crops would grow.

Without earthworms, the soil would pack down hard. Water would not soak in well, and roots would struggle to breathe.

An apple tree with no pollinators might bloom every spring and never grow a single apple.

Deja looked at the garden, green and full. She knew now how much quiet work made this happen.`,
      questions: [
        {
          id: 'rd-m7-05-q1',
          kind: 'main',
          prompt: 'What is the main idea of this passage?',
          choices: ['Gardens do not need bees or worms at all', 'Without pollinators and worms, a garden would struggle badly', 'Apple trees never need pollination', 'Deja wants to remove all the helpers from the garden'],
          answer: 1,
          feedback: ['The passage argues the opposite.', null, 'Apple trees are the exact example used to show pollination matters.', 'Deja ends the passage appreciating the helpers, not removing them.'],
          why: 'The passage states it directly: "without these helpers, a garden would struggle badly."'
        },
        {
          id: 'rd-m7-05-q2',
          kind: 'detail',
          prompt: 'What does the passage say would happen to soil without earthworms?',
          choices: ['It would get colder', 'It would disappear completely', 'It would turn bright green', 'It would pack down hard, and water would not soak in well'],
          answer: 3,
          feedback: ['Temperature is not discussed.', 'The passage never says the soil disappears.', 'Color change is not mentioned.', null],
          why: 'The passage says, "the soil would pack down hard. Water would not soak in well."'
        },
        {
          id: 'rd-m7-05-q3',
          kind: 'word',
          prompt: "The passage says an apple tree 'might bloom every spring and never grow a single apple.' What does this detail support?",
          choices: ['The idea that bees are not needed for apples', 'The idea that blooming and fruiting are the same thing', 'The idea that pollination is required for fruit to actually form', 'The idea that apple trees never bloom'],
          answer: 2,
          feedback: ['The example shows the opposite — bees are needed.', 'Blooming happens, but fruit still fails to form without pollination, showing they are different.', null, 'The passage says it does bloom every spring.'],
          why: 'This detail shows that flowers alone are not enough; pollination is the missing step that turns a bloom into real fruit.'
        },
        {
          id: 'rd-m7-05-q4',
          kind: 'inference',
          prompt: "Why might Deja describe the garden's helpers as doing 'quiet work'?",
          choices: ['Because their work happens constantly but is easy to overlook', 'Because they make loud buzzing noises on purpose', 'Because the garden actually does none of this work', 'Because Grandma does all the work herself'],
          answer: 0,
          feedback: [null, 'Noise is not the point here; their usefulness often goes unnoticed.', 'The whole passage shows real work happening.', 'Bees, worms, and butterflies are shown doing the work, not Grandma alone.'],
          why: 'Since bees, worms, and butterflies work without being seen or thanked, calling it "quiet work" fits how easy it is to miss until you imagine it gone.'
        }
      ]
    },
    {
      id: 'rd-m7-06',
      module: 7,
      week: 14,
      day: 3,
      title: 'Deja Builds a Helper Habitat',
      skill: 'main idea and supporting details — looking back',
      text: `By the end of the unit, Deja wanted to do something, not just read about helpers.

She and Grandma built a small corner for garden helpers. A shallow dish of water gave bees a place to drink. A patch of bright purple flowers gave butterflies a reason to stop by.

They left one corner of soil undisturbed, so earthworms could tunnel in peace.

The main idea of Deja's whole project was this: a garden helps its helpers too, not just the other way around.

A week later, Deja counted three new butterflies, one busy ladybug, and bees visiting every morning. Her small corner was working.`,
      questions: [
        {
          id: 'rd-m7-06-q1',
          kind: 'main',
          prompt: 'What is the main idea of this passage?',
          choices: ['Grandma built the corner alone, without Deja', 'Deja got rid of all the bugs in her garden', 'Deja built a small corner to help the helpers in her garden', 'Butterflies never visited Deja’s garden'],
          answer: 2,
          feedback: ['Deja worked on it together with Grandma.', 'Building the corner is what she did, not removing bugs.', null, 'Three new butterflies are counted by the end.'],
          why: 'The passage states it directly: the main idea "was this: a garden helps its helpers too."'
        },
        {
          id: 'rd-m7-06-q2',
          kind: 'detail',
          prompt: 'What did Deja and Grandma leave undisturbed?',
          choices: ['A birdhouse', 'The whole garden fence', 'A patch of grass', 'One corner of soil, for earthworms'],
          answer: 3,
          feedback: ['No birdhouse is mentioned.', 'No fence is mentioned.', 'No grass patch is described as being left undisturbed.', null],
          why: 'The passage says, "They left one corner of soil undisturbed, so earthworms could tunnel in peace."'
        },
        {
          id: 'rd-m7-06-q3',
          kind: 'word',
          prompt: "The passage says Deja's small corner 'was working.' What detail from the passage supports that claim?",
          choices: ['She removed the water dish', 'She planted only one flower', 'She counted three new butterflies, a ladybug, and bees visiting every morning', 'No new creatures ever appeared'],
          answer: 2,
          feedback: ['The water dish stayed in place.', 'More than one flower patch is described.', null, 'New creatures are exactly what appeared.'],
          why: 'The specific count of new visitors is the evidence the passage gives that the small helper corner succeeded.'
        },
        {
          id: 'rd-m7-06-q4',
          kind: 'inference',
          prompt: 'Why might Deja have wanted to build something instead of just reading about helpers?',
          choices: ['She wanted to see for herself whether what she learned was true', 'She disliked reading about bees', 'She wanted to get rid of the garden entirely', 'Grandma forced her to build it'],
          answer: 0,
          feedback: [null, 'She clearly enjoyed the earlier lessons about bees and butterflies.', 'She is adding to the garden, not removing it.', 'The passage shows this was her own wish.'],
          why: 'The opening line says Deja "wanted to do something, not just read about helpers," showing she wanted to test what she had learned in a real way.'
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m7-t1',
      module: 7,
      week: 13,
      kind: 'weekly',
      readAloud: false,
      title: 'The Ladybug Patrol',
      text: `A ladybug does not look like a hard worker. It is small and round, with a bright red back and black spots.

The main idea most people miss is this: a single ladybug protects a garden all on its own, every single day. It works like a tiny patrol, watching over each leaf.

They hunt aphids, tiny bugs that suck juice out of plant leaves. A hungry ladybug can eat fifty aphids in one day. Over many months, one bug might eat thousands of them.

Some people who grow plants watch for aphids on the leaves. When they see the damage, they buy small bags of ladybugs on purpose. They release the ladybugs right onto the damaged leaves.

Within days, the bugs get to work, and the aphid problem often shrinks fast.

A bright red bug the size of a fingernail can do more for a garden than it looks like it could.`,
      questions: [
        {
          id: 'rd-m7-t1-q1',
          kind: 'main',
          prompt: 'What is the main idea of this passage?',
          choices: ['A single ladybug protects a garden all on its own', 'Ladybugs are harmful to gardens', 'Gardeners should never buy ladybugs', 'Aphids are helpful to plants'],
          answer: 0,
          feedback: [null, 'Ladybugs are shown helping, not harming.', 'Gardeners are shown buying them on purpose.', 'Aphids are shown damaging plant leaves.'],
          why: 'The passage states it directly: "a single ladybug protects a garden all on its own, every single day."'
        },
        {
          id: 'rd-m7-t1-q2',
          kind: 'detail',
          prompt: 'What do aphids do to plants, according to the passage?',
          choices: ['They pollinate flowers', 'They build small nests', 'They suck juice out of plant leaves', 'They eat ladybugs'],
          answer: 2,
          feedback: ['Pollination is not what aphids do here.', 'Nests are not mentioned.', null, 'The passage shows it the other way around.'],
          why: 'The passage says aphids are "tiny bugs that suck juice out of plant leaves."'
        },
        {
          id: 'rd-m7-t1-q3',
          kind: 'detail',
          prompt: 'How many aphids can a hungry ladybug eat in one day?',
          choices: ['Five', 'None', 'Five hundred', 'Fifty'],
          answer: 3,
          feedback: ['The passage names a bigger number.', 'The passage says it eats many.', 'This is a much bigger number than the passage gives.', null],
          why: 'The passage says, "A hungry ladybug can eat fifty aphids in one day."'
        },
        {
          id: 'rd-m7-t1-q4',
          kind: 'detail',
          prompt: 'Why do some gardeners buy bags of ladybugs?',
          choices: ['To sell them for money', 'To release them onto leaves damaged by aphids', 'To keep them as pets', 'To feed them to birds'],
          answer: 1,
          feedback: ['Selling is not mentioned.', null, 'Pets are not mentioned.', 'Feeding birds is not mentioned.'],
          why: 'The passage says gardeners "release the ladybugs right onto the damaged leaves."'
        },
        {
          id: 'rd-m7-t1-q5',
          kind: 'inference',
          prompt: "Why does the passage end by saying a ladybug 'can do more for a garden than it looks like it could'?",
          choices: ['Because its small size hides how much real work it does', 'Because ladybugs actually do nothing useful', 'Because ladybugs are the biggest bugs in the garden', 'Because ladybugs never eat aphids'],
          answer: 0,
          feedback: [null, 'The whole passage shows real, useful work.', 'The passage describes it as small, not big.', 'Eating aphids is its main described job.'],
          why: "Since something 'the size of a fingernail' can eat thousands of aphids over its life, its small size makes the real impact easy to underestimate."
        },
        {
          id: 'rd-m7-t1-q6',
          kind: 'word',
          prompt: "The passage calls ladybugs a 'patrol.' What does this word suggest about what ladybugs do?",
          choices: ['They sleep through the whole season', 'They watch over and protect an area', 'They only visit a garden once', 'They damage the plants they land on'],
          answer: 1,
          feedback: ['The passage shows ongoing daily work, not sleep.', null, 'The passage says "every single day," not once.', 'Ladybugs protect leaves, not damage them.'],
          why: "A 'patrol' watches over and guards a place, matching how the passage describes ladybugs protecting the garden daily."
        }
      ]
    },
    {
      id: 'rd-m7-t2',
      module: 7,
      week: 14,
      kind: 'weekly',
      readAloud: false,
      title: "Deja's Butterfly Garden",
      text: `Deja wanted butterflies to visit her own small garden bed, not just Grandma's.

The main idea of her plan was this: a garden needs the right plants to help butterflies live their whole life.

She planted milkweed first. Monarch caterpillars eat only milkweed leaves, so without it, no monarch caterpillar can survive nearby.

Next, she planted bright purple coneflowers. Adult butterflies drink nectar from their wide, flat blooms.

She also left a few rocks in the sun. Butterflies rest on warm rocks to warm their wings before flying.

By early summer, one was feeding slowly on a milkweed leaf. Deja had built just what it needed.`,
      questions: [
        {
          id: 'rd-m7-t2-q1',
          kind: 'main',
          prompt: 'What is the main idea of this passage?',
          choices: ['Milkweed is harmful to monarch caterpillars', 'Butterflies never need specific plants', 'Deja gave up on attracting butterflies', 'A garden needs the right plants to attract and support butterflies'],
          answer: 3,
          feedback: ['Milkweed is shown as food, not harm.', 'The passage shows exactly which plants matter.', 'She succeeds by the end of the passage.', null],
          why: "The passage states it directly: the plan's main idea was that a garden needs the right plants for butterflies."
        },
        {
          id: 'rd-m7-t2-q2',
          kind: 'detail',
          prompt: 'What do monarch caterpillars eat, according to the passage?',
          choices: ['Only milkweed leaves', 'Any leaf in the garden', 'Coneflower petals', 'Rocks'],
          answer: 0,
          feedback: [null, 'The passage says only milkweed, not any leaf.', 'Coneflowers feed adult butterflies with nectar, not caterpillars with petals.', 'Rocks are for warming wings, not eating.'],
          why: 'The passage says, "Monarch caterpillars eat only milkweed leaves."'
        },
        {
          id: 'rd-m7-t2-q3',
          kind: 'detail',
          prompt: 'Why did Deja plant coneflowers?',
          choices: ['So caterpillars could eat their leaves', 'So adult butterflies could drink nectar from their blooms', 'To block the sunlight from the milkweed', 'To replace the rocks in the garden'],
          answer: 1,
          feedback: ['Coneflowers feed adult butterflies, not caterpillars.', null, 'Blocking sunlight is not mentioned.', 'Rocks and coneflowers serve different purposes.'],
          why: 'The passage says, "Adult butterflies drink nectar from their wide, flat blooms."'
        },
        {
          id: 'rd-m7-t2-q4',
          kind: 'detail',
          prompt: 'What are the rocks in the sun for?',
          choices: ['Decoration only', 'Butterflies rest on them to warm their wings', 'They are food for caterpillars', 'They hold up the coneflowers'],
          answer: 1,
          feedback: ['A real purpose is given for the rocks.', null, 'Rocks are not described as food.', 'Nothing about holding up plants is mentioned.'],
          why: 'The passage says, "Butterflies rest on warm rocks to warm their wings before flying."'
        },
        {
          id: 'rd-m7-t2-q5',
          kind: 'inference',
          prompt: "Why was it important for Deja to plant milkweed specifically, and not just any plant?",
          choices: ['Because monarch caterpillars cannot survive without it nearby', 'Because milkweed is the prettiest flower in the garden', 'Because milkweed grows the fastest of all plants', 'Because Grandma told her to plant it without a reason'],
          answer: 0,
          feedback: [null, 'Looks are not the reason given.', 'Growth speed is not discussed.', 'A clear reason is given: monarch caterpillars need it to survive.'],
          why: 'The passage explains that "without it, no monarch caterpillar can survive nearby," making milkweed a requirement, not just a nice option.'
        },
        {
          id: 'rd-m7-t2-q6',
          kind: 'word',
          prompt: "The passage says Deja 'had built exactly what it needed.' What does this line show about her plan?",
          choices: ['Her plan matched what the caterpillar actually required to thrive', 'Her plan failed completely', 'She built a garden caterpillars could not use at all', 'She planted the wrong plants by accident'],
          answer: 0,
          feedback: [null, 'The caterpillar is using the garden successfully, not failing.', 'The ending caterpillar sighting shows the opposite.', 'Eating steadily on milkweed shows the right plant was chosen, not the wrong one.'],
          why: 'Seeing a monarch caterpillar actually feeding on the milkweed by early summer is the proof that her plant choices matched what the caterpillar truly needed.'
        }
      ]
    }
  ]
};
