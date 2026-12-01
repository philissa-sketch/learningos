// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 11 · INSIDE THE BODY · Quarter 3, weeks 21-22.
//
// New skill: FACT AND OPINION. Six body systems, one per lesson, each ending
// with a clear fact-vs-opinion pair so the skill has something concrete to
// test against.
//
// Quarter 3 cap: 14 words a sentence, FLOOR 6.5, long-word cap 10%
// (lib/readingCaps.js, READING_CAPS[3]). Sentences kept short on purpose —
// Module 10 ran over cap twice on long run-on sentences, so this module
// favors short, separate sentences throughout.
//
// DRAFTING NOTE: every question is drafted with its correct answer at index 0
// and feedback[0] = null, then rebalanced by a separate script pass. Kind
// order is fixed per lesson/test (main, detail, word, inference) so no kind
// goes missing.
// ---------------------------------------------------------------------------

export const READING_M11 = {
  id: 'rd-m11',
  module: 11,
  quarter: 3,
  title: 'Inside the Body',
  genre: 'nonfiction',
  skill: 'fact and opinion',
  khanWatch: null,
  book: {
    title: 'A Tour of the Human Body',
    author: 'Jennifer Berne',
    illustrator: 'Dawn deVries Sokol',
    publisher: 'Astra Young Readers',
    ages: 'Ages 5-9 (publisher)',
    verifiedOn: '2026-11-30',
    source: 'https://www.penguinrandomhouse.com/books/735144/a-tour-of-the-human-body-by-jennifer-berne-illustrated-by-dawn-devries-sokol'
  },
  lessons: [
    {
      id: 'rd-m11-01',
      module: 11,
      week: 21,
      day: 1,
      title: 'The Heart',
      skill: 'fact and opinion',
      text: `Your heart is a muscle in your chest. It pumps blood all through your body.

Your heart beats about one hundred thousand times a day. It never stops, even while you sleep.

Blood carries food and oxygen to every part of you. Some people say the heart is the most amazing part of the body. That is their opinion, not a fact.`,
      questions: [
        {
          id: 'rd-m11-01-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['How the heart works to move blood through the body', 'How to take your own pulse', 'A disease that affects the heart', 'The history of heart surgery'],
          answer: 0,
          feedback: [null, 'No pulse-taking instructions are given.', 'No disease is mentioned.', 'No surgery history is mentioned.'],
          why: 'The passage explains what the heart is, what it does, and how often it beats.'
        },
        {
          id: 'rd-m11-01-q2',
          kind: 'detail',
          prompt: 'About how many times does your heart beat in a day?',
          choices: ["About ten times","About one hundred thousand times","About one hundred times","About one million times"],
          answer: 1,
          feedback: ["The passage gives a much larger number.",null,"The passage gives a much larger number.","The passage gives a smaller number."],
          why: 'The passage says, "Your heart beats about one hundred thousand times a day."'
        },
        {
          id: 'rd-m11-01-q3',
          kind: 'word',
          prompt: "The passage calls the heart 'a muscle in your chest.' What does this tell you?",
          choices: ["The heart is located in your foot","The heart is a kind of bone","The heart is made of the same kind of tissue that helps you move","The heart is not a real body part"],
          answer: 2,
          feedback: ["The passage places the heart in the chest.","Bones are a different kind of body part.",null,"The heart is treated as a real body part throughout."],
          why: "Calling the heart a 'muscle' tells you it is made of the same type of tissue used for movement, even though its main job is pumping blood."
        },
        {
          id: 'rd-m11-01-q4',
          kind: 'inference',
          prompt: "Which sentence in the passage is an OPINION, not a fact?",
          choices: ["'Blood carries food and oxygen' is a fact","'Your heart is a muscle in your chest' is a fact","'It pumps blood all through your body' is a fact","'The heart is the most amazing part of the body' is someone's opinion"],
          answer: 3,
          feedback: ["This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.",null],
          why: 'The passage says directly, "Some people say the heart is the most amazing part of the body. That is their opinion, not a fact."'
        }
      ]
    },
    {
      id: 'rd-m11-02',
      module: 11,
      week: 21,
      day: 2,
      title: 'The Lungs',
      skill: 'fact and opinion',
      text: `Your lungs are two spongy bags inside your chest. They fill with air every time you breathe in.

Inside your lungs, oxygen moves into your blood. Your blood then carries that oxygen to the rest of your body.

Most people breathe about twenty times a minute while resting. Many people find breathing exercises calming, but that is a matter of personal opinion, not a fact.`,
      questions: [
        {
          id: 'rd-m11-02-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['How the lungs bring oxygen into the body', 'How to hold your breath longer', 'A disease that affects breathing', 'How birds breathe underwater'],
          answer: 0,
          feedback: [null, 'No breath-holding tips are given.', 'No disease is mentioned.', 'Birds are not mentioned.'],
          why: 'The passage explains what the lungs do and how oxygen reaches the blood.'
        },
        {
          id: 'rd-m11-02-q2',
          kind: 'detail',
          prompt: 'About how many times does a resting person breathe in a minute?',
          choices: ["About two times","About twenty times","About two hundred times","About one time"],
          answer: 1,
          feedback: ["The passage gives a larger number.",null,"The passage gives a much smaller number.","The passage gives a larger number."],
          why: 'The passage says, "Most people breathe about twenty times a minute while resting."'
        },
        {
          id: 'rd-m11-02-q3',
          kind: 'word',
          prompt: "The passage calls the lungs 'two spongy bags.' What does this comparison suggest about the lungs?",
          choices: ["The lungs are made of metal","The lungs are hard like rocks","The lungs are soft and can fill up with air, like a sponge soaking up water","The lungs never change shape"],
          answer: 2,
          feedback: ["Metal is not mentioned.","Rocks are hard, not soft and spongy.",null,"The passage says they fill with air, which means they expand."],
          why: "Comparing the lungs to 'spongy bags' shows they are soft and able to fill up with air, the way a sponge soaks up water."
        },
        {
          id: 'rd-m11-02-q4',
          kind: 'inference',
          prompt: "Which sentence in the passage is an OPINION, not a fact?",
          choices: ["'Your blood carries that oxygen' is a fact","'Your lungs are two spongy bags' is a fact","'Oxygen moves into your blood' is a fact","'Many people find breathing exercises calming' is a statement of opinion"],
          answer: 3,
          feedback: ["This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.",null],
          why: 'The passage says, "Many people find breathing exercises calming, but that is a matter of personal opinion, not a fact."'
        }
      ]
    },
    {
      id: 'rd-m11-03',
      module: 11,
      week: 21,
      day: 3,
      title: 'The Bones',
      skill: 'fact and opinion',
      text: `Your body has about two hundred and six bones. Together, they are called your skeleton.

Bones give your body its shape. They also protect soft parts inside you, like your heart and lungs.

Babies are actually born with more bones than adults. Some of these bones join together as a baby grows. Many people think bones look a little spooky, but that idea is just an opinion.`,
      questions: [
        {
          id: 'rd-m11-03-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['What bones do for the body and how many you have', 'How to treat a broken bone', 'A famous skeleton found by scientists', 'How animals grow new bones'],
          answer: 0,
          feedback: [null, 'No treatment steps are given.', 'No specific discovery is described.', 'Animals are not discussed here.'],
          why: 'The passage explains how many bones you have and what jobs your bones do.'
        },
        {
          id: 'rd-m11-03-q2',
          kind: 'detail',
          prompt: 'About how many bones does your body have?',
          choices: ["About twenty","About two hundred and six","About two thousand","About fifty"],
          answer: 1,
          feedback: ["The passage gives a much larger number.",null,"The passage gives a much smaller number.","The passage gives a larger number."],
          why: 'The passage says, "Your body has about two hundred and six bones."'
        },
        {
          id: 'rd-m11-03-q3',
          kind: 'word',
          prompt: "The passage says all your bones together are called your 'skeleton.' What does this word mean?",
          choices: ["A kind of muscle","A single bone in your arm","The complete set of bones that make up your body","A type of blood cell"],
          answer: 2,
          feedback: ["Muscles are a different body part.","This word refers to the whole set, not just one bone.",null,"Blood cells are not bones."],
          why: "'Skeleton' names the whole framework of bones working together, not any single bone."
        },
        {
          id: 'rd-m11-03-q4',
          kind: 'inference',
          prompt: "Which sentence in the passage is an OPINION, not a fact?",
          choices: ["'Babies are born with more bones than adults' is a fact","'Your body has about two hundred and six bones' is a fact","'Bones give your body its shape' is a fact","'Many people think bones look a little spooky' is a statement of opinion"],
          answer: 3,
          feedback: ["This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.",null],
          why: 'The passage says, "Many people think bones look a little spooky, but that idea is just an opinion."'
        }
      ]
    },
    {
      id: 'rd-m11-04',
      module: 11,
      week: 22,
      day: 1,
      title: 'The Muscles',
      skill: 'fact and opinion',
      text: `Your body has more than six hundred muscles. Muscles pull on your bones to make you move.

Some muscles you control on purpose, like the ones in your arms. Other muscles work without you thinking about them, like the ones in your heart.

Many people believe lifting weights is the most fun way to exercise. That belief is simply an opinion, not a fact.`,
      questions: [
        {
          id: 'rd-m11-04-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['How muscles help your body move', 'How to build the biggest muscles possible', 'A famous weightlifter', 'The history of exercise equipment'],
          answer: 0,
          feedback: [null, 'No muscle-building steps are given.', 'No specific person is named.', 'Equipment history is not discussed.'],
          why: 'The passage explains what muscles do and the two different kinds described here.'
        },
        {
          id: 'rd-m11-04-q2',
          kind: 'detail',
          prompt: 'About how many muscles does your body have?',
          choices: ["About sixty","More than six hundred","About six","About six thousand"],
          answer: 1,
          feedback: ["The passage gives a much larger number.",null,"The passage gives a much larger number.","The passage gives a smaller number."],
          why: 'The passage says, "Your body has more than six hundred muscles."'
        },
        {
          id: 'rd-m11-04-q3',
          kind: 'word',
          prompt: "The passage says some muscles work 'without you thinking about them.' What does this phrase describe?",
          choices: ["Muscles found only in animals","Muscles that never move at all","Muscles that act automatically, like the heart","Muscles that only work while you sleep"],
          answer: 2,
          feedback: ["The passage is about human muscles.","These muscles are described as working, not staying still.",null,"The heart keeps working whether you are awake or asleep."],
          why: "Muscles that work 'without you thinking about them' act automatically, the way the heart keeps beating without any effort from you."
        },
        {
          id: 'rd-m11-04-q4',
          kind: 'inference',
          prompt: "Which sentence in the passage is an OPINION, not a fact?",
          choices: ["'Some muscles you control on purpose' is a fact","'Your body has more than six hundred muscles' is a fact","'Muscles pull on your bones to make you move' is a fact","'Lifting weights is the most fun way to exercise' is a statement of opinion"],
          answer: 3,
          feedback: ["This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.",null],
          why: 'The passage says, "Many people believe lifting weights is the most fun way to exercise. That belief is simply an opinion, not a fact."'
        }
      ]
    },
    {
      id: 'rd-m11-05',
      module: 11,
      week: 22,
      day: 2,
      title: 'The Brain',
      skill: 'fact and opinion',
      text: `Your brain sits inside your skull. It controls almost everything your body does.

Nerves carry messages between your brain and the rest of your body. These messages travel incredibly fast.

Scientists still do not know everything about how the brain works. Many people say the brain is the most interesting body part of all. That is simply their opinion.`,
      questions: [
        {
          id: 'rd-m11-05-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['What the brain does and how it sends messages', 'How to improve your memory', 'A famous scientist who studied the brain', 'How to protect your skull during sports'],
          answer: 0,
          feedback: [null, 'No memory tips are given.', 'No specific scientist is named.', 'Sports safety is not discussed.'],
          why: 'The passage explains what the brain controls and how nerves carry its messages.'
        },
        {
          id: 'rd-m11-05-q2',
          kind: 'detail',
          prompt: 'What carries messages between your brain and the rest of your body?',
          choices: ["Bones","Nerves","Lungs","Skin"],
          answer: 1,
          feedback: ["Bones are not described as carrying messages.",null,"Lungs are not described as carrying messages.","Skin is not described as carrying messages."],
          why: 'The passage says, "Nerves carry messages between your brain and the rest of your body."'
        },
        {
          id: 'rd-m11-05-q3',
          kind: 'word',
          prompt: "The passage says brain messages travel 'incredibly fast.' What does this phrase suggest?",
          choices: ["The messages never actually arrive","The messages move very slowly","The messages move at a very high speed","The messages only happen once a day"],
          answer: 2,
          feedback: ["The messages are described as reaching the body.","The passage says the opposite — very fast, not slow.",null,"No limit on how often this happens is given."],
          why: "Saying something travels 'incredibly fast' means it moves at a very high speed, which is how nerve messages work."
        },
        {
          id: 'rd-m11-05-q4',
          kind: 'inference',
          prompt: "Which sentence in the passage is an OPINION, not a fact?",
          choices: ["'Nerves carry messages' is a fact","'Your brain sits inside your skull' is a fact","'It controls almost everything your body does' is a fact","'The brain is the most interesting body part of all' is a statement of opinion"],
          answer: 3,
          feedback: ["This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.",null],
          why: 'The passage says, "Many people say the brain is the most interesting body part of all. That is simply their opinion."'
        }
      ]
    },
    {
      id: 'rd-m11-06',
      module: 11,
      week: 22,
      day: 3,
      title: 'The Stomach and Gut',
      skill: 'fact and opinion',
      text: `After you eat, food travels down a long tube into your stomach. Your stomach mixes and breaks down the food.

The food then moves into a much longer tube called the small intestine. There, your body pulls out nutrients your cells need.

Digestion can take more than a full day from start to finish. Some people think vegetables are the tastiest foods to digest, but that is only their opinion.`,
      questions: [
        {
          id: 'rd-m11-06-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['How your body breaks down food and gets nutrients from it', 'How to cook a healthy meal', 'A list of foods to avoid', 'How farms grow vegetables'],
          answer: 0,
          feedback: [null, 'No cooking steps are given.', 'No list of foods to avoid is given.', 'Farming is not discussed here.'],
          why: 'The passage follows food from the stomach through digestion, showing how your body uses it.'
        },
        {
          id: 'rd-m11-06-q2',
          kind: 'detail',
          prompt: 'What does your stomach do to food?',
          choices: ["Freezes it solid","Mixes and breaks it down","Turns it into bone","Sends it straight to your brain"],
          answer: 1,
          feedback: ["Freezing is not described.",null,"Food does not turn into bone.","Food does not travel to the brain in this passage."],
          why: 'The passage says, "Your stomach mixes and breaks down the food."'
        },
        {
          id: 'rd-m11-06-q3',
          kind: 'word',
          prompt: "The passage calls the small intestine 'a much longer tube.' What does this comparison tell you?",
          choices: ["The small intestine is not shaped like a tube at all","The small intestine is shorter than the stomach","The small intestine is longer than the tube food travels down to reach the stomach","The small intestine is outside the body"],
          answer: 2,
          feedback: ["The passage describes it as a tube.","The passage says it is longer, not shorter.",null,"The passage describes it as part of digestion inside the body."],
          why: "Calling it 'a much longer tube' compares its length to the tube mentioned just before it, showing the small intestine is the longer of the two."
        },
        {
          id: 'rd-m11-06-q4',
          kind: 'inference',
          prompt: "Which sentence in the passage is an OPINION, not a fact?",
          choices: ["'Your body pulls out nutrients your cells need' is a fact","'Food travels down a long tube into your stomach' is a fact","'Digestion can take more than a full day' is a fact","'Vegetables are the tastiest foods to digest' is a statement of opinion"],
          answer: 3,
          feedback: ["This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.",null],
          why: 'The passage says, "Some people think vegetables are the tastiest foods to digest, but that is only their opinion."'
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m11-t1',
      module: 11,
      week: 21,
      kind: 'weekly',
      readAloud: false,
      title: 'Heart, Lungs, and Bones',
      text: `Your heart is a muscle that pumps blood all through your body. It beats about one hundred thousand times a day, without ever stopping.

Your lungs fill with air every time you breathe. Inside them, oxygen moves into your blood so it can travel everywhere you need it.

Your body also has about two hundred and six bones. They give your body its shape and protect soft parts inside, like your heart and lungs. Some people say bones are the coolest body part. That is only an opinion.`,
      questions: [
        {
          id: 'rd-m11-t1-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['How the heart, lungs, and bones each help the body', 'How to train for a marathon', 'A doctor who studies bones', 'How to build a model skeleton'],
          answer: 0,
          feedback: [null, 'No training plan is given.', 'No specific doctor is named.', 'No model-building steps are given.'],
          why: 'The passage explains the job of the heart, the lungs, and the bones, one after another.'
        },
        {
          id: 'rd-m11-t1-q2',
          kind: 'detail',
          prompt: 'About how many times does your heart beat in a day?',
          choices: ["About one hundred times","About one hundred thousand times","About ten times","About one million times"],
          answer: 1,
          feedback: ["The passage gives a much larger number.",null,"The passage gives a much larger number.","The passage gives a smaller number."],
          why: 'The passage says, "It beats about one hundred thousand times a day, without ever stopping."'
        },
        {
          id: 'rd-m11-t1-q3',
          kind: 'detail',
          prompt: 'What happens to oxygen inside your lungs?',
          choices: ["It disappears completely","It turns into bone","It moves into your blood","It stays in your lungs forever"],
          answer: 2,
          feedback: ["The passage says it moves to your blood, not away entirely.","Oxygen does not turn into bone.",null,"The passage says it travels onward, not staying put."],
          why: 'The passage says, "Inside them, oxygen moves into your blood so it can travel everywhere you need it."'
        },
        {
          id: 'rd-m11-t1-q4',
          kind: 'detail',
          prompt: 'About how many bones does your body have?',
          choices: ["About sixty","About twenty","About two thousand","About two hundred and six"],
          answer: 3,
          feedback: ["The passage gives a larger number.","The passage gives a much larger number.","The passage gives a much smaller number.",null],
          why: 'The passage says, "Your body also has about two hundred and six bones."'
        },
        {
          id: 'rd-m11-t1-q5',
          kind: 'inference',
          prompt: "Which sentence in the passage is an OPINION, not a fact?",
          choices: ["'Bones are the coolest body part' is a statement of opinion", "'Your heart is a muscle that pumps blood' is a fact", "'Your lungs fill with air every time you breathe' is a fact", "'Bones protect soft parts inside' is a fact"],
          answer: 0,
          feedback: [null, 'This sentence states something that can be checked and proven true.', 'This sentence states something that can be checked and proven true.', 'This sentence states something that can be checked and proven true.'],
          why: 'The passage says, "Some people say bones are the coolest body part. That is only an opinion."'
        },
        {
          id: 'rd-m11-t1-q6',
          kind: 'word',
          prompt: "The passage says your bones 'protect soft parts inside' your body. What does 'protect' mean here?",
          choices: ["To make something grow bigger","To keep something safe from harm","To make something louder","To change something's color"],
          answer: 1,
          feedback: ["Growth is not what protect means.",null,"Sound is not discussed here.","Color is not discussed here."],
          why: "'Protect' means to keep something safe, which is why bones shield soft organs like the heart and lungs from harm."
        }
      ]
    },
    {
      id: 'rd-m11-t2',
      module: 11,
      week: 22,
      kind: 'weekly',
      readAloud: false,
      title: 'Muscles, Brain, and Digestion',
      text: `Your body has more than six hundred muscles. Some muscles you control on purpose, and others work without you thinking about them.

Your brain controls almost everything your body does. Nerves carry its messages to the rest of your body, incredibly fast.

After you eat, your stomach mixes and breaks down your food. It then moves into your small intestine, where your body pulls out the nutrients it needs. Many people think this whole process is disgusting to think about, but that is just an opinion.`,
      questions: [
        {
          id: 'rd-m11-t2-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ["A list of healthy foods to eat","How to build stronger arm muscles","How muscles, the brain, and digestion each help the body work","How doctors study the brain"],
          answer: 2,
          feedback: ["No food list is given.","No muscle-building steps are given.",null,"No specific study method is described."],
          why: 'The passage explains the job of the muscles, the brain, and digestion, one after another.'
        },
        {
          id: 'rd-m11-t2-q2',
          kind: 'detail',
          prompt: 'About how many muscles does your body have?',
          choices: ["About six thousand","About sixty","About six","More than six hundred"],
          answer: 3,
          feedback: ["The passage gives a smaller number.","The passage gives a much larger number.","The passage gives a much larger number.",null],
          why: 'The passage says, "Your body has more than six hundred muscles."'
        },
        {
          id: 'rd-m11-t2-q3',
          kind: 'detail',
          prompt: 'What carries messages from your brain to the rest of your body?',
          choices: ['Nerves', 'Bones', 'Muscles', 'Blood'],
          answer: 0,
          feedback: [null, 'Bones are not described as carrying messages.', 'Muscles are not described as carrying messages here.', 'Blood is not described as carrying messages here.'],
          why: 'The passage says, "Nerves carry its messages to the rest of your body, incredibly fast."'
        },
        {
          id: 'rd-m11-t2-q4',
          kind: 'detail',
          prompt: 'Where does food go after it leaves the stomach?',
          choices: ["Back up the throat","Into the small intestine","Into the lungs","Into the bones"],
          answer: 1,
          feedback: ["Food does not travel back up in this passage.",null,"Food does not travel to the lungs.","Food does not travel to the bones."],
          why: 'The passage says, "It then moves into your small intestine, where your body pulls out the nutrients it needs."'
        },
        {
          id: 'rd-m11-t2-q5',
          kind: 'inference',
          prompt: "Which sentence in the passage is an OPINION, not a fact?",
          choices: ["'Your brain controls almost everything your body does' is a fact","'Your body has more than six hundred muscles' is a fact","'This whole process is disgusting to think about' is a statement of opinion","'Your stomach mixes and breaks down your food' is a fact"],
          answer: 2,
          feedback: ["This sentence states something that can be checked and proven true.","This sentence states something that can be checked and proven true.",null,"This sentence states something that can be checked and proven true."],
          why: 'The passage says, "Many people think this whole process is disgusting to think about, but that is just an opinion."'
        },
        {
          id: 'rd-m11-t2-q6',
          kind: 'word',
          prompt: "The passage says some muscles work 'without you thinking about them.' What does this phrase mean?",
          choices: ["Those muscles are found only in your legs","Those muscles never move at all","Those muscles only work while you sleep","Those muscles act automatically, on their own"],
          answer: 3,
          feedback: ["The passage does not limit this to the legs.","These muscles are described as working, not staying still.","The passage does not limit this to sleep.",null],
          why: "Muscles that work 'without you thinking about them' act on their own, the way your heart keeps beating automatically."
        }
      ]
    }
  ]
};
