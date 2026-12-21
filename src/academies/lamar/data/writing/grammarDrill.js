// ---------------------------------------------------------------------------
// DAILY GRAMMAR DRILL — ten minutes, at the level he actually tests at.
//
// ---- WHY THIS EXISTS (Dec 21, 2026) ----
//
// A placement check found grammar was the area most below grade level, even
// though online grammar units in the same months had been passed. Those
// units let a learner retry until right; the placement does not, so the
// skill was not carrying over. Levels here start at 4th-5th grade, and the
// list includes the two skills an earlier report recommended (prefix
// spelling, perfect verb tenses).
//
// The parent chose "Build both" (this drill and the twice-a-week map/money
// question) on Dec 21, 2026.
//
// ---- THE DESIGN ----
//
// Every item is ONE sentence with ONE kind of mistake. He retypes the whole
// sentence, fixed. Typing it (not tapping a choice) is the point: the
// placement asked him to produce correct sentences, and so does this.
// Pasting is turned off.
//
// Six sentences a day, all from the current skill. Anything he missed comes
// back first the next day. A skill is passed after TWO days at 5 of 6 or
// better, which is the same "twice at 80%+" rule the lessons use. When every
// skill is passed, the drill mixes all of them, so it keeps running to June.
//
// `answers` lists every version that is fully correct. Capitals and
// punctuation count, because capitals and punctuation are what is being
// taught. Spaces and curly vs straight quotes do not.
// ---------------------------------------------------------------------------

