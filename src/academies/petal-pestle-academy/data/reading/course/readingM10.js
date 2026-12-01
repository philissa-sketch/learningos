// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 10 · BLACK GROWERS AND PLANT SCIENTISTS ·
// Quarter 3, weeks 19-20.
//
// New skill: AUTHOR'S PURPOSE. The module follows one real figure's life in
// order, the way Module 9 did: George Washington Carver, agricultural
// scientist and inventor at Tuskegee Institute.
//
// Quarter 3 cap: 14 words a sentence, FLOOR 6.5, long-word cap 10%
// (lib/readingCaps.js, READING_CAPS[3]).
//
// DRAFTING NOTE: every question below is drafted with its correct answer at
// index 0 and feedback[0] = null. A separate rebalancing pass (script, not
// hand-edits) swaps answer positions afterward so no index/content mismatch
// can creep in during drafting.
// ---------------------------------------------------------------------------

export const READING_M10 = {
  id: 'rd-m10',
  module: 10,
  quarter: 3,
  title: 'Black Growers and Plant Scientists',
  genre: 'biography',
  skill: "author's purpose",
  khanWatch: null,
  book: {
    title: 'A Picture Book of George Washington Carver',
    author: 'David A. Adler',
    illustrator: 'Dan Brown',
    publisher: 'Holiday House',
    ages: 'Ages 4-8 (publisher)',
    verifiedOn: '2026-11-30',
    source: 'https://holidayhouse.com/book/a-picture-book-of-george-washington-carver/'
  },
  lessons: [
    {
      id: 'rd-m10-01',
      module: 10,
      week: 19,
      day: 1,
      title: 'Born During the War',
      skill: "author's purpose",
      text: `George Washington Carver was born into slavery in Missouri, close to the end of the Civil War. His exact birth year is not known.

When George was a baby, raiders kidnapped him along with his mother. His owner, Moses Carver, managed to get George back. His mother was never found.

Moses Carver and his wife raised George after that. They taught him to read, since no school nearby would accept a Black child.`,
      questions: [
        {
          id: 'rd-m10-01-q1',
          kind: 'main',
          prompt: "Why did the author most likely write this passage?",
          choices: ['To explain the hard start to George Washington Carver\'s life', 'To describe a war battle in detail', 'To list every state Carver ever visited', 'To compare two different wars'],
          answer: 0,
          feedback: [null, 'No battle scene is described.', 'No list of states is given.', 'Only one war is mentioned.'],
          why: 'The passage explains George\'s birth into slavery, the kidnapping, and his early years, all showing how hard his start in life was.'
        },
        {
          id: 'rd-m10-01-q2',
          kind: 'detail',
          prompt: 'What happened to George as a baby?',
          choices: ["He was sent to a boarding school","He was kidnapped along with his mother","He traveled to Iowa","He met Booker T. Washington"],
          answer: 1,
          feedback: ["No school is mentioned at this point.",null,"Iowa comes later in his life.","That meeting happens much later."],
          why: 'The passage says, "When George was a baby, raiders kidnapped him along with his mother."'
        },
        {
          id: 'rd-m10-01-q3',
          kind: 'word',
          prompt: "The passage says Moses Carver 'managed to get George back.' What does this phrase suggest?",
          choices: ["Moses Carver never found George","George came back on his own with no help","It took real effort for Moses Carver to recover George","George was never actually missing"],
          answer: 2,
          feedback: ["The passage says he did get George back.","The passage credits Moses Carver with getting him back.",null,"The passage clearly says George was kidnapped."],
          why: "Saying someone 'managed to' do something shows it took real effort, unlike his mother, who 'was never found.'"
        },
        {
          id: 'rd-m10-01-q4',
          kind: 'inference',
          prompt: 'Why did the Carvers teach George to read themselves?',
          choices: ["Because there were no schools anywhere in Missouri","Because George asked to be homeschooled","Because they wanted to keep him away from other children","Because no nearby school would accept a Black child"],
          answer: 3,
          feedback: ["The passage only says the nearby school would not accept him.","No such request from George is described.","No reason about avoiding other children is given.",null],
          why: 'The passage says, "They taught him to read, since no school nearby would accept a Black child."'
        }
      ]
    },
    {
      id: 'rd-m10-02',
      module: 10,
      week: 19,
      day: 2,
      title: 'Traveling for School',
      skill: "author's purpose",
      text: `Black children were barred from schools near his home. So George left home to find a school that would teach him.

He moved from town to town for years. He worked small jobs to pay for food and a place to sleep. Each new town meant a new school, and sometimes no school at all.

Through it all, George kept studying. He finished high school in Kansas, far from where he had been born.`,
      questions: [
        {
          id: 'rd-m10-02-q1',
          kind: 'main',
          prompt: "Why did the author most likely include this passage?",
          choices: ['To show how far George had to travel just to get an education', 'To describe the layout of a schoolhouse', 'To explain how railroads were built', 'To list the capitals of several states'],
          answer: 0,
          feedback: [null, 'No schoolhouse layout is described.', 'Railroads are not discussed here.', 'No list of capitals is given.'],
          why: 'The passage follows George moving from town to town, showing the real distance and effort his education required.'
        },
        {
          id: 'rd-m10-02-q2',
          kind: 'word',
          prompt: "The passage says Black children were 'barred from schools near his home.' What does 'barred from' mean?",
          choices: ["Given free tickets to attend","Not allowed to attend","Invited to attend early","Required to attend every day"],
          answer: 1,
          feedback: ["The opposite is true — he was kept out, not given free access.",null,"No early invitation is described.","The passage shows he could not attend at all."],
          why: "Being 'barred from' a place means being blocked or kept out of it, which is exactly why George had to travel to find a school."
        },
        {
          id: 'rd-m10-02-q3',
          kind: 'detail',
          prompt: 'Where did George finish high school?',
          choices: ["In Alabama","In Missouri","In Kansas","In Iowa"],
          answer: 2,
          feedback: ["That comes later in his life.","That is where he was born, not where he finished school.",null,"That also comes later in his life."],
          why: 'The passage says, "He finished high school in Kansas, far from where he had been born."'
        },
        {
          id: 'rd-m10-02-q4',
          kind: 'inference',
          prompt: 'Why did George have to change schools so often?',
          choices: ["Because he wanted to meet new friends","Because he kept getting into trouble","Because his family moved for work","Because he moved from town to town looking for a school that would teach him"],
          answer: 3,
          feedback: ["Making friends is not given as his reason for moving.","No trouble or misbehavior is described.","The passage says George himself moved, not his family.",null],
          why: 'The passage says, "He moved from town to town for years... Each new town meant a new school."'
        }
      ]
    },
    {
      id: 'rd-m10-03',
      module: 10,
      week: 19,
      day: 3,
      title: 'First at Iowa State',
      skill: "author's purpose",
      text: `George applied to college and was accepted, sight unseen, to Simpson College in Iowa. When he arrived, the school saw he was Black, but let him stay anyway.

He later moved to Iowa State Agricultural College to study botany, the science of plants. He became the first Black student there.

His professors noticed his gift for studying plants. After he graduated, they asked him to stay on and teach. George became the college's first Black faculty member.`,
      questions: [
        {
          id: 'rd-m10-03-q1',
          kind: 'main',
          prompt: "Why did the author most likely write this passage?",
          choices: ['To show George breaking new ground as a student and teacher at two colleges', 'To describe the weather in Iowa', 'To explain how to grow corn', 'To list every class George ever took'],
          answer: 0,
          feedback: [null, 'Weather is not discussed here.', 'No growing instructions are given.', 'No full class list is given.'],
          why: 'The passage follows George becoming the first Black student, then the first Black faculty member, at Iowa State.'
        },
        {
          id: 'rd-m10-03-q2',
          kind: 'detail',
          prompt: 'What subject did George study at Iowa State Agricultural College?',
          choices: ["Mathematics","Botany, the science of plants","History","Painting"],
          answer: 1,
          feedback: ["Math is not named as his subject.",null,"History is not named as his subject.","Painting is not named as his subject."],
          why: 'The passage says, "He later moved to Iowa State Agricultural College to study botany, the science of plants."'
        },
        {
          id: 'rd-m10-03-q3',
          kind: 'inference',
          prompt: 'Why did the professors most likely ask George to stay on and teach after graduating?',
          choices: ["Because he asked for a raise","Because no other students wanted to teach","Because they had noticed his gift for studying plants","Because the college was closing"],
          answer: 2,
          feedback: ["No request for a raise is mentioned.","No shortage of other willing students is described.",null,"The college is shown continuing, not closing."],
          why: 'The passage says, "His professors noticed his gift for studying plants. After he graduated, they asked him to stay on and teach."'
        },
        {
          id: 'rd-m10-03-q4',
          kind: 'word',
          prompt: "The passage says George was accepted to Simpson College 'sight unseen.' What does this phrase mean?",
          choices: ["George never actually applied","George was blind and could not see the school","The school had no windows","The school accepted him without first seeing what he looked like"],
          answer: 3,
          feedback: ["The passage says he did apply.","No claim about George's eyesight is made.","The phrase is not about windows.",null],
          why: "'Sight unseen' means a decision was made without seeing something first, which is why the school was surprised to find George was Black when he arrived."
        }
      ]
    },
    {
      id: 'rd-m10-04',
      module: 10,
      week: 20,
      day: 1,
      title: 'A Letter from Tuskegee',
      skill: "author's purpose",
      text: `Booker T. Washington led Tuskegee Institute, a school for Black students in Alabama. He wrote to George, asking him to come teach there.

George could have stayed at Iowa State, where he already had respect and a steady job. Instead, he chose to move there in 1896.

He ran the agriculture program for the rest of his working life. He wanted to help Southern farmers, many of whom were poor and once enslaved, grow healthier crops.`,
      questions: [
        {
          id: 'rd-m10-04-q1',
          kind: 'main',
          prompt: "Why did the author most likely include this passage?",
          choices: ['To explain why George chose to leave a comfortable job to help Southern farmers', 'To describe the buildings at Tuskegee Institute', 'To explain how letters were delivered in the 1890s', 'To list every subject taught at Tuskegee'],
          answer: 0,
          feedback: [null, 'No building descriptions are given.', 'Mail delivery methods are not discussed.', 'No full subject list is given.'],
          why: 'The passage explains George\'s choice to leave a secure position at Iowa State in order to help farmers who badly needed it.'
        },
        {
          id: 'rd-m10-04-q2',
          kind: 'detail',
          prompt: 'Who asked George to come teach at Tuskegee?',
          choices: ["Moses Carver","Booker T. Washington","A professor from Iowa State","A farmer from Alabama"],
          answer: 1,
          feedback: ["He raised George as a child, but did not invite him to Tuskegee.",null,"No specific professor is named as the one who asked.","No specific farmer is named as the one who asked."],
          why: 'The passage says, "He wrote to George, asking him to come teach there."'
        },
        {
          id: 'rd-m10-04-q3',
          kind: 'word',
          prompt: "The passage says George ran the agriculture department 'for the rest of his working life.' What does this phrase mean?",
          choices: ["He quit the very next year","He only worked there for a single week","He kept that role for the remainder of his career","He only worked there part time"],
          answer: 2,
          feedback: ["The passage shows no quick departure.","The phrase describes a lasting commitment, not a short stay.",null,"No part-time arrangement is mentioned."],
          why: "'For the rest of his working life' means he held that role continuously until he stopped working altogether."
        },
        {
          id: 'rd-m10-04-q4',
          kind: 'inference',
          prompt: 'Why might it have been a hard choice for George to leave Iowa State?',
          choices: ["Because he had never heard of Alabama","Because he disliked farming","Because Tuskegee was closer to his childhood home","Because he already had respect and a steady job there"],
          answer: 3,
          feedback: ["He is shown corresponding with Washington, so he had heard of it.","Farming is central to his whole career.","The passage does not compare the two locations this way.",null],
          why: 'The passage says, "George could have stayed at Iowa State, where he already had respect and a steady job."'
        }
      ]
    },
    {
      id: 'rd-m10-05',
      module: 10,
      week: 20,
      day: 2,
      title: 'Peanuts and Worn-Out Soil',
      skill: "author's purpose",
      text: `Years of growing only cotton had worn out much of the soil in the South. Crops grew smaller and weaker every year.

George taught farmers to rotate their crops. Instead of planting cotton every season, farmers would plant peanuts or sweet potatoes some years. These plants put nutrients back into the soil.

The new crops worked, but farmers suddenly had huge piles of peanuts with no buyers. So George studied the peanut itself and found over three hundred new uses for it, from soap to printer's ink.`,
      questions: [
        {
          id: 'rd-m10-05-q1',
          kind: 'main',
          prompt: "Why did the author most likely write this passage?",
          choices: ["To explain how George solved two farming problems in a row", 'To describe how cotton is woven into cloth', 'To explain how soap is sold in stores', 'To list every US state that grows peanuts'],
          answer: 0,
          feedback: [null, 'Weaving cloth is not described here.', 'Store sales are not discussed.', 'No state-by-state list is given.'],
          why: 'The passage follows George first fixing worn-out soil, then fixing the new problem of unsold peanuts.'
        },
        {
          id: 'rd-m10-05-q2',
          kind: 'detail',
          prompt: 'What had worn out much of the soil in the South?',
          choices: ["Too much rain","Years of growing only cotton","A long drought","Too many farmers sharing the land"],
          answer: 1,
          feedback: ["Rain is not named as the cause.",null,"Drought is not named as the cause.","Sharing land is not named as the cause."],
          why: 'The passage says, "Years of growing only cotton had worn out much of the soil in the South."'
        },
        {
          id: 'rd-m10-05-q3',
          kind: 'word',
          prompt: "The passage says farmers had 'huge piles of peanuts with no buyers.' What does this phrase suggest?",
          choices: ["The peanuts had all spoiled in the field","Nobody had ever grown a peanut before","Farmers had grown far more peanuts than anyone wanted to purchase","Farmers refused to harvest their peanuts"],
          answer: 2,
          feedback: ["No spoiling is mentioned.","The passage shows peanuts being grown successfully, just not sold.",null,"The piles describe harvested peanuts, so they were picked."],
          why: "'Huge piles... with no buyers' shows a surplus — far more peanuts grown than there were people willing to buy them."
        },
        {
          id: 'rd-m10-05-q4',
          kind: 'inference',
          prompt: 'Why did George need to find new uses for the peanut?',
          choices: ["Because nobody had ever eaten a peanut before","Because peanuts were against the law to sell","Because peanuts tasted bad","Because farmers had grown far more peanuts than they could sell"],
          answer: 3,
          feedback: ["The passage does not claim peanuts were brand new to everyone.","No law against selling peanuts is mentioned.","Taste is not discussed here.",null],
          why: 'The passage says, "farmers suddenly had huge piles of peanuts with no buyers. So George studied the peanut itself."'
        }
      ]
    },
    {
      id: 'rd-m10-06',
      module: 10,
      week: 20,
      day: 3,
      title: "Carver's Legacy",
      skill: "author's purpose",
      text: `George Washington Carver spent the rest of his life teaching and studying at Tuskegee. He never grew rich. He never patented most of his ideas, so any farmer could use them freely.

He testified before Congress about peanut farming. Presidents honored him for his work. Even so, he kept living simply and teaching students.

Today, people remember him as a scientist who helped poor farmers grow stronger crops. He built better lives, one new idea at a time.`,
      questions: [
        {
          id: 'rd-m10-06-q1',
          kind: 'main',
          prompt: "Why did the author most likely write this passage?",
          choices: ['To explain why George Washington Carver is still remembered and respected today', 'To describe a speech given by a different scientist', 'To explain how Congress is organized', 'To list every president Carver ever met'],
          answer: 0,
          feedback: [null, 'The speech described belongs to Carver himself.', 'Congress\'s structure is not explained here.', 'No full list of presidents is given.'],
          why: 'The passage explains Carver\'s humble choices and lasting impact, which is why he is still remembered today.'
        },
        {
          id: 'rd-m10-06-q2',
          kind: 'inference',
          prompt: "Why could any farmer use most of George's ideas freely?",
          choices: ["Because the government required it","Because he never patented most of them","Because his ideas did not work well","Because he sold them very cheaply"],
          answer: 1,
          feedback: ["No government requirement is mentioned.",null,"The passage shows his ideas working well.","He is not shown selling his ideas."],
          why: 'The passage says, "he never patented most of his ideas, so any farmer could use them freely."'
        },
        {
          id: 'rd-m10-06-q3',
          kind: 'detail',
          prompt: 'What did George testify about before Congress?',
          choices: ["Weather patterns","Building railroads","Peanut farming","School funding"],
          answer: 2,
          feedback: ["Weather is not mentioned here.","Railroads are not mentioned here.",null,"School funding is not mentioned here."],
          why: 'The passage says, "He testified before Congress about peanut farming."'
        },
        {
          id: 'rd-m10-06-q4',
          kind: 'word',
          prompt: "The passage says George 'kept living simply' even after being honored by presidents. What does this phrase suggest?",
          choices: ["He became very wealthy and stopped working","He moved into a huge mansion","He stopped teaching students","He did not change his modest way of life despite his fame"],
          answer: 3,
          feedback: ["The passage says he never grew rich.","No mansion is mentioned.","The passage says he kept teaching students.",null],
          why: "Saying he 'kept living simply' shows that fame and honors did not change his humble, everyday way of life."
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m10-t1',
      module: 10,
      week: 19,
      kind: 'weekly',
      readAloud: false,
      title: 'From Missouri to Iowa State',
      text: `George Washington Carver was born into slavery in Missouri. This was near the end of the Civil War. As a baby, he was kidnapped along with his mother, and only he was ever found.

Because Black children could not attend the school near his home, George left as a boy. He went to find a school somewhere else. He moved from town to town for years, working small jobs along the way.

George was later accepted to Simpson College in Iowa, sight unseen. He went on to study botany at Iowa State Agricultural College. He became the school's first Black student. After he graduated, he became its first Black faculty member.`,
      questions: [
        {
          id: 'rd-m10-t1-q1',
          kind: 'main',
          prompt: "Why did the author most likely write this passage?",
          choices: ["To trace George's journey from a hard childhood to breaking new ground at Iowa State", 'To describe the crops grown in Missouri', 'To explain the history of the Civil War', 'To list the buildings at Iowa State'],
          answer: 0,
          feedback: [null, 'Specific Missouri crops are not described here.', 'The war is only mentioned as a time marker.', 'No building list is given.'],
          why: "The passage follows George's path from a hard start in Missouri to his historic firsts at Iowa State."
        },
        {
          id: 'rd-m10-t1-q2',
          kind: 'detail',
          prompt: 'What happened to George as a baby?',
          choices: ["He moved to Iowa","He was kidnapped along with his mother","He started school","He met Booker T. Washington"],
          answer: 1,
          feedback: ["That move happens much later in his life.",null,"No school is mentioned at this point.","That meeting happens much later."],
          why: 'The passage says, "As a baby, he was kidnapped along with his mother, and only he was ever found."'
        },
        {
          id: 'rd-m10-t1-q3',
          kind: 'detail',
          prompt: 'Why did George leave home as a boy?',
          choices: ["Because he wanted to see the ocean","Because his family moved away","Because Black children could not attend the school near his home","Because he disliked his hometown"],
          answer: 2,
          feedback: ["No wish to see the ocean is mentioned.","His family is not shown moving.",null,"No dislike of his hometown is mentioned."],
          why: 'The passage says, "Because Black children could not attend the school near his home, George left as a boy."'
        },
        {
          id: 'rd-m10-t1-q4',
          kind: 'detail',
          prompt: 'What subject did George study at Iowa State Agricultural College?',
          choices: ["Music","Law","History","Botany"],
          answer: 3,
          feedback: ["Music is not named as his subject.","Law is not named as his subject.","History is not named as his subject.",null],
          why: 'The passage says, "He went on to study botany at Iowa State Agricultural College."'
        },
        {
          id: 'rd-m10-t1-q5',
          kind: 'inference',
          prompt: "Why was George's acceptance to Simpson College 'sight unseen' significant?",
          choices: ['Because the school had not known he was Black before he arrived', 'Because he had never seen the school himself', 'Because the school had no windows', 'Because he applied using a fake name'],
          answer: 0,
          feedback: [null, 'This phrase is about the school\'s view of him, not his own.', 'No claim about windows is made.', 'No fake name is mentioned.'],
          why: "Being accepted 'sight unseen' meant the school did not know his race until he physically arrived, which made his acceptance notable for the time."
        },
        {
          id: 'rd-m10-t1-q6',
          kind: 'word',
          prompt: "The passage calls George the school's 'first Black faculty member.' What does 'faculty member' mean here?",
          choices: ["A student at the college","A teacher at the college","A building on campus","A type of crop"],
          answer: 1,
          feedback: ["He had already graduated by this point, so he was no longer a student.",null,"The term does not refer to a building.","The term does not refer to a crop."],
          why: "'Faculty' refers to the teaching staff of a school, which is why becoming a 'faculty member' meant George was now teaching there, not studying."
        }
      ]
    },
    {
      id: 'rd-m10-t2',
      module: 10,
      week: 20,
      kind: 'weekly',
      readAloud: false,
      title: 'Carver at Tuskegee',
      text: `Booker T. Washington invited George to teach agriculture at Tuskegee Institute in Alabama. George left a steady job at Iowa State to help Southern farmers instead.

Years of growing only cotton had worn out the soil. George taught farmers to plant peanuts and sweet potatoes some seasons, which helped the soil recover. When farmers ended up with far more peanuts than they could sell, George found hundreds of new uses for the crop.

He never patented most of his ideas, so any farmer could use them for free. He is remembered today as a scientist who helped poor farmers build stronger, healthier soil.`,
      questions: [
        {
          id: 'rd-m10-t2-q1',
          kind: 'main',
          prompt: "Why did the author most likely write this passage?",
          choices: ["To explain how cotton is harvested by machine","To describe a building at Tuskegee Institute","To show how George's work at Tuskegee helped farmers solve real problems","To list every crop grown in Alabama"],
          answer: 2,
          feedback: ["Harvesting machinery is not discussed.","No building description is given.",null,"No full crop list for Alabama is given."],
          why: "The passage follows George's choice to help Southern farmers and the real problems his work solved for them."
        },
        {
          id: 'rd-m10-t2-q2',
          kind: 'detail',
          prompt: 'Who invited George to teach at Tuskegee?',
          choices: ["A farmer from Iowa","Moses Carver","A senator from Alabama","Booker T. Washington"],
          answer: 3,
          feedback: ["No specific farmer is named as the one who invited him.","He raised George as a child, but is not the one who invited him to Tuskegee.","No senator is named in this passage.",null],
          why: 'The passage says, "Booker T. Washington invited George to teach agriculture at Tuskegee Institute in Alabama."'
        },
        {
          id: 'rd-m10-t2-q3',
          kind: 'detail',
          prompt: 'What had worn out the soil in the South, according to the passage?',
          choices: ['Years of growing only cotton', 'A long drought', 'Too much rain', 'Overcrowded farms'],
          answer: 0,
          feedback: [null, 'Drought is not named as the cause.', 'Rain is not named as the cause.', 'Overcrowding is not named as the cause.'],
          why: 'The passage says, "Years of growing only cotton had worn out the soil."'
        },
        {
          id: 'rd-m10-t2-q4',
          kind: 'detail',
          prompt: 'What problem came up after farmers started growing more peanuts?',
          choices: ["The peanuts would not grow at all","They had far more peanuts than they could sell","The peanuts made the soil worse","Nobody wanted to plant peanuts"],
          answer: 1,
          feedback: ["The passage shows peanuts growing successfully.",null,"The passage shows peanuts helping the soil, not harming it.","Farmers did plant the peanuts, creating the surplus."],
          why: 'The passage says, "When farmers ended up with far more peanuts than they could sell, George found hundreds of new uses for the crop."'
        },
        {
          id: 'rd-m10-t2-q5',
          kind: 'inference',
          prompt: 'Why could any farmer use most of George\'s ideas for free?',
          choices: ["Because the government paid him instead","Because the ideas did not actually work","Because he never patented most of them","Because he charged a small fee to everyone"],
          answer: 2,
          feedback: ["No government payment is described.","His ideas are shown solving real farming problems.",null,"The passage says ideas could be used for free."],
          why: 'The passage says, "He never patented most of his ideas, so any farmer could use them for free."'
        },
        {
          id: 'rd-m10-t2-q6',
          kind: 'word',
          prompt: "The passage says George helped farmers build 'stronger, healthier soil.' What does this phrase mean?",
          choices: ["Soil that no longer needed water","Soil that was physically heavier to lift","Soil that had turned a different color","Soil that could grow good crops again after being worn out"],
          answer: 3,
          feedback: ["Water needs are not discussed.","Weight of the soil is not discussed.","Soil color is not discussed.",null],
          why: "'Stronger, healthier soil' describes soil that has recovered its nutrients and can support good crops again, which is exactly what George's crop rotation achieved."
        }
      ]
    }
  ]
};
