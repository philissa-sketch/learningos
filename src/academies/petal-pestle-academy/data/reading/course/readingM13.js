// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 13 · PLANT TALES FROM AROUND THE WORLD ·
// Quarter 4, weeks 25-26.
//
// New skill: COMPARE AND CONTRAST. Each lesson pairs two short, original
// plant folktales set in different parts of the world, inspired by the real
// anthology below (not retellings of any tale in it).
//
// Quarter 4 cap: same shape as Q3 — 14 words a sentence, floor 6.5 (held,
// not measured, per lib/readingCaps.js), long-word cap 10%. Sentences kept
// short on purpose.
//
// DRAFTING NOTE: every question drafted with correct answer at index 0 and
// feedback[0] = null, then rebalanced by a separate script pass. Kind order
// fixed per lesson/test (main, detail, word, inference) so no kind goes
// missing.
// ---------------------------------------------------------------------------

export const READING_M13 = {
  id: 'rd-m13',
  module: 13,
  quarter: 4,
  title: 'Plant Tales from Around the World',
  genre: 'folktale',
  skill: 'compare and contrast',
  khanWatch: null,
  book: {
    title: 'Magical Nature Tales: Stories from Around the World',
    author: 'Dawn Casey',
    publisher: 'Running Press Kids (Hachette Book Group)',
    ages: '8-12 (publisher)',
    verifiedOn: '2026-12-01',
    source: 'https://www.hachettebookgroup.com/titles/dawn-casey/magical-nature-tales/9780762489282/',
    note: 'The paired tales below are original, written in the spirit of this real anthology of nature folktales from around the world, not retellings of any tale inside it.'
  },
  lessons: [
    {
      id: 'rd-m13-01',
      module: 13,
      week: 25,
      day: 1,
      title: 'The Patient Rice and the Stubborn Cactus',
      skill: 'compare and contrast',
      text: `In a village by a river, a farmer planted rice. She watered it every day, but the rice seemed to grow so slowly. "Good rice takes patience," her grandmother told her. By harvest, the rice fed the whole village.

Far away in a dry desert, a cactus grew in cracked, thirsty ground. No rain fell for months. Still, the cactus held on, storing water deep inside itself. When rain finally came, the cactus bloomed bright flowers almost overnight.

Both the rice and the cactus faced a hard wait. But the rice grew slowly the whole time, while the cactus barely changed until the very end.`,
      questions: [
        {
          id: 'rd-m13-01-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Two plants that both survive by waiting, but in different ways', 'A farmer who gives up on growing rice', 'A desert that never receives any rain at all', 'A cactus that is planted next to a rice field'],
          answer: 0,
          feedback: [null, 'The farmer does not give up in this passage.', 'Rain is described as eventually falling in the desert.', 'The two plants are never shown growing in the same place.'],
          why: 'The passage presents the rice and the cactus side by side, showing how each one handles a long wait.'
        },
        {
          id: 'rd-m13-01-q2',
          kind: 'detail',
          prompt: 'According to the passage, how did the cactus survive months without rain?',
          choices: ["By growing extra-long roots overnight","By storing water deep inside itself","By shrinking down very small","By moving slowly toward the river"],
          answer: 1,
          feedback: ["No overnight root growth is mentioned.",null,"Shrinking is not described.","Plants cannot move toward a river."],
          why: 'The passage says, "Still, the cactus held on, storing water deep inside itself."'
        },
        {
          id: 'rd-m13-01-q3',
          kind: 'word',
          prompt: "The grandmother says, 'Good rice takes patience.' What does the word 'patience' mean here?",
          choices: ["A type of rice grown near rivers","The amount of water a plant needs","The ability to wait calmly without giving up","A tool used to harvest crops"],
          answer: 2,
          feedback: ["Patience is not a type of rice.","Water amount is a separate idea from patience.",null,"No tool is described in this passage."],
          why: "'Patience' means waiting calmly without giving up, which fits the slow, steady growth of the rice."
        },
        {
          id: 'rd-m13-01-q4',
          kind: 'inference',
          prompt: 'How did the rice and the cactus differ in the way they grew during their wait?',
          choices: ["Both plants grew at exactly the same steady pace the whole time","The rice grew instantly, while the cactus took months to sprout at all","The rice needed no water, while the cactus needed water every day","The rice grew slowly and steadily, while the cactus barely changed until the end"],
          answer: 3,
          feedback: ["The passage describes two different patterns of growth, not the same one.","The passage says the rice grew slowly, not instantly.","The passage says the rice was watered every day, not the cactus.",null],
          why: 'The passage directly contrasts them: "the rice grew slowly the whole time, while the cactus barely changed until the very end."'
        }
      ]
    },
    {
      id: 'rd-m13-02',
      module: 13,
      week: 25,
      day: 2,
      title: 'The Whispering Baobab and the Olive Branch',
      skill: 'compare and contrast',
      text: `Under a wide baobab tree, elders of a village gathered to solve problems. People said the ancient tree whispered wisdom to anyone who sat quietly beneath it and truly listened.

Across the sea, two neighbors argued over a stone wall between their fields. An old woman placed an olive branch between them. "Let this stand for peace," she said. The neighbors put down their anger and shook hands instead.

The baobab tree offered wisdom through its age and its quiet presence. The olive branch offered peace through a simple, shared symbol.`,
      questions: [
        {
          id: 'rd-m13-02-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Two different symbols that help people solve problems', 'A village that cuts down its oldest tree', 'Two neighbors who never make peace with each other', 'A storm that destroys an olive grove'],
          answer: 0,
          feedback: [null, 'The tree is not cut down in this passage.', 'The neighbors do make peace by the end.', 'No storm is mentioned.'],
          why: 'The passage shows the baobab tree and the olive branch each helping people in their own way.'
        },
        {
          id: 'rd-m13-02-q2',
          kind: 'detail',
          prompt: 'What did the old woman place between the arguing neighbors?',
          choices: ["A stone from the wall","An olive branch","A cup of water","A written letter"],
          answer: 1,
          feedback: ["The stone wall is the disagreement itself, not her gift.",null,"No water is mentioned.","No letter is mentioned."],
          why: 'The passage says, "An old woman placed an olive branch between them."'
        },
        {
          id: 'rd-m13-02-q3',
          kind: 'word',
          prompt: "The passage says the baobab tree 'whispered wisdom.' What does this phrase suggest?",
          choices: ["The tree made a loud noise in strong wind","The tree actually spoke out loud to everyone nearby","The tree seemed to quietly offer wise guidance to careful listeners","The tree gave people written notes to read"],
          answer: 2,
          feedback: ["A whisper is quiet, not loud.","Whispering suggests something quiet, not everyone hearing it aloud.",null,"No written notes are described."],
          why: "To say the tree 'whispered wisdom' is a way of suggesting it quietly offered guidance to anyone who sat and listened carefully, not that it literally spoke."
        },
        {
          id: 'rd-m13-02-q4',
          kind: 'inference',
          prompt: 'How do the baobab tree and the olive branch differ in how they help people?',
          choices: ["Neither plant actually helps the people in the passage","The baobab offers peace through a symbol, while the olive branch offers wisdom through listening","Both plants help people in the exact same way","The baobab offers wisdom through quiet listening, while the olive branch offers peace through a shared symbol"],
          answer: 3,
          feedback: ["Both plants are shown helping, just in different ways.","The passage assigns wisdom to the baobab and peace to the olive branch, not the reverse.","The passage clearly separates their two different roles.",null],
          why: 'The passage states this directly: "The baobab tree offered wisdom through its age and its quiet presence. The olive branch offered peace through a simple, shared symbol."'
        }
      ]
    },
    {
      id: 'rd-m13-03',
      module: 13,
      week: 25,
      day: 3,
      title: 'The Sunflower That Turned and the Lotus That Rose',
      skill: 'compare and contrast',
      text: `A sunflower grew at the edge of a field. All day, it slowly turned its face to follow the sun, from morning until evening.

In a muddy pond nearby, a lotus pushed up through the thick mud at the bottom. Its roots stayed buried in the dirt, but its flower rose above the water, clean and bright.

The sunflower reached toward something bright above it. The lotus rose up out of something dark and messy below it. Both plants ended up facing the light, but they started from very different places.`,
      questions: [
        {
          id: 'rd-m13-03-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Two plants that reach toward light in different ways', 'A sunflower that refuses to grow at all', 'A pond that dries up completely', 'A lotus that grows underground forever'],
          answer: 0,
          feedback: [null, 'The sunflower does grow throughout the passage.', 'The pond is not described as drying up.', 'The lotus rises above the water, not staying underground.'],
          why: 'The passage follows both the sunflower and the lotus as each one turns or rises toward light.'
        },
        {
          id: 'rd-m13-03-q2',
          kind: 'detail',
          prompt: 'According to the passage, what does the sunflower do all day?',
          choices: ["Closes its petals at noon","Slowly turns its face to follow the sun","Grows taller every single hour","Drops its seeds onto the field"],
          answer: 1,
          feedback: ["Closing at noon is not described.",null,"Hour-by-hour growth is not described.","Dropping seeds is not described in this passage."],
          why: 'The passage says, "All day, it slowly turned its face to follow the sun, from morning until evening."'
        },
        {
          id: 'rd-m13-03-q3',
          kind: 'word',
          prompt: "The passage describes the lotus rising from 'thick mud.' What does this phrase suggest about where the lotus starts out?",
          choices: ["A spot high above the water","A clean, dry patch of soil","A messy, difficult place at the bottom of the pond","A garden far away from any water"],
          answer: 2,
          feedback: ["The lotus starts at the bottom, not high above the water.","Mud is wet and messy, not dry.",null,"The passage places it in a pond, not a garden."],
          why: "'Thick mud' suggests a messy, difficult starting place, which makes the lotus rising up clean and bright feel like a real accomplishment."
        },
        {
          id: 'rd-m13-03-q4',
          kind: 'inference',
          prompt: 'How do the sunflower and the lotus differ in where they start?',
          choices: ["Neither plant is described as starting anywhere in particular","The sunflower starts in mud, while the lotus starts in sunlight","Both plants start in the exact same kind of place","The sunflower starts in open sunlight, while the lotus starts buried in dark mud"],
          answer: 3,
          feedback: ["A clear starting place is given for each plant.","The passage places the sunflower in a sunlit field, not mud.","The passage gives two different starting conditions, not one.",null],
          why: 'The passage says the sunflower "reached toward something bright above it," while the lotus "rose up out of something dark and messy below it," showing two very different starting points.'
        }
      ]
    },
    {
      id: 'rd-m13-04',
      module: 13,
      week: 26,
      day: 1,
      title: 'The Bending Bamboo and the Steady Maple',
      skill: 'compare and contrast',
      text: `A strong wind swept through a bamboo forest. The bamboo stalks bent nearly to the ground, then sprang back up straight once the wind passed.

In a northern forest, an old maple tree stood through the same kind of storm. Its thick trunk barely moved. Its strong roots held firm, deep in the soil.

Neither plant broke in the storm. But the bamboo survived by bending with the wind, while the maple survived by standing firm against it.`,
      questions: [
        {
          id: 'rd-m13-04-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Two trees that each survive a storm in their own way', 'A storm that destroys an entire forest', 'A bamboo forest that is cut down by people', 'A maple tree that falls over in the wind'],
          answer: 0,
          feedback: [null, 'The forest is not destroyed in this passage.', 'No cutting down is mentioned.', 'The maple tree stands firm, not falling.'],
          why: 'The passage shows both the bamboo and the maple making it through the same storm, each in a different way.'
        },
        {
          id: 'rd-m13-04-q2',
          kind: 'detail',
          prompt: 'What happened to the bamboo stalks during the storm?',
          choices: ["They snapped in half right away","They bent nearly to the ground, then sprang back up","They were pulled completely out of the ground","They turned a different color"],
          answer: 1,
          feedback: ["The passage says the bamboo survives, not snaps.",null,"Being pulled out is not described.","Color change is not mentioned."],
          why: 'The passage says, "The bamboo stalks bent nearly to the ground, then sprang back up straight once the wind passed."'
        },
        {
          id: 'rd-m13-04-q3',
          kind: 'word',
          prompt: "The passage says the maple's roots 'held firm.' What does this phrase mean?",
          choices: ["The roots were pulled up by the wind","The roots grew quickly during the storm","The roots stayed strongly in place without moving","The roots changed shape to match the bamboo"],
          answer: 2,
          feedback: ["The passage says the roots held, not that they were pulled up.","Growth speed is not what this phrase describes.",null,"The maple and bamboo are shown reacting differently, not becoming alike."],
          why: "To say roots 'held firm' means they stayed strongly in place, which is why the trunk barely moved at all."
        },
        {
          id: 'rd-m13-04-q4',
          kind: 'inference',
          prompt: 'How did the bamboo and the maple differ in the way they survived the storm?',
          choices: ["Neither tree actually survived the storm","The bamboo stood firm, while the maple bent with the wind","Both trees survived in exactly the same way","The bamboo survived by bending with the wind, while the maple survived by standing firm"],
          answer: 3,
          feedback: ["Both trees are described as surviving the storm.","The passage assigns bending to the bamboo and standing firm to the maple, not the reverse.","The passage describes two different survival strategies.",null],
          why: 'The passage states this directly: "the bamboo survived by bending with the wind, while the maple survived by standing firm against it."'
        }
      ]
    },
    {
      id: 'rd-m13-05',
      module: 13,
      week: 26,
      day: 2,
      title: 'The Mighty Oak and the Generous Banana Tree',
      skill: 'compare and contrast',
      text: `An old oak tree stood at the center of a town square for two hundred years. Generations of children climbed its branches and sat in its shade.

On an island far away, a banana tree grew quickly near a family's home. Within a year, it produced bunches of fruit the family shared with their neighbors.

The oak tree gave something slow and lasting: shade and shelter across many lifetimes. The banana tree gave something fast and generous: fresh fruit, again and again, within a single season.`,
      questions: [
        {
          id: 'rd-m13-05-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Two trees that give something valuable to people, but in different ways', 'A town that cuts down its old oak tree', 'A family that moves away from their banana tree', 'An oak tree that produces fruit every season'],
          answer: 0,
          feedback: [null, 'The oak tree is not cut down in this passage.', 'The family stays near their tree and shares its fruit.', 'The passage assigns fruit to the banana tree, not the oak.'],
          why: 'The passage shows how the oak tree and the banana tree each give something valuable, just on very different timelines.'
        },
        {
          id: 'rd-m13-05-q2',
          kind: 'detail',
          prompt: 'How long had the oak tree stood in the town square?',
          choices: ["Twenty years","Two hundred years","Two years","Two thousand years"],
          answer: 1,
          feedback: ["The passage gives a much larger number.",null,"The passage gives a much smaller number.","The passage gives a smaller number."],
          why: 'The passage says, "An old oak tree stood at the center of a town square for two hundred years."'
        },
        {
          id: 'rd-m13-05-q3',
          kind: 'word',
          prompt: "The passage describes the banana tree as 'generous.' What does this word mean here?",
          choices: ["Slow to grow or produce fruit","Unwilling to share with anyone","Willing to give freely to others","Difficult to care for"],
          answer: 2,
          feedback: ["The passage says it grows and produces fruit quickly.","Generous means the opposite — willing to share.",null,"Difficulty of care is not discussed here."],
          why: "'Generous' means willing to give freely, which fits the family sharing the banana tree's fruit with their neighbors."
        },
        {
          id: 'rd-m13-05-q4',
          kind: 'inference',
          prompt: 'How do the gifts of the oak tree and the banana tree differ?',
          choices: ["Neither tree is described as giving anything at all","The oak gives fast fruit, while the banana tree gives slow shelter","Both trees give the exact same kind of gift to people","The oak gives slow, lasting shelter, while the banana tree gives fast, repeated fruit"],
          answer: 3,
          feedback: ["Both trees are shown giving something valuable.","The passage assigns shelter to the oak and fruit to the banana tree, not the reverse.","The passage clearly separates their two kinds of gifts.",null],
          why: 'The passage states this directly: "The oak tree gave something slow and lasting... The banana tree gave something fast and generous."'
        }
      ]
    },
    {
      id: 'rd-m13-06',
      module: 13,
      week: 26,
      day: 3,
      title: 'The Healing Ginger and the Hidden Potato',
      skill: 'compare and contrast',
      text: `When villagers caught a cold, healers brewed warm tea made from ginger root. Within a day or two, their coughs and chills would start to fade.

High in the mountains, farmers grew potatoes underground, hidden beneath the soil where frost could not reach them. Even in the coldest winters, families could still dig up potatoes to eat.

Both ginger and potatoes grow in the ground and help people survive hard times. Ginger helps people heal once they are already sick. Potatoes help people avoid going hungry in the first place.`,
      questions: [
        {
          id: 'rd-m13-06-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Two root plants that help people in different ways', 'A village that runs completely out of food', 'A healer who refuses to treat anyone', 'A type of potato that only grows in summer'],
          answer: 0,
          feedback: [null, 'Food is not described as running out completely.', 'The healer is shown helping, not refusing.', 'The potatoes are described as surviving winter, not only growing in summer.'],
          why: 'The passage compares how ginger and potatoes each help people survive, just in different ways.'
        },
        {
          id: 'rd-m13-06-q2',
          kind: 'detail',
          prompt: 'Where are the potatoes hidden, according to the passage?',
          choices: ["Inside a wooden storage box","Underground, beneath the soil","Hanging from tree branches","Floating in a mountain lake"],
          answer: 1,
          feedback: ["A storage box is not mentioned.",null,"Potatoes are root vegetables, not described as growing on branches here.","No lake is mentioned in this passage."],
          why: 'The passage says, "farmers grew potatoes underground, hidden beneath the soil where frost could not reach them."'
        },
        {
          id: 'rd-m13-06-q3',
          kind: 'word',
          prompt: "The passage says ginger tea helps coughs and chills 'fade.' What does the word 'fade' mean here?",
          choices: ["Spread to other people quickly","Suddenly become much worse","Gradually become weaker and go away","Stay exactly the same forever"],
          answer: 2,
          feedback: ["Spreading to others is a different idea.","Fading describes improvement, not worsening.",null,"Fade implies change, not staying the same."],
          why: "'Fade' means to gradually become weaker and disappear, which fits coughs and chills easing after warm ginger tea."
        },
        {
          id: 'rd-m13-06-q4',
          kind: 'inference',
          prompt: 'How do ginger and potatoes differ in how they help people?',
          choices: ["Neither plant is shown helping people at all","Ginger helps people avoid hunger, while potatoes help people heal once sick","Both plants help people in the exact same way","Ginger helps people heal once sick, while potatoes help people avoid hunger beforehand"],
          answer: 3,
          feedback: ["Both plants are shown helping people survive hard times.","The passage assigns healing to ginger and hunger-prevention to potatoes, not the reverse.","The passage clearly separates their two roles.",null],
          why: 'The passage states this directly: "Ginger helps people heal once they are already sick. Potatoes help people avoid going hungry in the first place."'
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m13-t1',
      module: 13,
      week: 25,
      kind: 'weekly',
      readAloud: false,
      title: 'Three Plants, Three Lessons',
      text: `A farmer waited patiently as her rice grew slowly, day after day. It finally fed her whole village.

Far away, a cactus barely changed for months in dry desert soil. The moment rain finally came, it burst into bright flowers almost overnight.

Meanwhile, a baobab tree stood quietly for generations. People said it whispered wisdom to anyone who sat beneath it and listened carefully.

All three plants required people to wait. But the rice grew steadily the whole time. The cactus changed suddenly at the very end. The baobab simply stayed the same, offering wisdom instead of growth.`,
      questions: [
        {
          id: 'rd-m13-t1-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Three plants that each teach a different lesson about waiting', 'A farmer who refuses to grow rice anymore', 'A desert where no plants can survive at all', 'A baobab tree that is finally cut down'],
          answer: 0,
          feedback: [null, 'The farmer continues growing rice in this passage.', 'The cactus clearly survives in the desert.', 'The baobab tree is not cut down here.'],
          why: 'The passage brings together the rice, the cactus, and the baobab tree to compare what each one shows about waiting.'
        },
        {
          id: 'rd-m13-t1-q2',
          kind: 'detail',
          prompt: 'What finally happened to the cactus after months without rain?',
          choices: ["It slowly turned brown and died","It burst into bright flowers almost overnight","It grew taller very gradually","It was dug up and moved elsewhere"],
          answer: 1,
          feedback: ["The cactus survives and blooms, rather than dying.",null,"The change is described as sudden, not gradual.","No moving of the cactus is mentioned."],
          why: 'The passage says, "The moment rain finally came, it burst into bright flowers almost overnight."'
        },
        {
          id: 'rd-m13-t1-q3',
          kind: 'detail',
          prompt: 'What did people say the baobab tree offered to those who sat beneath it?',
          choices: ["Fruit they could pick and eat","Shade from the hot sun only","Wisdom, to those who listened carefully","A place to plant new seeds"],
          answer: 2,
          feedback: ["No fruit is mentioned for the baobab in this passage.","Shade is not the focus mentioned for the baobab here.",null,"Planting seeds is not described here."],
          why: 'The passage says, "People said it whispered wisdom to anyone who sat beneath it and listened carefully."'
        },
        {
          id: 'rd-m13-t1-q4',
          kind: 'detail',
          prompt: 'According to the passage, how did the rice grow compared to the cactus?',
          choices: ["Neither plant actually grew at all","The rice changed suddenly, while the cactus grew steadily","Both plants grew in exactly the same steady way","The rice grew steadily, while the cactus changed suddenly at the end"],
          answer: 3,
          feedback: ["Growth is described for both plants.","The passage assigns steady growth to the rice, not the cactus.","The passage describes two different growth patterns.",null],
          why: 'The passage says, "the rice grew steadily the whole time. The cactus changed suddenly at the very end."'
        },
        {
          id: 'rd-m13-t1-q5',
          kind: 'inference',
          prompt: 'How does the baobab tree differ from the rice and the cactus in this passage?',
          choices: ['The baobab stayed the same and offered wisdom, rather than growing or changing', 'The baobab grew the fastest of all three plants', 'The baobab also burst into sudden flowers like the cactus', 'The baobab needed daily watering like the rice'],
          answer: 0,
          feedback: [null, 'Fast growth is not described for the baobab.', 'Sudden flowers are described for the cactus, not the baobab.', 'Daily watering is described for the rice, not the baobab.'],
          why: 'The passage says, "the baobab simply stayed the same, offering wisdom instead of growth," setting it apart from the other two plants.'
        },
        {
          id: 'rd-m13-t1-q6',
          kind: 'word',
          prompt: "The passage says all three plants 'required people to wait.' What does the word 'required' mean here?",
          choices: ["Made impossible to happen","Made necessary or demanded","Offered as an extra choice","Prevented completely from happening"],
          answer: 1,
          feedback: ["Required does not mean impossible.",null,"Required means necessary, not optional.","Required does not mean prevented."],
          why: "'Required' means something was made necessary, which fits how each plant made people wait before showing its value."
        }
      ]
    },
    {
      id: 'rd-m13-t2',
      module: 13,
      week: 26,
      kind: 'weekly',
      readAloud: false,
      title: 'Bending, Standing, and Giving',
      text: `During a fierce storm, bamboo stalks bent nearly to the ground. Then they sprang back up once the wind died down.

Nearby, an old maple tree stood firm against the very same storm. Its thick trunk barely moved at all.

Elsewhere, an oak tree in a town square had given shade to children for two hundred years. A young banana tree nearby had already produced fruit for neighbors within its very first year.

The bamboo and the maple each survived the storm differently. The oak and the banana tree each gave to people differently too. One gave slowly, and one gave quickly.`,
      questions: [
        {
          id: 'rd-m13-t2-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ["A banana tree that takes two hundred years to grow fruit","A storm that destroys every plant it touches","Several plants that each respond to hardship or give to people in their own way","An oak tree that is blown over by the wind"],
          answer: 2,
          feedback: ["The passage assigns two hundred years to the oak, not the banana tree.","None of the plants are destroyed in this passage.",null,"The oak tree is described as standing firm, not falling."],
          why: 'The passage brings together four different plants to compare how each one survives or gives.'
        },
        {
          id: 'rd-m13-t2-q2',
          kind: 'detail',
          prompt: 'What happened to the bamboo during the storm?',
          choices: ["It was uprooted and carried away","It stood completely still the whole time","It snapped in half from the wind","It bent nearly to the ground, then sprang back up"],
          answer: 3,
          feedback: ["Being carried away is not mentioned.","Standing still describes the maple, not the bamboo.","The bamboo is described as surviving, not snapping.",null],
          why: 'The passage says, "bamboo stalks bent nearly to the ground. Then they sprang back up once the wind died down."'
        },
        {
          id: 'rd-m13-t2-q3',
          kind: 'detail',
          prompt: 'How long had the oak tree given shade in the town square?',
          choices: ['Two hundred years', 'Two years', 'Twenty years', 'Two thousand years'],
          answer: 0,
          feedback: [null, 'The passage gives a much smaller number.', 'The passage gives a larger number.', 'The passage gives a smaller number.'],
          why: 'The passage says, "an oak tree in a town square had given shade to children for two hundred years."'
        },
        {
          id: 'rd-m13-t2-q4',
          kind: 'detail',
          prompt: 'How quickly did the banana tree produce fruit, according to the passage?',
          choices: ["After about ten years","Within its very first year","After two hundred years","It never produced any fruit"],
          answer: 1,
          feedback: ["The passage gives a much shorter time.",null,"Two hundred years is given for the oak tree, not the banana tree.","The passage says fruit was produced."],
          why: 'The passage says, "A young banana tree nearby had already produced fruit for neighbors within its very first year."'
        },
        {
          id: 'rd-m13-t2-q5',
          kind: 'inference',
          prompt: 'How did the bamboo and the maple differ in handling the storm?',
          choices: ["Both plants reacted in the exact same way","The bamboo stood firm, while the maple bent with the wind","The bamboo survived by bending, while the maple survived by standing firm","Neither plant survived the storm"],
          answer: 2,
          feedback: ["The passage describes two different reactions.","The passage assigns bending to the bamboo and standing firm to the maple, not the reverse.",null,"Both plants are described as surviving."],
          why: 'The passage contrasts bamboo bending and springing back with the maple standing firm and barely moving at all.'
        },
        {
          id: 'rd-m13-t2-q6',
          kind: 'word',
          prompt: "The passage says the oak gave shade 'slowly' and the banana tree gave fruit 'quickly.' What do these two words highlight?",
          choices: ["A difference in which plant is older than the other","A difference in which plant is taller","A difference in which plant needs more water","A difference in how fast each plant provided something valuable to people"],
          answer: 3,
          feedback: ["Age is implied for the oak but is not the focus of these two words.","Height is not discussed in this passage.","Water needs are not discussed in this passage.",null],
          why: "'Slowly' and 'quickly' highlight the difference in timing between how the oak and the banana tree each provided something valuable."
        }
      ]
    }
  ]
};
