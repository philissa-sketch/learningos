// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 5 · STORIES FROM THE GARDEN · Quarter 2, weeks 9-10
//
// New skill: PROBLEM AND SOLUTION. Modules 1-4 covered a surprising-teller
// story, an informational theme, a where-people-live theme, and order of
// events. This is the natural next step in sequence, and the garden setting
// keeps the herbalist thread running (Gigi's standing preference).
//
// Measured by analyse() against the Quarter 2 cap: 12 words a sentence, 7%
// long words (lib/readingCaps.js). No floor in Q2.
// ---------------------------------------------------------------------------

export const READING_M5 = {
  id: 'rd-m5',
  module: 5,
  quarter: 2,
  title: 'Stories from the Garden',
  genre: 'fiction',
  skill: 'problem and solution',
  khanWatch: null,
  book: {
    title: 'The Curious Garden',
    author: 'Peter Brown',
    publisher: 'Little, Brown and Company',
    ages: 'Ages 4-8 (publisher)',
    note: 'A boy finds a small, struggling garden on an old railway track and brings it back to life, and it spreads across the whole city.',
    verifiedOn: '2026-11-30',
    source: 'https://www.hachettebookgroup.com/titles/peter-brown/the-curious-garden/9780316015479/'
  },
  lessons: [
    {
      id: 'rd-m5-01',
      module: 5,
      week: 9,
      day: 1,
      title: 'The Dry Patch',
      skill: 'naming the problem',
      text: `Mira had a garden bed by the back step. Every spring it grew tomatoes and beans.

This spring, nothing came up. The soil looked grey and hard, like old bread. When Mira pressed her finger into it, nothing crumbled.

She asked her grandmother why. Her grandmother knelt down and rubbed a little soil between her fingers. "This soil is thirsty," she said. "And it is tired. Nothing has fed it in a long time."

Mira did not know soil could get tired. She thought only people got tired.

"What do we do?" Mira asked.

Her grandmother smiled. "We feed it. Then we wait."`,
      questions: [
        {
          id: 'rd-m5-01-q1',
          kind: 'main',
          prompt: 'What is the problem in this passage?',
          choices: ['Mira does not like tomatoes', 'There is too much rain', 'Mira’s grandmother is tired', 'Nothing is growing in the garden bed'],
          answer: 3,
          feedback: ['The passage never says what Mira likes to eat.', 'Rain is never mentioned.', 'The soil is tired, not the grandmother.', null],
          why: 'The passage opens by saying the garden always grew tomatoes and beans, then says this spring nothing came up.'
        },
        {
          id: 'rd-m5-01-q2',
          kind: 'word',
          prompt: '"This soil is thirsty," she said. What does thirsty mean here?',
          choices: ['Covered in ice', 'Full of bugs', 'Painted grey', 'Needing water'],
          answer: 3,
          feedback: ['Nothing in the passage mentions ice.', 'Bugs are not mentioned.', 'Grey is how it looks, not a color someone painted on.', null],
          why: 'Soil that is thirsty needs water, the same way a thirsty person needs a drink.'
        },
        {
          id: 'rd-m5-01-q3',
          kind: 'detail',
          prompt: 'How did the soil look and feel?',
          choices: ['Soft and dark', 'Grey and hard, like old bread', 'Wet and muddy', 'Covered in flowers'],
          answer: 1,
          feedback: ['The passage says the opposite.', null, 'It was not described as wet.', 'Nothing is growing yet.'],
          why: 'The passage says the soil "looked grey and hard, like old bread."'
        },
        {
          id: 'rd-m5-01-q4',
          kind: 'inference',
          prompt: 'Why does Mira’s grandmother say to feed the soil and then wait?',
          choices: ['Because Mira asked her to wait', 'Because she does not know what else to do', 'Because the soil needs time to recover, not just one quick fix', 'Because it is almost winter'],
          answer: 2,
          feedback: ['Mira asked what to do, not to wait.', 'She answers calmly and clearly, like someone who knows.', null, 'The passage says it is spring.'],
          why: 'A tired, thirsty soil does not fix itself in one day; feeding it and waiting shows that healing it takes time.'
        }
      ]
    },
    {
      id: 'rd-m5-02',
      module: 5,
      week: 9,
      day: 2,
      title: 'Feeding the Soil',
      skill: 'problem and solution — first step',
      text: `Mira’s grandmother showed her a bin by the fence. It was full of old banana peels, eggshells, and dead leaves. "This is compost," she said. "Old food and leaves break down and become food for the soil."

Mira wrinkled her nose. "That is garbage."

"It was," her grandmother said. "Now it is almost ready to feed something new."

They spread two big scoops of compost over the dry patch. Then they watered it slowly. The water had time to soak in instead of running off.

"Now what?" Mira asked.

"Now the soil rests," her grandmother said. "We check on it every few days. A garden does not grow because we watch it. It grows because we keep feeding it."`,
      questions: [
        {
          id: 'rd-m5-02-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Mira and her grandmother feeding the soil with compost', 'A trip to buy new plants', 'Why Mira dislikes gardening', 'A storm that ruined the garden'],
          answer: 0,
          feedback: [null, 'No trip to buy plants happens here.', 'Mira does not say she dislikes gardening.', 'No storm is mentioned.'],
          why: 'The whole passage is about spreading compost and watering the dry patch.'
        },
        {
          id: 'rd-m5-02-q2',
          kind: 'word',
          prompt: '"Old food and leaves break down and become food for the soil." What is compost?',
          choices: ['A type of watering can', 'A kind of flower', 'A fence around the garden', 'Old food and leaves that have broken down into soil food'],
          answer: 3,
          feedback: ['A watering can is a tool, not food scraps.', 'Compost is not a flower.', 'The fence is just where the bin sits.', null],
          why: 'The passage defines it directly: old food and leaves break down and become food for the soil.'
        },
        {
          id: 'rd-m5-02-q3',
          kind: 'detail',
          prompt: 'How did they water the compost?',
          choices: ['Quickly, all at once', 'With warm water only', 'They did not water it at all', 'Slowly, so it had time to soak in'],
          answer: 3,
          feedback: ['The passage says the opposite.', 'Water temperature is never mentioned.', 'They did water it.', null],
          why: 'The passage says they "watered it slowly," and that "the water had time to soak in instead of running off."'
        },
        {
          id: 'rd-m5-02-q4',
          kind: 'inference',
          prompt: 'Why does the grandmother say a garden grows because "we keep feeding it," not because we watch it?',
          choices: ['Watching a plant can hurt it', 'Growth comes from steady care, not from attention alone', 'She does not like to be watched', 'Plants grow faster in the dark'],
          answer: 1,
          feedback: ['Watching does not hurt a plant.', null, 'This is not about her being watched.', 'Nothing about darkness is said.'],
          why: 'She is pointing out that real change comes from the actions you repeat, like feeding and watering, not from simply looking at the problem.'
        }
      ]
    },
    {
      id: 'rd-m5-03',
      module: 5,
      week: 9,
      day: 3,
      title: 'The First Green',
      skill: 'cause and effect',
      text: `Five days after the compost went down, Mira ran out to check the dry patch before breakfast.

She almost missed it. A tiny green shoot, no taller than her thumb, was pushing up through the dirt.

"Grandma! Come look!" Mira called.

Her grandmother knelt beside her. "There it is," she said softly. "The soil had what it needed all along. It just needed help getting it back."

Mira touched the tiny leaf, very gently. "Is it a tomato?"

"Maybe," her grandmother said. "Or maybe it is a weed that got here first. Either way, something decided this soil was worth growing in again."

Mira smiled. She had not expected a patch of old dirt to feel like good news.`,
      questions: [
        {
          id: 'rd-m5-03-q1',
          kind: 'main',
          prompt: 'What happens in this passage?',
          choices: ['Mira’s grandmother buys new soil', 'Mira plants a new tree', 'Mira finds a tiny green shoot growing in the dry patch', 'The garden gets flooded'],
          answer: 2,
          feedback: ['No new soil is bought in this passage.', 'No new tree is planted.', null, 'There is no flood.'],
          why: 'The passage centers on Mira spotting a tiny green shoot pushing up through the dirt.'
        },
        {
          id: 'rd-m5-03-q2',
          kind: 'detail',
          prompt: 'What does Mira’s grandmother say caused the shoot to grow?',
          choices: ['New seeds that she secretly planted', 'A neighbor’s garden spreading over', 'Rain that fell overnight', 'The soil had what it needed all along, and the compost helped it get that back'],
          answer: 3,
          feedback: ['Nothing about secret seeds is said.', 'No neighbor is mentioned.', 'No rain is mentioned.', null],
          why: 'The grandmother says, "The soil had what it needed all along. It just needed help getting it back" — meaning the compost and water caused this.'
        },
        {
          id: 'rd-m5-03-q3',
          kind: 'inference',
          prompt: 'Why does Mira say the dirt patch "felt like good news"?',
          choices: ['Because something is finally growing after she worried it would not', 'Because she found money in the dirt', 'Because her grandmother gave her a gift', 'Because school was canceled'],
          answer: 0,
          feedback: [null, 'Nothing like that happens.', 'No gift is mentioned.', 'School is not mentioned at all.'],
          why: 'The whole module has been about the soil being dry and nothing growing, so the first shoot is proof the work paid off.'
        },
        {
          id: 'rd-m5-03-q4',
          kind: 'word',
          prompt: 'A tiny green "shoot" came up. What is a shoot?',
          choices: ['A loud sound', 'The first small stem of a new plant pushing up from the soil', 'A kind of tool', 'A grown tree'],
          answer: 1,
          feedback: ['No sound is described.', null, 'It is not a tool.', 'It is described as tiny, not grown.'],
          why: 'The passage describes it as "a tiny green shoot, no taller than her thumb, pushing up through the dirt" — the very beginning of a plant.'
        }
      ]
    },
    {
      id: 'rd-m5-04',
      module: 5,
      week: 10,
      day: 1,
      title: 'Too Much of a Good Thing',
      skill: 'problem and solution',
      text: `By midsummer, Mira’s dry patch was not dry anymore. It was the opposite problem now.

The tomato plant had grown very fast. Its branches flopped over, heavy with fruit. Some tomatoes touched the dirt and started to rot.

"We fed it too well," her grandmother laughed. "We forgot to help it stand. Even a strong plant needs support."

They found three old wooden stakes in the shed. Mira pushed each one gently into the soil near the plant. She was careful not to hurt the roots. Her grandmother tied soft strips of cloth around the branches. She tied them to the stakes too. She left them loose enough for the plant to keep growing.

By the next morning, the tomatoes hung above the dirt. They were no longer touching the ground.`,
      questions: [
        {
          id: 'rd-m5-04-q1',
          kind: 'main',
          prompt: 'What new problem does the tomato plant have?',
          choices: ['It is dying from no water', 'A storm knocked it down', 'It has no tomatoes at all', 'It grew so much that its branches flopped over and tomatoes touched the dirt'],
          answer: 3,
          feedback: ['The opposite is true now.', 'No storm is mentioned.', 'It has plenty of tomatoes.', null],
          why: 'The passage says the branches "flopped over, heavy with fruit" and that "some tomatoes touched the dirt and started to rot."'
        },
        {
          id: 'rd-m5-04-q2',
          kind: 'detail',
          prompt: 'What solution did Mira and her grandmother use?',
          choices: ['They cut the branches off', 'They stopped watering it', 'They moved the whole plant', 'They used wooden stakes and soft cloth to hold the branches up'],
          answer: 3,
          feedback: ['No cutting happens.', 'Watering is not mentioned as stopping.', 'The plant stays where it is.', null],
          why: 'The passage describes pushing stakes into the soil and tying cloth strips around the branches and stakes.'
        },
        {
          id: 'rd-m5-04-q3',
          kind: 'inference',
          prompt: '"Even a strong plant needs support." What does this line suggest?',
          choices: ['Strong things can still need help to stay upright', 'The plant was actually weak the whole time', 'Support means watering more', 'The grandmother dislikes tomatoes'],
          answer: 0,
          feedback: [null, 'The passage calls it a strong plant.', 'Support here means stakes, not water.', 'Nothing suggests she dislikes tomatoes.'],
          why: 'The grandmother says this right after describing how heavy and healthy the plant had grown — strength alone was not enough to keep it standing.'
        },
        {
          id: 'rd-m5-04-q4',
          kind: 'word',
          prompt: 'The branches "flopped over." What does flopped mean here?',
          choices: ['Stood up straight', 'Fell or drooped down loosely', 'Grew new leaves', 'Changed color'],
          answer: 1,
          feedback: ['The opposite happened.', null, 'New leaves are not mentioned.', 'Color is not mentioned.'],
          why: 'The branches were too heavy to stand up, so they drooped down toward the dirt.'
        }
      ]
    },
    {
      id: 'rd-m5-05',
      module: 5,
      week: 10,
      day: 2,
      title: 'The Hungry Visitor',
      skill: 'problem and solution',
      text: `One morning, Mira found bite marks on the bean leaves. Small, round holes, as if something had nibbled straight through.

"Rabbits," her grandmother said, kneeling to check the soil for tracks. "They love bean leaves most of all."

Mira wanted to build a wall around the whole garden. Her grandmother shook her head. "A wall that tall would block the sun too. We do not need to keep every rabbit out. We just need to protect the beans."

They found a roll of thin wire mesh in the shed. They wrapped it in a loose circle around the bean plants only. It was low enough for Mira to reach in. She could still water the beans easily.

The next morning, the bite marks had stopped. The tomatoes and herbs were left unprotected, but they stayed untouched. The rabbits had never wanted those.`,
      questions: [
        {
          id: 'rd-m5-05-q1',
          kind: 'main',
          prompt: 'What is the problem in this passage?',
          choices: ['Mira does not like beans', 'The beans will not grow at all', 'Rabbits are eating the bean leaves', 'The wire mesh is broken'],
          answer: 2,
          feedback: ['Her feelings about beans are not mentioned.', 'The beans are growing, just being eaten.', null, 'The mesh has not been used yet at that point.'],
          why: 'The passage opens with bite marks on the bean leaves and the grandmother naming rabbits as the cause.'
        },
        {
          id: 'rd-m5-05-q2',
          kind: 'inference',
          prompt: 'Why does the grandmother say no to a tall wall around the whole garden?',
          choices: ['A wall that tall would block the sun the whole garden needs', 'She does not have enough wood', 'She likes rabbits too much to keep them out at all', 'Mira is too small to build one'],
          answer: 0,
          feedback: [null, 'Wood is never mentioned.', 'She still wants to protect the beans from them.', 'Building strength is not discussed.'],
          why: 'She explains directly: "A wall that tall would block the sun too."'
        },
        {
          id: 'rd-m5-05-q3',
          kind: 'detail',
          prompt: 'What solution did they choose instead of a tall wall?',
          choices: ['Moving the beans indoors', 'A scarecrow', 'A loose wire mesh circle around just the bean plants', 'Spraying the leaves with water'],
          answer: 2,
          feedback: ['The beans stay outside.', 'No scarecrow is mentioned.', null, 'Spraying is not mentioned.'],
          why: 'The passage says they wrapped "a loose circle of thin wire mesh... around the bean plants only."'
        },
        {
          id: 'rd-m5-05-q4',
          kind: 'word',
          prompt: 'The passage says the mesh was wrapped "low enough that Mira could still reach in." What does this tell you about the solution?',
          choices: ['It solved the rabbit problem without stopping Mira from watering the beans', 'It made the garden harder to take care of', 'It was too tall for Mira to see over', 'It replaced the need for watering'],
          answer: 0,
          feedback: [null, 'It was built so care would stay easy.', 'The passage says it was low, not tall.', 'Watering is still needed; the mesh just keeps rabbits out.'],
          why: 'A good solution fixes the real problem (rabbits) without creating a new one (Mira unable to reach the plants), and "low enough that Mira could still reach in" shows that was planned on purpose.'
        }
      ]
    },
    {
      id: 'rd-m5-06',
      module: 5,
      week: 10,
      day: 3,
      title: 'The Whole Street',
      skill: 'problem and solution — looking back',
      text: `By the end of summer, Mira’s garden bed was full: tomatoes on their stakes, beans safe behind their wire, and herbs her grandmother used for tea.

Mira’s neighbor, Mr. Diallo, stopped by the fence one evening. "My own yard has the same grey, tired dirt yours had in spring," he said. "How did you fix it?"

Mira told him about the compost, the slow watering, the stakes, and the wire mesh. She was surprised how much she remembered — not just what they did, but why each thing had worked.

"It was never one fix," she said. "Every time something new went wrong, we found what it actually needed, instead of guessing."

Mr. Diallo smiled. "Then I suppose I need to start a compost pile of my own."`,
      questions: [
        {
          id: 'rd-m5-06-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['A new storm damaging the garden', 'Mr. Diallo building a fence', 'Mira explaining to a neighbor how she solved each garden problem all summer', 'Mira losing interest in gardening'],
          answer: 2,
          feedback: ['No storm is mentioned.', 'No fence-building happens here.', null, 'She remembers everything clearly, which shows the opposite.'],
          why: 'The passage shows Mira retelling the whole summer’s problems and solutions to her neighbor.'
        },
        {
          id: 'rd-m5-06-q2',
          kind: 'detail',
          prompt: 'What does Mira say was never "one fix"?',
          choices: ['Fixing the garden all summer', 'Planting the tomatoes', 'Talking to Mr. Diallo', 'Watering once'],
          answer: 0,
          feedback: [null, 'Planting is only one step among several.', 'That conversation is happening now, not what she is describing.', 'Watering is only one part of the story.'],
          why: 'She says, "It was never one fix... every time something new went wrong, we found what it actually needed."'
        },
        {
          id: 'rd-m5-06-q3',
          kind: 'inference',
          prompt: 'Why might Mira list the compost, the stakes, and the wire mesh together at the end?',
          choices: ['To show the garden actually failed', 'Because she forgot what she used them for', 'To show that each different problem across the summer got a different, fitting solution', 'Because Mr. Diallo asked for a list of supplies to buy'],
          answer: 2,
          feedback: ['The garden is full and thriving at the end.', 'She remembers exactly why each one worked.', null, 'He asked how she fixed it, not for a shopping list.'],
          why: 'This last lesson ties the whole module together — dry soil, a flopping plant, and hungry rabbits each needed a different fix, and Mira naming all three shows she understood why, not just what.'
        },
        {
          id: 'rd-m5-06-q4',
          kind: 'word',
          prompt: '"Then I suppose I need to start a compost pile of my own." What does this line suggest Mr. Diallo will do next?',
          choices: ['Try the same solution Mira used, for his own yard’s problem', 'Give up on his yard', 'Buy new soil instead', 'Ask Mira to fix his yard for him'],
          answer: 0,
          feedback: [null, 'He is planning to act, not give up.', 'He names compost specifically, not new soil.', 'He plans to start it himself.'],
          why: 'He compares his yard’s "grey, tired dirt" to Mira’s dry patch at the start of the module, and decides to use the same first step she used.'
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m5-t1',
      module: 5,
      week: 9,
      kind: 'weekly',
      readAloud: false,
      title: 'The Fence That Blocked the Sun',
      text: `Jorge wanted to grow sunflowers for his little sister, who loved yellow. He planted the seeds along the fence in May.

By July, the sunflower stalks had grown tall, but not one had bloomed. Jorge worried something was wrong.

He asked Mrs. Okafor next door, who had grown sunflowers for years. She looked at the stalks and then up at the fence. "Your flowers are not getting enough sun," she said. "That tall fence is blocking the morning light."

Jorge moved three of the stalks to the open side of the yard, where the sun hit all day. Within two weeks, the moved stalks had their first yellow petals. The ones still by the fence stayed green and closed.

Jorge learned that a plant can look healthy and still be missing the one thing it needs most.`,
      questions: [
        {
          id: 'rd-m5-t1-q1',
          kind: 'main',
          prompt: 'What problem does Jorge have?',
          choices: ['His sister does not like flowers', 'He has no seeds', 'His sunflowers will not bloom', 'The fence fell down'],
          answer: 2,
          feedback: ['She loves yellow, which is why he chose sunflowers.', 'He planted seeds in May.', null, 'The fence is standing, just blocking light.'],
          why: 'The passage says the stalks grew tall "but not one had bloomed."'
        },
        {
          id: 'rd-m5-t1-q2',
          kind: 'detail',
          prompt: 'What did Mrs. Okafor say was the cause of the problem?',
          choices: ['The soil was too wet', 'There were too many weeds', 'The seeds were planted too late', 'The fence was blocking the morning light'],
          answer: 3,
          feedback: ['Soil is not mentioned.', 'Weeds are not mentioned.', 'Timing is not blamed.', null],
          why: 'She says, "Your flowers are not getting enough sun. That tall fence is blocking the morning light."'
        },
        {
          id: 'rd-m5-t1-q3',
          kind: 'detail',
          prompt: 'What solution did Jorge try?',
          choices: ['He cut down the fence', 'He moved three stalks to the open, sunnier side of the yard', 'He gave up on the sunflowers', 'He bought new seeds'],
          answer: 1,
          feedback: ['He did not cut the fence.', null, 'He kept trying.', 'No new seeds are bought.'],
          why: 'The passage states he "moved three of the stalks to the open side of the yard."'
        },
        {
          id: 'rd-m5-t1-q4',
          kind: 'detail',
          prompt: 'What happened to the stalks that were NOT moved?',
          choices: ['They bloomed first', 'They stayed green and closed', 'They died completely', 'They grew taller than the moved ones'],
          answer: 1,
          feedback: ['The moved ones bloomed first.', null, 'They did not die, just stayed closed.', 'Height is not compared.'],
          why: 'The passage says "the ones still by the fence stayed green and closed."'
        },
        {
          id: 'rd-m5-t1-q5',
          kind: 'inference',
          prompt: 'Why did moving the stalks fix the problem?',
          choices: ['It protected them from rabbits', 'It gave them more water', 'It gave them the sunlight the fence had been blocking', 'It made them grow in a new color'],
          answer: 2,
          feedback: ['Rabbits are not mentioned here.', 'Water is not part of this problem.', null, 'Color is not changed by moving a plant.'],
          why: 'The problem was named as not enough sun; moving the stalks to where "the sun hit all day" removes that exact cause.'
        },
        {
          id: 'rd-m5-t1-q6',
          kind: 'word',
          prompt: '"Not one had bloomed." What does bloomed mean?',
          choices: ['Grew tall', 'Opened into flower', 'Turned brown', 'Fell over'],
          answer: 1,
          feedback: ['Height is described separately.', null, 'Nothing turns brown in this passage.', 'Nothing falls over.'],
          why: 'The stalks "had their first yellow petals" once they bloomed — bloomed means the flower opened.'
        }
      ]
    },
    {
      id: 'rd-m5-t2',
      module: 5,
      week: 10,
      kind: 'weekly',
      readAloud: false,
      title: 'The Cloudy Fish Bowl',
      text: `Deshawn kept a goldfish bowl on a sunny windowsill. By July, the water had turned a cloudy green. His fish, Captain, stopped swimming near the top.

Deshawn’s uncle looked at the bowl. "Too much sun feeds the algae — that’s the green. And a bowl this small needs water changes more often."

Deshawn moved the bowl away from the window. He began changing a third of the water every few days. Before that, he had only changed it once a month.

Within a week, the water cleared. Captain was swimming near the top again. He looked for food the moment Deshawn walked by.

Deshawn learned something important. A small change can matter more than one big change. That is true if the small change is kept up often.`,
      questions: [
        {
          id: 'rd-m5-t2-q1',
          kind: 'main',
          prompt: 'What problem does Deshawn notice?',
          choices: ['The bowl cracked', 'His fish died', 'His fish bowl water turned cloudy green and his fish stopped swimming near the top', 'He ran out of fish food'],
          answer: 2,
          feedback: ['The bowl is not described as cracked.', 'Captain is alive and swimming again by the end.', null, 'Food is not described as missing.'],
          why: 'The passage says the water "had turned a cloudy green" and Captain "stopped swimming near the top."'
        },
        {
          id: 'rd-m5-t2-q2',
          kind: 'detail',
          prompt: 'What did the uncle say caused the green water?',
          choices: ['Too much sun feeding the algae, and water not changed often enough', 'The fish being sick', 'Too much fish food', 'The bowl being too big'],
          answer: 0,
          feedback: [null, 'The fish’s health is the result, not the cause.', 'Food amount is not mentioned.', 'The bowl is described as small, not big.'],
          why: 'The uncle says plainly: "Too much sun feeds the algae... and a bowl this small needs water changes more often."'
        },
        {
          id: 'rd-m5-t2-q3',
          kind: 'detail',
          prompt: 'What two things did Deshawn change?',
          choices: ['He moved the bowl from the sun and changed the water more often', 'He bought a bigger bowl and a new fish', 'He fed Captain less and cleaned the windowsill', 'He moved to a new house'],
          answer: 0,
          feedback: [null, 'No new bowl or fish is bought.', 'Feeding less is not mentioned.', 'Nothing about moving house is said.'],
          why: 'The passage says he "moved the bowl away from the window and began changing a third of the water every few days."'
        },
        {
          id: 'rd-m5-t2-q4',
          kind: 'detail',
          prompt: 'How long did it take for the water to clear?',
          choices: ['One day', 'Within a week', 'A whole month', 'It never cleared'],
          answer: 1,
          feedback: ['The passage says longer than that.', null, 'A month is how often he used to change water, not how long the fix took.', 'The passage says it cleared.'],
          why: 'The passage says, "Within a week, the water cleared."'
        },
        {
          id: 'rd-m5-t2-q5',
          kind: 'inference',
          prompt: 'What does the last line suggest about fixing problems?',
          choices: ['Fish problems cannot really be fixed', 'Big changes always work better', 'A small change done regularly can matter more than one big change done once', 'Sunlight is never a problem'],
          answer: 2,
          feedback: ['Captain gets better by the end.', 'The passage says the opposite.', null, 'Sunlight is named as the cause here.'],
          why: 'Deshawn learns that "a small change can matter more than one big change," as long as "the small change is kept up often."'
        },
        {
          id: 'rd-m5-t2-q6',
          kind: 'word',
          prompt: 'The water had "algae" in it. Based on the passage, what is algae?',
          choices: ['A kind of fish food', 'A green growth that too much sun helps feed', 'A cleaning tool', 'A type of glass'],
          answer: 1,
          feedback: ['Food is a separate idea.', null, 'It is not a tool.', 'Glass is not discussed.'],
          why: 'The uncle explains, "Too much sun feeds the algae — that’s the green," tying algae directly to the green color in the water.'
        }
      ]
    }
  ]
};