export const GRAMMAR_DRILL = {
  title: 'Grammar drill',
  minutes: 10,
  perDay: 6,
  passScore: 5,
  passDays: 2,
  // The first day the drill appears on Today.
  startDate: '2026-12-28',
  skills: [
    {
      id: 'g-capitals',
      title: 'Capital letters',
      level: '4th grade',
      rule: 'Capitalize the first word of a sentence, the word I, and the names of specific people, places, days, months and organizations.',
      example: { wrong: 'on monday, i visited the kennedy space center.', right: 'On Monday, I visited the Kennedy Space Center.' },
      items: [
        { id: 'cap-1', w: 'my cousin lives in atlanta.', a: ['My cousin lives in Atlanta.'] },
        { id: 'cap-2', w: 'We launched the model rocket on saturday.', a: ['We launched the model rocket on Saturday.'] },
        { id: 'cap-3', w: 'Mom and i watched the launch together.', a: ['Mom and I watched the launch together.'] },
        { id: 'cap-4', w: 'Neil armstrong walked on the moon in 1969.', a: ['Neil Armstrong walked on the moon in 1969.', 'Neil Armstrong walked on the Moon in 1969.'] },
        { id: 'cap-5', w: 'The mississippi river is very long.', a: ['The Mississippi River is very long.'] },
        { id: 'cap-6', w: 'Our trip to florida is in july.', a: ['Our trip to Florida is in July.'] },
        { id: 'cap-7', w: 'Katherine Johnson worked for nasa.', a: ['Katherine Johnson worked for NASA.'] },
        { id: 'cap-8', w: 'the library opens at nine.', a: ['The library opens at nine.'] },
        { id: 'cap-9', w: 'We read a book about harriet tubman.', a: ['We read a book about Harriet Tubman.'] },
        { id: 'cap-10', w: 'The pilots trained at tuskegee institute in alabama.', a: ['The pilots trained at Tuskegee Institute in Alabama.'] },
        { id: 'cap-11', w: 'My birthday is on a friday this year.', a: ['My birthday is on a Friday this year.'] },
        { id: 'cap-12', w: 'Mars is farther from the sun than earth.', a: ['Mars is farther from the sun than Earth.', 'Mars is farther from the Sun than Earth.'] }
      ]
    },
    {
      id: 'g-agreement',
      title: 'Subject-verb agreement',
      level: '4th grade',
      rule: 'A singular subject takes a singular verb (he runs, the team is). A plural subject takes a plural verb (they run, the teams are). Find the subject first, then match the verb to it.',
      example: { wrong: 'The engines on the rocket is loud.', right: 'The engines on the rocket are loud.' },
      items: [
        { id: 'sva-1', w: 'She go to the library every Tuesday.', a: ['She goes to the library every Tuesday.'] },
        { id: 'sva-2', w: 'The astronauts was ready for launch.', a: ['The astronauts were ready for launch.'] },
        { id: 'sva-3', w: 'My brother and I is building a robot.', a: ['My brother and I are building a robot.'] },
        { id: 'sva-4', w: 'Each of the students have a notebook.', a: ['Each of the students has a notebook.'] },
        { id: 'sva-5', w: 'The box of tools are in the garage.', a: ['The box of tools is in the garage.'] },
        { id: 'sva-6', w: 'He don\'t like cold weather.', a: ['He doesn\'t like cold weather.', 'He does not like cold weather.'] },
        { id: 'sva-7', w: 'The dogs runs across the yard.', a: ['The dogs run across the yard.'] },
        { id: 'sva-8', w: 'There is three planes on the runway.', a: ['There are three planes on the runway.'] },
        { id: 'sva-9', w: 'Everybody want a turn on the simulator.', a: ['Everybody wants a turn on the simulator.'] },
        { id: 'sva-10', w: 'The team practice every afternoon.', a: ['The team practices every afternoon.'] },
        { id: 'sva-11', w: 'Neither of the answers are correct.', a: ['Neither of the answers is correct.'] },
        { id: 'sva-12', w: 'The wings of the glider was made of balsa wood.', a: ['The wings of the glider were made of balsa wood.'] }
      ]
    },
    {
      id: 'g-irregular',
      title: 'Irregular past tense',
      level: '4th grade',
      rule: 'Most verbs add -ed for the past (walk, walked). Irregular verbs change instead: bring, brought; catch, caught; think, thought; teach, taught; run, ran; see, saw; go, went.',
      example: { wrong: 'Yesterday I brang my notes to class.', right: 'Yesterday I brought my notes to class.' },
      items: [
        { id: 'irr-1', w: 'He catched the ball with one hand.', a: ['He caught the ball with one hand.'] },
        { id: 'irr-2', w: 'I thinked the test was on Friday.', a: ['I thought the test was on Friday.'] },
        { id: 'irr-3', w: 'She teached me how to tune a guitar.', a: ['She taught me how to tune a guitar.'] },
        { id: 'irr-4', w: 'We seen the rocket from the parking lot.', a: ['We saw the rocket from the parking lot.'] },
        { id: 'irr-5', w: 'The plane flied over the city.', a: ['The plane flew over the city.'] },
        { id: 'irr-6', w: 'He runned three laps before lunch.', a: ['He ran three laps before lunch.'] },
        { id: 'irr-7', w: 'I buyed a new battery for the drone.', a: ['I bought a new battery for the drone.'] },
        { id: 'irr-8', w: 'The glass breaked when it fell.', a: ['The glass broke when it fell.'] },
        { id: 'irr-9', w: 'She writed a letter to her grandmother.', a: ['She wrote a letter to her grandmother.'] },
        { id: 'irr-10', w: 'They goed to the museum last week.', a: ['They went to the museum last week.'] },
        { id: 'irr-11', w: 'The sun rised at 7:30 this morning.', a: ['The sun rose at 7:30 this morning.'] },
        { id: 'irr-12', w: 'I knowed the answer right away.', a: ['I knew the answer right away.'] }
      ]
    },
    {
      id: 'g-perfect',
      title: 'Perfect verb tenses',
      level: '5th grade',
      rule: 'Perfect tenses use has, have, had or will have plus the past participle: has eaten, have gone, had seen, will have finished. Never "has went" or "had saw".',
      example: { wrong: 'She has went to the store already.', right: 'She has gone to the store already.' },
      items: [
        { id: 'per-1', w: 'I have saw that movie twice.', a: ['I have seen that movie twice.'] },
        { id: 'per-2', w: 'They had ate dinner before we arrived.', a: ['They had eaten dinner before we arrived.'] },
        { id: 'per-3', w: 'He has wrote three chapters so far.', a: ['He has written three chapters so far.'] },
        { id: 'per-4', w: 'By June, I will have finish the course.', a: ['By June, I will have finished the course.'] },
        { id: 'per-5', w: 'We have flew on a plane only once.', a: ['We have flown on a plane only once.'] },
        { id: 'per-6', w: 'The bell had rang before I got there.', a: ['The bell had rung before I got there.'] },
        { id: 'per-7', w: 'She has took the test already.', a: ['She has taken the test already.'] },
        { id: 'per-8', w: 'The river has rose two feet since Monday.', a: ['The river has risen two feet since Monday.'] },
        { id: 'per-9', w: 'I had forgot my password, so I reset it.', a: ['I had forgotten my password, so I reset it.'] },
        { id: 'per-10', w: 'He has drove that truck for ten years.', a: ['He has driven that truck for ten years.'] },
        { id: 'per-11', w: 'They have began the second unit.', a: ['They have begun the second unit.'] },
        { id: 'per-12', w: 'By noon, the crew will have load the cargo.', a: ['By noon, the crew will have loaded the cargo.'] }
      ]
    },
    {
      id: 'g-pronouns',
      title: 'Subject and object pronouns',
      level: '4th grade',
      rule: 'Use I, he, she, we, they as the subject (who does the action). Use me, him, her, us, them after a verb or a word like to, for, with, between. Test it: take out the other person and see if it still sounds right.',
      example: { wrong: 'Me and him built the launch pad.', right: 'He and I built the launch pad.' },
      items: [
        { id: 'pro-1', w: 'Her and I went to the game.', a: ['She and I went to the game.'] },
        { id: 'pro-2', w: 'The coach gave the ball to Marcus and I.', a: ['The coach gave the ball to Marcus and me.'] },
        { id: 'pro-3', w: 'Him and his sister ride the bus.', a: ['He and his sister ride the bus.'] },
        { id: 'pro-4', w: 'This secret is between you and I.', a: ['This secret is between you and me.'] },
        { id: 'pro-5', w: 'Us students need more time.', a: ['We students need more time.'] },
        { id: 'pro-6', w: 'Mom made lunch for my brother and I.', a: ['Mom made lunch for my brother and me.'] },
        { id: 'pro-7', w: 'Them are the best seats in the room.', a: ['Those are the best seats in the room.', 'They are the best seats in the room.'] },
        { id: 'pro-8', w: 'Jada and me finished the model first.', a: ['Jada and I finished the model first.'] },
        { id: 'pro-9', w: 'The teacher asked Ray and she to help.', a: ['The teacher asked Ray and her to help.'] },
        { id: 'pro-10', w: 'Can you come with Dad and I?', a: ['Can you come with Dad and me?'] },
        { id: 'pro-11', w: 'Me and my friends play chess on Fridays.', a: ['My friends and I play chess on Fridays.'] },
        { id: 'pro-12', w: 'The prize went to they.', a: ['The prize went to them.'] }
      ]
    },
    {
      id: 'g-homophones',
      title: 'Words that sound alike',
      level: '4th grade',
      rule: 'their = belongs to them; there = a place; they\'re = they are. your = belongs to you; you\'re = you are. its = belongs to it; it\'s = it is. to = toward; too = also or very; two = 2.',
      example: { wrong: 'Their going to the park after school.', right: 'They\'re going to the park after school.' },
      items: [
        { id: 'hom-1', w: 'Put the books over their.', a: ['Put the books over there.'] },
        { id: 'hom-2', w: 'Your going to love this song.', a: ['You\'re going to love this song.', 'You are going to love this song.'] },
        { id: 'hom-3', w: 'The rocket lost one of it\'s fins.', a: ['The rocket lost one of its fins.'] },
        { id: 'hom-4', w: 'I want to come to.', a: ['I want to come too.'] },
        { id: 'hom-5', w: 'There car is parked outside.', a: ['Their car is parked outside.'] },
        { id: 'hom-6', w: 'Its going to rain tomorrow.', a: ['It\'s going to rain tomorrow.', 'It is going to rain tomorrow.'] },
        { id: 'hom-7', w: 'Is this you\'re backpack?', a: ['Is this your backpack?'] },
        { id: 'hom-8', w: 'We bought too tickets for the show.', a: ['We bought two tickets for the show.'] },
        { id: 'hom-9', w: 'The soup is to hot to eat.', a: ['The soup is too hot to eat.'] },
        { id: 'hom-10', w: 'Their the fastest runners on the team.', a: ['They\'re the fastest runners on the team.', 'They are the fastest runners on the team.'] },
        { id: 'hom-11', w: 'The dog wagged it\'s tail.', a: ['The dog wagged its tail.'] },
        { id: 'hom-12', w: 'I left my jacket over they\'re.', a: ['I left my jacket over there.'] }
      ]
    },
    {
      id: 'g-possessive',
      title: 'Apostrophes for ownership',
      level: '4th grade',
      rule: 'One owner: add \'s (the pilot\'s helmet). More than one owner ending in s: add only \' (the pilots\' helmets). Plural not ending in s: add \'s (the children\'s books). A plain plural with no owner gets NO apostrophe.',
      example: { wrong: 'The girls coat is on the chair.', right: 'The girl\'s coat is on the chair.' },
      items: [
        { id: 'pos-1', w: 'My brothers bike has a flat tire.', a: ['My brother\'s bike has a flat tire.', 'My brothers\' bike has a flat tire.'] },
        { id: 'pos-2', w: 'The teachers desk is by the window.', a: ['The teacher\'s desk is by the window.', 'The teachers\' desk is by the window.'] },
        { id: 'pos-3', w: 'I bought three apple\'s at the store.', a: ['I bought three apples at the store.'] },
        { id: 'pos-4', w: 'The childrens toys were everywhere.', a: ['The children\'s toys were everywhere.'] },
        { id: 'pos-5', w: 'All the players\'s uniforms were washed.', a: ['All the players\' uniforms were washed.'] },
        { id: 'pos-6', w: 'The rockets nose cone came off.', a: ['The rocket\'s nose cone came off.'] },
        { id: 'pos-7', w: 'We visited my grandparents\' house and saw their dog\'s.', a: ['We visited my grandparents\' house and saw their dogs.'] },
        { id: 'pos-8', w: 'Jamals idea won the contest.', a: ['Jamal\'s idea won the contest.'] },
        { id: 'pos-9', w: 'The mens room is down the hall.', a: ['The men\'s room is down the hall.'] },
        { id: 'pos-10', w: 'The car\'s were lined up at the light.', a: ['The cars were lined up at the light.'] },
        { id: 'pos-11', w: 'Both pilots radios stopped working.', a: ['Both pilots\' radios stopped working.'] },
        { id: 'pos-12', w: 'My moms phone is charging.', a: ['My mom\'s phone is charging.'] }
      ]
    },
    {
      id: 'g-commas',
      title: 'Commas in lists and after openers',
      level: '4th grade',
      rule: 'Put commas between three or more items in a list (red, white, and blue). Put a comma after an opening word or phrase (Yes, ... / After lunch, ... / However, ...).',
      example: { wrong: 'We packed water snacks and a map.', right: 'We packed water, snacks, and a map.' },
      items: [
        { id: 'com-1', w: 'I need a pencil paper and a ruler.', a: ['I need a pencil, paper, and a ruler.', 'I need a pencil, paper and a ruler.'] },
        { id: 'com-2', w: 'After dinner we watched the launch.', a: ['After dinner, we watched the launch.'] },
        { id: 'com-3', w: 'Yes I finished my homework.', a: ['Yes, I finished my homework.'] },
        { id: 'com-4', w: 'The flag is red white and blue.', a: ['The flag is red, white, and blue.', 'The flag is red, white and blue.'] },
        { id: 'com-5', w: 'However the test was moved to Monday.', a: ['However, the test was moved to Monday.'] },
        { id: 'com-6', w: 'We saw Mercury Venus and Mars through the telescope.', a: ['We saw Mercury, Venus, and Mars through the telescope.', 'We saw Mercury, Venus and Mars through the telescope.'] },
        { id: 'com-7', w: 'When the timer rang we stopped writing.', a: ['When the timer rang, we stopped writing.'] },
        { id: 'com-8', w: 'No thank you.', a: ['No, thank you.'] },
        { id: 'com-9', w: 'He likes math science and guitar.', a: ['He likes math, science, and guitar.', 'He likes math, science and guitar.'] },
        { id: 'com-10', w: 'First preheat the oven.', a: ['First, preheat the oven.'] },
        { id: 'com-11', w: 'Before the storm hit we brought the plants inside.', a: ['Before the storm hit, we brought the plants inside.'] },
        { id: 'com-12', w: 'Well I think we should try again.', a: ['Well, I think we should try again.'] }
      ]
    },
    {
      id: 'g-quotes',
      title: 'Quotation marks in dialogue',
      level: '5th grade',
      rule: 'Put quotation marks around the exact words someone says. The comma or end mark goes INSIDE the closing quotation mark. Use a comma between the words and the speaker: "We are ready," she said. / He asked, "Are we ready?"',
      example: { wrong: 'Mom said, it is time to go.', right: 'Mom said, "It is time to go."' },
      items: [
        { id: 'quo-1', w: 'He said, "I am hungry".', a: ['He said, "I am hungry."'] },
        { id: 'quo-2', w: '"Look at the stars" she whispered.', a: ['"Look at the stars," she whispered.'] },
        { id: 'quo-3', w: 'The pilot said "We are cleared for takeoff."', a: ['The pilot said, "We are cleared for takeoff."'] },
        { id: 'quo-4', w: 'Dad asked, "did you feed the dog?"', a: ['Dad asked, "Did you feed the dog?"'] },
        { id: 'quo-5', w: '"Where are my keys"? asked Grandma.', a: ['"Where are my keys?" asked Grandma.'] },
        { id: 'quo-6', w: 'Coach yelled, Run faster!', a: ['Coach yelled, "Run faster!"'] },
        { id: 'quo-7', w: '"I finished the model", said Malik.', a: ['"I finished the model," said Malik.'] },
        { id: 'quo-8', w: 'She asked "What time is it?"', a: ['She asked, "What time is it?"'] },
        { id: 'quo-9', w: '"We land in ten minutes" the captain announced.', a: ['"We land in ten minutes," the captain announced.'] },
        { id: 'quo-10', w: 'My sister asked, "Can I come too"?', a: ['My sister asked, "Can I come too?"'] },
        { id: 'quo-11', w: '"Great job!," the teacher said.', a: ['"Great job!" the teacher said.'] },
        { id: 'quo-12', w: 'He said, "the bus is late."', a: ['He said, "The bus is late."'] }
      ]
    },
    {
      id: 'g-comparing',
      title: 'Comparing: -er, -est, more, most',
      level: '4th grade',
      rule: 'Compare two things with -er or more (faster, more careful). Compare three or more with -est or most (fastest, most careful). Never use both (more faster). Good, better, best and bad, worse, worst are irregular.',
      example: { wrong: 'This rocket is more faster than that one.', right: 'This rocket is faster than that one.' },
      items: [
        { id: 'cmp-1', w: 'She is the most smartest kid in class.', a: ['She is the smartest kid in class.'] },
        { id: 'cmp-2', w: 'My test score was gooder than last time.', a: ['My test score was better than last time.'] },
        { id: 'cmp-3', w: 'That was the baddest storm of the year.', a: ['That was the worst storm of the year.'] },
        { id: 'cmp-4', w: 'Jupiter is the bigger planet in our solar system.', a: ['Jupiter is the biggest planet in our solar system.', 'Jupiter is the largest planet in our solar system.'] },
        { id: 'cmp-5', w: 'This puzzle is more easier than the last one.', a: ['This puzzle is easier than the last one.'] },
        { id: 'cmp-6', w: 'Of the two bikes, the red one is fastest.', a: ['Of the two bikes, the red one is faster.'] },
        { id: 'cmp-7', w: 'He is the beautifulest singer I know.', a: ['He is the most beautiful singer I know.'] },
        { id: 'cmp-8', w: 'Today is more colder than yesterday.', a: ['Today is colder than yesterday.'] },
        { id: 'cmp-9', w: 'My cold is worser today.', a: ['My cold is worse today.'] },
        { id: 'cmp-10', w: 'That was the most funniest movie ever.', a: ['That was the funniest movie ever.'] },
        { id: 'cmp-11', w: 'Of all the snacks, this one has the less sugar.', a: ['Of all the snacks, this one has the least sugar.'] },
        { id: 'cmp-12', w: 'This chapter is more long than the first.', a: ['This chapter is longer than the first.'] }
      ]
    },
    {
      id: 'g-negatives',
      title: 'No double negatives',
      level: '4th grade',
      rule: 'Use only ONE negative word (no, not, never, nothing, nobody, none, n\'t) to say no. "I don\'t have any" or "I have none", never "I don\'t have none".',
      example: { wrong: 'I don\'t have no homework.', right: 'I don\'t have any homework.' },
      items: [
        { id: 'neg-1', w: 'We didn\'t see nothing.', a: ['We didn\'t see anything.', 'We saw nothing.', 'We did not see anything.'] },
        { id: 'neg-2', w: 'She never goes nowhere on Sundays.', a: ['She never goes anywhere on Sundays.'] },
        { id: 'neg-3', w: 'There isn\'t no milk left.', a: ['There isn\'t any milk left.', 'There is no milk left.'] },
        { id: 'neg-4', w: 'I can\'t find my shoes nowhere.', a: ['I can\'t find my shoes anywhere.'] },
        { id: 'neg-5', w: 'Nobody didn\'t call.', a: ['Nobody called.'] },
        { id: 'neg-6', w: 'He doesn\'t know nobody here.', a: ['He doesn\'t know anybody here.', 'He doesn\'t know anyone here.', 'He knows nobody here.'] },
        { id: 'neg-7', w: 'I won\'t never quit.', a: ['I won\'t ever quit.', 'I will never quit.'] },
        { id: 'neg-8', w: 'They don\'t have none.', a: ['They don\'t have any.', 'They have none.'] },
        { id: 'neg-9', w: 'The engine didn\'t make no sound.', a: ['The engine didn\'t make any sound.', 'The engine made no sound.'] },
        { id: 'neg-10', w: 'We haven\'t got no time.', a: ['We haven\'t got any time.', 'We have no time.'] },
        { id: 'neg-11', w: 'She couldn\'t hardly see the screen.', a: ['She could hardly see the screen.'] },
        { id: 'neg-12', w: 'Don\'t tell nobody.', a: ['Don\'t tell anybody.', 'Don\'t tell anyone.'] }
      ]
    },
    {
      id: 'g-prefixes',
      title: 'Spelling words with prefixes',
      level: '4th–5th grade',
      rule: 'A prefix does not change the spelling of the base word. Just join them: dis + appear = disappear, mis + spell = misspell, un + necessary = unnecessary, re + build = rebuild, il + legal = illegal.',
      example: { wrong: 'The magician made the coin disapear.', right: 'The magician made the coin disappear.' },
      items: [
        { id: 'pre-1', w: 'Did you mispell your name?', a: ['Did you misspell your name?'] },
        { id: 'pre-2', w: 'Bringing a coat was unecessary.', a: ['Bringing a coat was unnecessary.'] },
        { id: 'pre-3', w: 'I was disapointed by the ending.', a: ['I was disappointed by the ending.'] },
        { id: 'pre-4', w: 'Parking here is ilegal.', a: ['Parking here is illegal.'] },
        { id: 'pre-5', w: 'His handwriting is ilegible.', a: ['His handwriting is illegible.'] },
        { id: 'pre-6', w: 'The answer seemed unatural.', a: ['The answer seemed unnatural.'] },
        { id: 'pre-7', w: 'She was disatisfied with her grade.', a: ['She was dissatisfied with her grade.'] },
        { id: 'pre-8', w: 'That was an iresponsible choice.', a: ['That was an irresponsible choice.'] },
        { id: 'pre-9', w: 'I misread the directions and had to reddo the page.', a: ['I misread the directions and had to redo the page.'] },
        { id: 'pre-10', w: 'The tiny gear was almost imovable.', a: ['The tiny gear was almost immovable.'] },
        { id: 'pre-11', w: 'We need to prehat the oven.', a: ['We need to preheat the oven.'] },
        { id: 'pre-12', w: 'Please don\'t misunderstand me; I\'m not dissagreeing.', a: ['Please don\'t misunderstand me; I\'m not disagreeing.'] }
      ]
    }
  ]
};
