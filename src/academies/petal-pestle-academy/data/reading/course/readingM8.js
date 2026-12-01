// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 8 · POEMS FOR EVERY SEASON · Quarter 2, weeks 15-16
// and THE QUARTER 2 READING TEST.
//
// New skill: READING A POEM — main idea, imagery, word choice, and mood.
// Modules 1-7 covered a surprising-teller story, an informational theme, a
// where-people-live theme, order of events, problem and solution, compare
// and contrast, and main idea and supporting details. This module keeps the
// garden/season thread running on purpose (Gigi's standing preference) by
// setting every poem outdoors, through the four seasons.
//
// ---- THE QUARTER 2 TEST ----
// Two new passages, twelve questions, no read-aloud (Gigi, Sept 23 2026).
// One short story using compare and contrast (Module 6's skill) and one new
// poem (this module's skill). It goes into her ON HER OWN score.
//
// Measured by analyse() against the Quarter 2 cap: 12 words a sentence, 7%
// long words (lib/readingCaps.js). No floor in Q2.
// ---------------------------------------------------------------------------

export const READING_M8 = {
  id: 'rd-m8',
  module: 8,
  quarter: 2,
  title: 'Poems for Every Season',
  genre: 'poetry',
  skill: 'reading a poem — main idea, imagery, and mood',
  khanWatch: null,
  book: {
    title: 'A Family of Poems: My Favorite Poetry for Children',
    author: 'Caroline Kennedy',
    publisher: 'Little, Brown Books for Young Readers',
    ages: 'Ages 10-14 (publisher)',
    note: 'An illustrated anthology of more than one hundred poems, gathered from Caroline Kennedy’s own family favorites.',
    verifiedOn: '2026-11-30',
    source: 'https://www.hachettebookgroup.com/titles/caroline-kennedy/a-family-of-poems/9780786851119'
  },
  lessons: [
    {
      id: 'rd-m8-01',
      module: 8,
      week: 15,
      day: 1,
      title: 'Autumn Afternoon',
      skill: 'main idea and imagery',
      text: `The leaves turn gold and red and brown.
They drift and spin and float on down.
A cool wind blows across the yard.
The grass turns dry, the ground gets hard.

Squirrels race to store their food.
They stack their nuts in a quiet mood.
The sun sits lower in the sky.
The days grow short as summer waves goodbye.`,
      questions: [
        {
          id: 'rd-m8-01-q1',
          kind: 'main',
          prompt: 'What is this poem mostly about?',
          choices: ["A boy who rakes leaves for money","A squirrel who gets lost","A storm that floods the yard","How a yard changes as autumn arrives"],
          answer: 3,
          feedback: ["No boy or money is mentioned.","No squirrel gets lost in this poem.","No flood or storm is described.",null],
          why: 'Every line in the poem describes a small sign that autumn has come to the yard.'
        },
        {
          id: 'rd-m8-01-q2',
          kind: 'detail',
          prompt: 'What do the squirrels do in the poem?',
          choices: ['They sleep all day', 'They store their food for later', 'They chase each other up a tree', 'They eat the fallen leaves'],
          answer: 1,
          feedback: ['Sleeping is not mentioned.', null, 'Chasing is not described.', 'Leaves are not shown as food here.'],
          why: 'The poem says, "Squirrels race to store their food."'
        },
        {
          id: 'rd-m8-01-q3',
          kind: 'word',
          prompt: "The poem says summer 'waves goodbye.' What does this phrase suggest?",
          choices: ['Summer will come back tomorrow', 'Summer is ending', 'Someone is physically waving a hand', 'The wind is very strong'],
          answer: 2,
          feedback: ['It is ending, not returning right away.', "'Waves goodbye' here is about summer, not a real hand.", null, 'Wind strength is a separate detail.'],
          why: "Saying summer 'waves goodbye' is a way of showing the season is leaving, just as the days grow shorter."
        },
        {
          id: 'rd-m8-01-q4',
          kind: 'inference',
          prompt: "Why might the poet describe leaves as turning 'gold and red and brown'?",
          choices: ['To describe a rainbow', 'To describe a painting in a museum', 'To warn the reader about a storm', 'To show the poem takes place in autumn, when leaves change color'],
          answer: 3,
          feedback: ['No rainbow is shown.', 'No museum is mentioned.', 'No storm warning appears.', null],
          why: 'Leaves changing color is one of the clearest signs of fall, and the poem opens with exactly this detail.'
        }
      ]
    },
    {
      id: 'rd-m8-02',
      module: 8,
      week: 15,
      day: 2,
      title: 'First Snow',
      skill: 'main idea and imagery',
      text: `The sky turns gray, then soft and white.
Small flakes begin to fall tonight.
They land so quiet on the ground.
The whole backyard makes no loud sound.

By morning, snow sits on each tree.
It piles up high as far as I see.
I press my boot down, slow and deep.
The fresh snow holds my every step.`,
      questions: [
        {
          id: 'rd-m8-02-q1',
          kind: 'main',
          prompt: 'What is this poem mostly about?',
          choices: ["A child building a snowman","A snowstorm that knocks down trees","The quiet arrival of the first snow of winter","A warm summer day"],
          answer: 2,
          feedback: ["No snowman is built in this poem.","No damage to trees is described.",null,"Snow, not summer heat, fills every line."],
          why: 'Every line follows the snow as it begins to fall and quietly covers the yard.'
        },
        {
          id: 'rd-m8-02-q2',
          kind: 'detail',
          prompt: 'How does the poem describe the sound of the falling snow?',
          choices: ["Loud and crashing","Like wind whistling","Like thunder","It makes no loud sound at all"],
          answer: 3,
          feedback: ["The poem says the opposite.","No whistling wind is mentioned.","No thunder is mentioned.",null],
          why: 'The poem says, "They land so quiet on the ground. The whole backyard makes no loud sound."'
        },
        {
          id: 'rd-m8-02-q3',
          kind: 'word',
          prompt: "The poem says the snow 'holds my every step.' What does this phrase suggest?",
          choices: ["The snow is too thin to walk on","The snow has melted away","The snow is deep enough to leave a clear boot print","The snow is actually ice"],
          answer: 2,
          feedback: ["The snow is deep enough to press into.","Melting is not described here.",null,"Ice is not named in the poem."],
          why: 'Pressing a boot down "slow and deep" and having the snow "hold" each step shows the snow is thick and fresh, not thin.'
        },
        {
          id: 'rd-m8-02-q4',
          kind: 'inference',
          prompt: 'Why might the poet compare the sky turning from gray to "soft and white"?',
          choices: ["To show the sky is about to clear up completely","To describe a rainbow after rain","To show a sunny afternoon","To show the sky filling with snow before it falls"],
          answer: 3,
          feedback: ["Snow falls right after this line, not clear skies.","No rainbow appears in this poem.","No sun is described here.",null],
          why: 'The sky turning "soft and white" comes right before the snow begins, showing the poet is describing the moments just before it falls.'
        }
      ]
    },
    {
      id: 'rd-m8-03',
      module: 8,
      week: 15,
      day: 3,
      title: 'Waiting for Spring',
      skill: 'main idea and mood',
      text: `The ground is still a little gray.
I check the garden every day.
One small green tip pokes through the dirt.
A tiny sign that winter hurts.

Soon the birds will start to sing.
Soon the warm rain starts to bring
new leaves, new buds, a greener yard.
I just keep waiting, and it's hard.`,
      questions: [
        {
          id: 'rd-m8-03-q1',
          kind: 'main',
          prompt: 'What is this poem mostly about?',
          choices: ["A storm that ruins the garden","A bird building a nest","Waiting eagerly for spring to arrive","A child who dislikes gardens"],
          answer: 2,
          feedback: ["The poem is about waiting, not a storm.","No nest is built in this poem.",null,"The speaker checks the garden daily, showing real interest."],
          why: 'Checking the garden every day and waiting for small signs of green both point to a speaker eagerly awaiting spring.'
        },
        {
          id: 'rd-m8-03-q2',
          kind: 'detail',
          prompt: 'What sign of spring does the speaker notice first?',
          choices: ["Birds singing","New leaves on every tree","Warm rain falling","One small green tip poking through the dirt"],
          answer: 3,
          feedback: ["Birds are mentioned as something still to come.","Full leaves are described as still to come.","Rain is also described as still to come.",null],
          why: 'The poem says, "One small green tip pokes through the dirt."'
        },
        {
          id: 'rd-m8-03-q3',
          kind: 'word',
          prompt: "The poem calls the green tip 'a tiny sign that winter hurts.' What does this suggest about winter?",
          choices: ["Winter is the speaker’s favorite season","Winter never really happened","Winter has been hard for the garden, and that tiny sign shows it is finally ending","The green tip means winter will last longer"],
          answer: 2,
          feedback: ["The poem shows winter being hard, not loved.","Winter is clearly described throughout.",null,"The sign points to winter ending, not continuing."],
          why: "Calling it a sign that winter 'hurts' shows winter has been difficult, and the new green tip is the first relief from it."
        },
        {
          id: 'rd-m8-03-q4',
          kind: 'inference',
          prompt: "Why does the poem end with the line 'I just keep waiting, and it's hard'?",
          choices: ["Because the speaker has given up on spring coming","Because the speaker dislikes spring","Because the garden is already fully green","Because waiting for something you want to happen can feel difficult"],
          answer: 3,
          feedback: ["The speaker keeps checking the garden, showing hope, not giving up.","The whole poem shows the speaker wants spring to come.","Only one small green tip has shown so far.",null],
          why: 'Checking every day for small signs, while spring still feels far away, is exactly why the waiting "is hard."'
        }
      ]
    },
    {
      id: 'rd-m8-04',
      module: 8,
      week: 16,
      day: 1,
      title: 'Hot Summer Day',
      skill: 'main idea and mood',
      text: `The sun sits high, the air feels thick.
The pavement burns, and bugs click-click.
I jump into the cool, blue pool.
The water wraps me, calm and cool.

Later, I eat a cold, sweet treat.
Juice runs down past my bare feet.
The whole long day moves slow and bright.
I do not want to say goodnight.`,
      questions: [
        {
          id: 'rd-m8-04-q1',
          kind: 'main',
          prompt: 'What is this poem mostly about?',
          choices: ['A child enjoying a bright, hot summer day', 'A child stuck inside during a storm', 'A child who is too cold to play outside', 'A child cleaning a swimming pool'],
          answer: 0,
          feedback: [null, 'No storm keeps the child inside here.', 'The child is hot, not cold.', 'The pool is enjoyed, not cleaned.'],
          why: 'Every detail, from the hot sun to the cool pool to the sweet treat, shows a child enjoying a full summer day.'
        },
        {
          id: 'rd-m8-04-q2',
          kind: 'detail',
          prompt: 'What does the speaker do to cool off?',
          choices: ["Drinks hot tea","Sits in the sun longer","Jumps into the cool, blue pool","Turns on a fan"],
          answer: 2,
          feedback: ["Hot tea would not cool anyone off.","Sitting in the sun longer would not help.",null,"No fan is mentioned in the poem."],
          why: 'The poem says, "I jump into the cool, blue pool."'
        },
        {
          id: 'rd-m8-04-q3',
          kind: 'word',
          prompt: "The poem says the air 'feels thick.' What does this phrase suggest about the weather?",
          choices: ["It is cold and crisp","It is snowing lightly","It is foggy with no sun","It is heavy, hot, and humid"],
          answer: 3,
          feedback: ["Cold is the opposite of what this poem describes.","Snow does not fit a hot summer poem.","Fog is not mentioned.",null],
          why: "Calling air 'thick' on a day when 'the pavement burns' suggests heavy, hot, humid weather."
        },
        {
          id: 'rd-m8-04-q4',
          kind: 'inference',
          prompt: "Why might the poem end with 'I do not want to say goodnight'?",
          choices: ["Because the speaker is afraid of the dark","Because the speaker has no bed to sleep in","Because the speaker is having so much fun that the day feels too short","Because the speaker is sick"],
          answer: 2,
          feedback: ["Fear of the dark is never mentioned.","No missing bed is mentioned.",null,"No sickness is described."],
          why: 'A day full of pool time and a sweet treat, described as moving "slow and bright," shows the speaker wishing it would never end.'
        }
      ]
    },
    {
      id: 'rd-m8-05',
      module: 8,
      week: 16,
      day: 2,
      title: 'Rain on the Roof',
      skill: 'imagery and mood',
      text: `Tap, tap, tap, upon the roof.
A steady beat, a gentle proof
that clouds have opened, soft and slow,
to feed the thirsty plants below.

I watch it fall against the glass.
Small rivers form along the grass.
The garden drinks its fill tonight.
Tomorrow, every leaf looks bright.`,
      questions: [
        {
          id: 'rd-m8-05-q1',
          kind: 'main',
          prompt: 'What is this poem mostly about?',
          choices: ["A dry drought with no rain in sight","A loud thunderstorm that scares the speaker","A gentle rain that waters the garden overnight","A broken window letting rain inside"],
          answer: 2,
          feedback: ["The poem describes rain actually falling, not a drought.","No fear or thunder is described.",null,"No broken window appears in the poem."],
          why: 'The poem follows a gentle, steady rain as it waters the garden through the night.'
        },
        {
          id: 'rd-m8-05-q2',
          kind: 'detail',
          prompt: 'What sound does the rain make, according to the poem?',
          choices: ["A loud crash","No sound at all","A low rumble","Tap, tap, tap"],
          answer: 3,
          feedback: ["No crash is described.","A clear sound is described.","No rumble is described.",null],
          why: 'The poem opens with the sound itself: "Tap, tap, tap, upon the roof."'
        },
        {
          id: 'rd-m8-05-q3',
          kind: 'word',
          prompt: "The poem calls the rain 'a gentle proof that clouds have opened.' What does this phrase mean?",
          choices: ["The rain is proof that the clouds are gone","The rain is proof that a storm is coming","The steady rain shows that the clouds have released their water","The rain means the sky is clearing up"],
          answer: 2,
          feedback: ["The clouds are the source of the rain, not gone.","No storm warning is described.",null,"Rain, not clear skies, fills this whole poem."],
          why: "Calling the rain 'proof that clouds have opened' is a way of showing that the steady tapping sound is evidence of rain falling from above."
        },
        {
          id: 'rd-m8-05-q4',
          kind: 'inference',
          prompt: "Why does the poem end by saying 'every leaf looks bright' the next morning?",
          choices: ["Because the sun bleached the leaves overnight","Because the leaves changed color for autumn","Because new leaves grew overnight","Because the rain washed and watered the plants, leaving them fresh and healthy"],
          answer: 3,
          feedback: ["Bleaching is not mentioned.","No color change for autumn is described.","New growth overnight is not realistic or stated.",null],
          why: 'Since the poem shows rain feeding "thirsty plants" all night, the bright leaves the next morning are the result of that watering.'
        }
      ]
    },
    {
      id: 'rd-m8-06',
      module: 8,
      week: 16,
      day: 3,
      title: 'A Poem for Every Season',
      skill: 'main idea and imagery — looking back',
      text: `Fall drops its leaves of gold and red.
Winter tucks the garden into bed.
Spring sends one green shoot up to see.
Summer fills the whole yard with glee.

Four very different times of year,
each one bringing its own cheer.
I write a poem for every one,
because no single season gets it done.`,
      questions: [
        {
          id: 'rd-m8-06-q1',
          kind: 'main',
          prompt: 'What is this poem mostly about?',
          choices: ["Why winter is the only season worth a poem","A single very long summer","Celebrating something special about each of the four seasons","A contest between the four seasons"],
          answer: 2,
          feedback: ["The poem celebrates all four seasons, not just winter.","All four seasons are shown, not just summer.",null,"No contest or winner is described."],
          why: 'Each line names a different season and gives it one small, memorable image.'
        },
        {
          id: 'rd-m8-06-q2',
          kind: 'detail',
          prompt: 'What does the poem say spring does?',
          choices: ["Drops leaves of gold and red","Fills the yard with glee","Tucks the garden into bed","Sends one green shoot up to see"],
          answer: 3,
          feedback: ["That line describes fall.","That line describes summer.","That line describes winter.",null],
          why: 'The poem says, "Spring sends one green shoot up to see."'
        },
        {
          id: 'rd-m8-06-q3',
          kind: 'word',
          prompt: "The poem says winter 'tucks the garden into bed.' What does this phrase suggest?",
          choices: ["Winter destroys the garden completely","The garden grows new flowers in winter","Winter covers and rests the garden, like a blanket over something sleeping","Someone is literally putting a bed in the garden"],
          answer: 2,
          feedback: ["The garden rests, it is not destroyed.","Growth is shown in spring, not winter.",null,"No real bed appears in the garden."],
          why: "Comparing winter to tucking the garden 'into bed' suggests a quiet, covered rest, like a blanket settling over it."
        },
        {
          id: 'rd-m8-06-q4',
          kind: 'inference',
          prompt: "Why does the poet say 'no single season gets it done'?",
          choices: ['Because every season offers something different and worth noticing', 'Because the poet dislikes every season equally', 'Because only summer really matters', 'Because the seasons never actually change'],
          answer: 0,
          feedback: [null, 'The poem shows clear appreciation for each season.', 'All four seasons get equal attention in this poem.', 'The poem is built entirely around the seasons changing.'],
          why: 'Since each season gets its own image and its own kind of "cheer," the poet needs a poem for each one rather than picking just one favorite.'
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m8-t1',
      module: 8,
      week: 15,
      kind: 'weekly',
      readAloud: false,
      title: 'The Garden in October',
      text: `The tomatoes are done, the vines turn brown.
The pumpkin sits heavy, low to the ground.
I pull the last weeds from the cold, dark dirt.
My fingers turn red, my old gloves hurt.

Grandma says, "Rest now, the soil needs sleep."
We cover the beds with leaves, soft and deep.
Next spring, this same ground will wake up new.
For now, it waits beneath leaves and dew.`,
      questions: [
        {
          id: 'rd-m8-t1-q1',
          kind: 'main',
          prompt: 'What is this poem mostly about?',
          choices: ['Putting the garden to rest at the end of the growing season', 'Planting a brand new garden', 'A pumpkin contest at a fair', 'A summer full of fresh tomatoes'],
          answer: 0,
          feedback: [null, 'The garden is being closed down, not newly planted.', 'No contest or fair is described.', 'The tomatoes are described as finished, not fresh.'],
          why: 'The whole poem follows the speaker closing down the garden for winter, ending with the ground waiting for spring.'
        },
        {
          id: 'rd-m8-t1-q2',
          kind: 'detail',
          prompt: 'What does the speaker pull from the cold, dark dirt?',
          choices: ["New seeds","Pumpkin seeds","Fresh tomatoes","The last weeds"],
          answer: 3,
          feedback: ["No new seeds are being planted here.","Pumpkin seeds are not mentioned.","The tomatoes are already described as done.",null],
          why: 'The poem says, "I pull the last weeds from the cold, dark dirt."'
        },
        {
          id: 'rd-m8-t1-q3',
          kind: 'detail',
          prompt: 'What does Grandma say the soil needs?',
          choices: ['More water', 'More sunlight', 'Sleep', 'New fertilizer'],
          answer: 2,
          feedback: ['Water is not mentioned here.', 'Sunlight is not mentioned here.', null, 'Fertilizer is not mentioned.'],
          why: 'Grandma says, "Rest now, the soil needs sleep."'
        },
        {
          id: 'rd-m8-t1-q4',
          kind: 'detail',
          prompt: 'What do they cover the garden beds with?',
          choices: ["A tarp","Rocks","Hay bales","Leaves"],
          answer: 3,
          feedback: ["No tarp is mentioned.","No rocks are mentioned.","No hay is mentioned.",null],
          why: 'The poem says, "We cover the beds with leaves, soft and deep."'
        },
        {
          id: 'rd-m8-t1-q5',
          kind: 'inference',
          prompt: "Why does the poem compare the soil needing rest to someone needing 'sleep'?",
          choices: ['Because the soil is literally alive and tired like a person', 'Because, like a person resting, the soil needs a quiet break before it can be productive again in spring', 'Because the garden will never be used again', 'Because Grandma wants to take a nap in the garden'],
          answer: 1,
          feedback: ['Soil is not alive the way a person is, but the comparison still works.', null, 'The poem says the ground will "wake up new" next spring.', 'The nap comparison is about the soil, not Grandma herself.'],
          why: 'Comparing the soil’s winter rest to sleep captures the idea that it needs a quiet pause before it can grow again.'
        },
        {
          id: 'rd-m8-t1-q6',
          kind: 'word',
          prompt: "The poem says the ground 'will wake up new' next spring. What does 'wake up' suggest here?",
          choices: ['The ground will become active and ready to grow again', 'The ground will disappear completely', 'The ground will turn to ice', 'The ground will be paved over'],
          answer: 0,
          feedback: [null, 'The ground stays in place through winter.', 'Ice is not mentioned in this poem.', 'Paving is not mentioned.'],
          why: "Comparing the ground's return to spring growth to 'waking up' shows it becoming active again after its winter rest."
        }
      ]
    },
    {
      id: 'rd-m8-t2',
      module: 8,
      week: 16,
      kind: 'weekly',
      readAloud: false,
      title: 'The Backyard at Night',
      text: `The sun goes down, the sky turns deep.
Crickets start their nightly beat.
A soft, cool breeze moves through the trees.
The whole backyard hums with ease.

I lie back flat on the warm, dry grass.
Stars come out, slow, as clouds pass.
One streaks by, bright and fast.
I make a wish before it's passed.`,
      questions: [
        {
          id: 'rd-m8-t2-q1',
          kind: 'main',
          prompt: 'What is this poem mostly about?',
          choices: ['A loud thunderstorm at midnight', 'A peaceful night spent watching the sky in the backyard', 'Crickets fighting over food', 'A child afraid of the dark'],
          answer: 1,
          feedback: ['No thunderstorm is described.', null, 'No fighting is described.', 'The speaker seems calm and happy, not afraid.'],
          why: 'The poem moves calmly from sunset to crickets to stars, all part of one peaceful night outside.'
        },
        {
          id: 'rd-m8-t2-q2',
          kind: 'detail',
          prompt: 'What does the speaker do while watching the sky?',
          choices: ['Stands on a ladder', 'Lies back flat on the warm, dry grass', 'Climbs a tree', 'Sits inside by a window'],
          answer: 1,
          feedback: ['No ladder is mentioned.', null, 'No tree-climbing is mentioned.', 'The speaker is outside, not by a window.'],
          why: 'The poem says, "I lie back flat on the warm, dry grass."'
        },
        {
          id: 'rd-m8-t2-q3',
          kind: 'detail',
          prompt: 'What does the speaker do when a star streaks by?',
          choices: ['Runs inside', 'Makes a wish', 'Calls a friend', 'Closes their eyes'],
          answer: 1,
          feedback: ['No running inside is mentioned.', null, 'No phone call is mentioned.', 'The speaker is watching, with eyes open.'],
          why: 'The poem says, "I make a wish before it\'s passed."'
        },
        {
          id: 'rd-m8-t2-q4',
          kind: 'detail',
          prompt: 'What sound fills the backyard as night begins?',
          choices: ['Car horns', 'The nightly beat of crickets', 'Thunder', 'Dogs barking'],
          answer: 1,
          feedback: ['No cars are mentioned.', null, 'No thunder is described.', 'No dogs are mentioned.'],
          why: 'The poem says, "Crickets start their nightly beat."'
        },
        {
          id: 'rd-m8-t2-q5',
          kind: 'inference',
          prompt: "Why does the poet say the backyard 'hums with ease'?",
          choices: ['Because machines are running nearby', 'Because the quiet night sounds together feel calm and relaxed', 'Because the speaker is humming a song out loud', 'Because a storm is approaching fast'],
          answer: 1,
          feedback: ['No machines are mentioned.', null, 'No singing or humming by the speaker is described.', 'The whole poem feels calm, not stormy.'],
          why: "Describing the backyard as humming 'with ease' captures how the crickets, breeze, and trees together create a calm, relaxed feeling."
        },
        {
          id: 'rd-m8-t2-q6',
          kind: 'word',
          prompt: "The poem says a star 'streaks by, bright and fast.' What is the poem describing?",
          choices: ['A plane flying overhead', 'A shooting star moving quickly across the sky', 'The sun rising', 'A firework exploding'],
          answer: 1,
          feedback: ['No plane is mentioned.', null, 'The sun already set at the start of the poem.', 'No fireworks are mentioned.'],
          why: "A star that 'streaks by, bright and fast' and leads the speaker to make a wish is a classic description of a shooting star."
        }
      ]
    }
  ],
  quarterTest: {
    id: 'rd-q2-exam',
    quarter: 2,
    kind: 'quarter',
    readAloud: false,
    parts: [
      {
        id: 'rd-q2-exam-p1',
        title: 'Two Ways to Water',
        text: `Deja's family had two ways to water the garden. Grandma liked the hose. Uncle Theo liked the watering can.

Grandma's hose reached every corner of the yard fast. She could water the whole garden in five minutes. But the water came out hard and could knock over small, new seedlings.

Uncle Theo's can moved slower. It took him twenty minutes to water the same garden. But he could pour gently, right at the base of each plant, without disturbing a single leaf.

"Speed is not everything," Uncle Theo said. "Sometimes slow and careful wins."

Grandma laughed. "And sometimes you just need it done fast," she said.

Deja realized both ways got the job done. They were simply built for different moments in the garden.`,
        questions: [
          {
            id: 'rd-q2-exam-p1-q1',
            kind: 'main',
            prompt: 'What is this passage mostly about?',
            choices: ['Comparing two different ways to water a garden', 'Grandma refusing to water the garden', 'Uncle Theo losing his watering can', 'A drought that killed the garden'],
            answer: 0,
            feedback: [null, 'Grandma waters with a hose throughout.', 'No can goes missing in this passage.', 'No drought is described.'],
            why: 'The whole passage compares the hose and the watering can side by side.'
          },
          {
            id: 'rd-q2-exam-p1-q2',
            kind: 'detail',
            prompt: 'How long does it take Grandma to water the garden with the hose?',
            choices: ['Five minutes', 'Twenty minutes', 'One hour', 'All day'],
            answer: 0,
            feedback: [null, 'Twenty minutes is how long Uncle Theo takes.', 'An hour is never mentioned.', 'A full day is never mentioned.'],
            why: 'The passage says, "She could water the whole garden in five minutes."'
          },
          {
            id: 'rd-q2-exam-p1-q3',
            kind: 'detail',
            prompt: "What problem can Grandma's hose cause?",
            choices: ['It can knock over small, new seedlings', 'It runs out of water quickly', 'It cannot reach every corner of the yard', 'It is too quiet to hear'],
            answer: 0,
            feedback: [null, 'Running out of water is not mentioned.', 'The passage says it reaches every corner.', 'Sound is not discussed here.'],
            why: 'The passage says the hose "came out hard and could knock over small, new seedlings."'
          },
          {
            id: 'rd-q2-exam-p1-q4',
            kind: 'detail',
            prompt: "What is the advantage of Uncle Theo's watering can?",
            choices: ['It waters faster than the hose', 'It can pour gently at the base of each plant without disturbing it', 'It never needs to be refilled', 'It waters itself automatically'],
            answer: 1,
            feedback: ['It is slower, not faster, than the hose.', null, 'Refilling is not discussed.', 'The passage shows Uncle Theo pouring it by hand.'],
            why: 'The passage says he "could pour gently, right at the base of each plant, without disturbing a single leaf."'
          },
          {
            id: 'rd-q2-exam-p1-q5',
            kind: 'inference',
            prompt: "What does Deja realize by the end of the passage?",
            choices: ['Both watering methods work well, just for different moments', "Grandma's way is the only correct way", "Uncle Theo's way is a waste of time", 'Watering plants does not matter much'],
            answer: 0,
            feedback: [null, 'The passage shows both ways working.', "Uncle Theo's careful way is shown helping new seedlings.", 'The whole passage treats watering as important.'],
            why: 'The last lines say directly that both ways "got the job done" and were "built for different moments."'
          },
          {
            id: 'rd-q2-exam-p1-q6',
            kind: 'word',
            prompt: "Uncle Theo says, 'Sometimes slow and careful wins.' What does this line mean?",
            choices: ['Being slow is always better than being fast', 'Taking your time with care can sometimes work better than rushing', 'Winning races matters more than gardening', 'Fast methods never work at all'],
            answer: 1,
            feedback: ['Grandma’s fast way is shown working well too.', null, 'No race is being run in this passage.', 'The hose is shown working well in its own situation.'],
            why: "Uncle Theo's slow, gentle pouring protects the new seedlings, showing that care can sometimes matter more than speed."
          }
        ]
      },
      {
        id: 'rd-q2-exam-p2',
        title: 'The Last Warm Day',
        text: `The sun feels warm, one final time.
I know this heat is near its prime.
Tomorrow brings a cooler breeze.
Today, I sit beneath the trees.

I pick the last ripe plum I see.
Its juice runs sweet and sticky on me.
I know that fall is coming soon.
I soak up every bit of noon.`,
        questions: [
          {
            id: 'rd-q2-exam-p2-q1',
            kind: 'main',
            prompt: 'What is this poem mostly about?',
            choices: ['Enjoying one last warm day before the season changes', 'A storm that ends summer suddenly', 'A plum tree that never grows fruit', 'A speaker who dislikes warm weather'],
            answer: 0,
            feedback: [null, 'No storm is described.', 'The tree is shown with ripe fruit.', 'The speaker clearly enjoys this warm day.'],
            why: 'The whole poem lingers on the last bit of warmth before cooler weather arrives.'
          },
          {
            id: 'rd-q2-exam-p2-q2',
            kind: 'detail',
            prompt: 'What does the speaker pick from the tree?',
            choices: ['A green apple', 'The last ripe plum', 'A bundle of flowers', 'A handful of leaves'],
            answer: 1,
            feedback: ['No apple is mentioned.', null, 'No flowers are mentioned.', 'Leaves are not what is picked here.'],
            why: 'The poem says, "I pick the last ripe plum I see."'
          },
          {
            id: 'rd-q2-exam-p2-q3',
            kind: 'detail',
            prompt: 'What does the poem say tomorrow will bring?',
            choices: ['A cooler breeze', 'A heavy rainstorm', 'An even hotter day', 'Snow'],
            answer: 0,
            feedback: [null, 'No rainstorm is mentioned.', 'The poem says the opposite — cooler, not hotter.', 'Snow is not mentioned in this poem.'],
            why: 'The poem says, "Tomorrow brings a cooler breeze."'
          },
          {
            id: 'rd-q2-exam-p2-q4',
            kind: 'detail',
            prompt: 'Where does the speaker sit on this last warm day?',
            choices: ['Inside by a window', 'Beneath the trees', 'On a rooftop', 'Beside a pool'],
            answer: 1,
            feedback: ['The speaker is outside, not by a window.', null, 'No rooftop is mentioned.', 'No pool is mentioned in this poem.'],
            why: 'The poem says, "Today, I sit beneath the trees."'
          },
          {
            id: 'rd-q2-exam-p2-q5',
            kind: 'inference',
            prompt: "Why might the speaker say they 'soak up every bit of noon'?",
            choices: ['Because they want to remember and enjoy this warmth before it is gone', 'Because they are cold and need to warm up quickly', 'Because they are bored and have nothing else to do', 'Because noon is the only time they are allowed outside'],
            answer: 0,
            feedback: [null, 'The poem describes warmth, not cold.', 'The poem shows real enjoyment, not boredom.', 'No rule about time outside is mentioned.'],
            why: 'Since the poem already says warm days are "near its prime" and ending soon, soaking up noon shows the speaker savoring it while it lasts.'
          },
          {
            id: 'rd-q2-exam-p2-q6',
            kind: 'word',
            prompt: "The poem says the heat is 'near its prime.' What does 'prime' mean here?",
            choices: ['Its best or strongest point, just before it fades', 'A kind of fruit', 'A number that cannot be divided', 'The very beginning of summer'],
            answer: 0,
            feedback: [null, 'Prime is not a fruit in this poem.', 'This is not about math.', 'The poem is near the end of summer, not the start.'],
            why: "Calling the heat 'near its prime' right before describing tomorrow's cooler breeze shows this warmth is at its peak, about to fade."
          }
        ]
      }
    ]
  }
};
