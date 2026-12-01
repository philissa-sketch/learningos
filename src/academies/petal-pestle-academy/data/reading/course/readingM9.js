// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 9 · BLACK AMERICANS WHO HEALED · Quarter 3,
// weeks 17-18.
//
// New skill: CAUSE AND EFFECT. Modules 1-8 covered a surprising-teller story,
// an informational theme, a where-people-live theme, order of events,
// problem and solution, compare and contrast, main idea and supporting
// details, and reading a poem. Quarter 3 opens the second half of the book
// and its own ramp: cap 14 words a sentence, FLOOR 6.5, long-word cap 10%
// (lib/readingCaps.js, READING_CAPS[3]).
//
// The whole module follows one real figure's life in order, so cause and
// effect has a true story to hang on: Dr. Rebecca Lee Crumpler, the first
// Black woman to earn a medical degree in the United States (1864).
// ---------------------------------------------------------------------------

export const READING_M9 = {
  id: 'rd-m9',
  module: 9,
  quarter: 3,
  title: 'Black Americans Who Healed',
  genre: 'biography',
  skill: 'cause and effect',
  khanWatch: null,
  book: {
    title: "Finding Rebecca: The Forgotten Life of Dr. Rebecca Lee Crumpler, America's First Black Female Doctor",
    author: 'Shani Mahiri King',
    illustrator: 'Nicole Tadgell',
    publisher: 'Tilbury House',
    ages: 'Ages 7-10 (Kirkus Reviews)',
    verifiedOn: '2026-11-30',
    source: 'https://www.kirkusreviews.com/book-reviews/shani-mahiri-king/finding-rebecca'
  },
  lessons: [
    {
      id: 'rd-m9-01',
      module: 9,
      week: 17,
      day: 1,
      title: "Rebecca's Aunt",
      skill: 'cause and effect',
      text: `Rebecca Davis was born in Delaware in 1831. Her parents sent her to Pennsylvania to live with an aunt.

Her aunt was known all over the neighborhood. Sick people came to her door, and she cared for them herself. She had no medical degree, but neighbors trusted her.

Rebecca watched her aunt work for years. Because she saw her aunt heal so many people, Rebecca grew up wanting to do the very same thing. That early wish would shape her whole life.`,
      questions: [
        {
          id: 'rd-m9-01-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['How watching her aunt care for the sick shaped young Rebecca', 'A trip Rebecca took to Delaware', 'A school Rebecca attended as a child', 'A sickness that spread through the neighborhood'],
          answer: 0,
          feedback: [null, 'Rebecca is sent away from Delaware, not toward it.', 'No school is described here.', 'No spreading sickness is described.'],
          why: 'The passage follows Rebecca growing up beside her healing aunt and wanting to do the same work.'
        },
        {
          id: 'rd-m9-01-q2',
          kind: 'detail',
          prompt: "Where did Rebecca's parents send her as a child?",
          choices: ['To Pennsylvania, to live with an aunt', 'To a boarding school', 'To live with a doctor', 'To stay in Delaware'],
          answer: 1,
          feedback: ['This matches the passage.', null, 'No doctor is named at this point in the story.', 'She was sent away from Delaware, not kept there.'],
          why: 'The passage says, "Her parents sent her to Pennsylvania to live with an aunt."'
        },
        {
          id: 'rd-m9-01-q3',
          kind: 'word',
          prompt: "The passage says Rebecca's aunt was 'known all over the neighborhood.' What does this phrase suggest?",
          choices: ['Nobody had heard of her', 'Many people in the area recognized and respected her', 'She had moved away recently', 'She avoided her neighbors'],
          answer: 1,
          feedback: ['The opposite is true here.', null, 'No recent move is mentioned.', 'Sick people came right to her door.'],
          why: "Being 'known all over the neighborhood,' with sick people coming to her door, shows she had earned wide respect."
        },
        {
          id: 'rd-m9-01-q4',
          kind: 'inference',
          prompt: "Why did Rebecca grow up wanting to heal people, according to the passage?",
          choices: ['Because she read about doctors in a book', 'Because a teacher at school told her to', 'Because she spent years watching her aunt care for the sick', 'Because her parents were doctors'],
          answer: 2,
          feedback: ['No book about doctors is mentioned.', 'No school or teacher is described here.', null, 'Her parents are not described as doctors.'],
          why: 'The passage says, "Rebecca watched her aunt work for years. Because she saw her aunt heal so many people, Rebecca grew up wanting to do the very same thing."'
        }
      ]
    },
    {
      id: 'rd-m9-02',
      module: 9,
      week: 17,
      day: 2,
      title: 'Years as a Nurse',
      skill: 'cause and effect',
      text: `Rebecca grew up and moved to Massachusetts. Medical schools of the time would not accept women as students, Black or white. So Rebecca could not simply walk in and enroll.

Instead, she worked as a nurse for eight years. She cared for patients alongside doctors, and she learned an enormous amount by watching and helping.

Because the doctors she worked with saw her skill firsthand, several of them agreed to write her letters of recommendation. Those letters would open a door that had stayed shut for her until then.`,
      questions: [
        {
          id: 'rd-m9-02-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Rebecca earning respect as a nurse before she could become a doctor', 'Rebecca opening her own hospital', 'Rebecca deciding not to pursue medicine', 'Rebecca moving back to Delaware'],
          answer: 0,
          feedback: [null, 'No hospital is opened in this passage.', 'She works toward medicine throughout the passage.', 'She moves to Massachusetts, not back to Delaware.'],
          why: 'The passage shows Rebecca spending eight years as a nurse, earning the trust that would later help her reach medical school.'
        },
        {
          id: 'rd-m9-02-q2',
          kind: 'word',
          prompt: "The passage says the letters 'would open a door that had stayed shut for her until then.' What does this phrase mean?",
          choices: ['The letters would finally give her a real chance at medical school, after years of being turned away', 'She would get a new house', 'The letters were written on a locked door', 'She decided to give up on medical school'],
          answer: 0,
          feedback: [null, 'No house is mentioned in the passage.', 'The phrase is not about a real door.', 'The passage shows her moving forward, not giving up.'],
          why: "A door that was 'stayed shut' and is now 'opened' is a way of showing a chance that was closed to her is now available."
        },
        {
          id: 'rd-m9-02-q3',
          kind: 'detail',
          prompt: 'Why could Rebecca not simply enroll in medical school at this point in her life?',
          choices: ['She had no interest in medicine yet', 'Medical schools at the time would not accept women as students', 'She lived too far from any medical school', 'She had failed an entrance exam'],
          answer: 2,
          feedback: ['She clearly wanted to become a healer.', 'No exam is mentioned here.', null, 'Distance is not given as the reason.'],
          why: 'The passage says, "Medical schools of the time would not accept women as students, Black or white."'
        },
        {
          id: 'rd-m9-02-q4',
          kind: 'inference',
          prompt: 'Why did several doctors agree to write letters of recommendation for Rebecca?',
          choices: ['Because they were required to by law', 'Because they had seen her skill firsthand while working with her', 'Because she paid them to do it', 'Because she was related to them'],
          answer: 3,
          feedback: ['No law requiring this is mentioned.', 'This matches the passage.', 'No payment is mentioned.', null],
          why: 'The passage says, "Because the doctors she worked with saw her skill firsthand, several of them agreed to write her letters of recommendation."'
        }
      ]
    },
    {
      id: 'rd-m9-03',
      module: 9,
      week: 17,
      day: 3,
      title: 'The First to Earn the Degree',
      skill: 'cause and effect',
      text: `Rebecca applied to the New England Female Medical College in Boston. It was one of very few schools in the country willing to consider her application at all.

Classes were difficult, and few other students looked like her. Still, she studied hard and did not quit.

In 1864, Rebecca graduated. Because she had pushed past every closed door in front of her, she became the first Black woman in the United States to earn a medical degree. From that day on, people could call her Dr. Crumpler.`,
      questions: [
        {
          id: 'rd-m9-03-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Rebecca becoming the first Black woman in the US to earn a medical degree', 'Rebecca deciding to leave medical school', 'A new hospital opening in Boston', 'Rebecca teaching at a college'],
          answer: 0,
          feedback: [null, 'She graduates rather than leaving.', 'No new hospital opening is described.', 'She is the student here, not a teacher.'],
          why: 'The passage follows Rebecca through a difficult medical school and ends with her historic graduation.'
        },
        {
          id: 'rd-m9-03-q2',
          kind: 'detail',
          prompt: 'What school did Rebecca attend?',
          choices: ['Harvard Medical School', 'A nursing school in Delaware', 'The New England Female Medical College', 'A college in Pennsylvania'],
          answer: 1,
          feedback: ['A different school is named.', null, 'The school named is not in Delaware.', 'The school named is in Boston, not Pennsylvania.'],
          why: 'The passage says, "Rebecca applied to the New England Female Medical College in Boston."'
        },
        {
          id: 'rd-m9-03-q3',
          kind: 'inference',
          prompt: 'What can you infer from the passage about most medical schools at this time?',
          choices: ['They rarely admitted students who looked like Rebecca', 'They were eager to admit more students like her', 'They had stopped teaching medicine entirely', 'They only taught nursing, not medicine'],
          answer: 0,
          feedback: [null, 'The passage shows the opposite — few schools would even consider her.', 'No stop in teaching is described.', 'The school she attended taught medicine, not only nursing.'],
          why: 'The passage says few other students looked like her and that this school was "one of very few" willing to consider her at all, showing how rare her acceptance was.'
        },
        {
          id: 'rd-m9-03-q4',
          kind: 'word',
          prompt: 'Why does the passage call Rebecca\'s graduation a result of her "pushing past every closed door"?',
          choices: ['Because she literally broke down doors at the school', 'Because many barriers, like schools that would not accept her, stood in her way before this moment', 'Because the school building had broken doors', 'Because she was the only applicant that year'],
          answer: 1,
          feedback: ['The phrase is not about literal doors.', null, 'No broken building is described.', 'No claim about being the only applicant is made.'],
          why: 'The earlier passages show medical schools refusing women and the long years of nursing before this graduation, which is what "every closed door" refers to.'
        }
      ]
    },
    {
      id: 'rd-m9-04',
      module: 9,
      week: 18,
      day: 1,
      title: 'Richmond, After the War',
      skill: 'cause and effect',
      text: `The Civil War ended in 1865. Millions of formerly enslaved people were suddenly free, but many had little access to a doctor, especially in the South.

Because Richmond, Virginia needed doctors so badly, Dr. Crumpler moved there soon after the war ended. She worked with an organization called the Freedmen's Bureau, which helped formerly enslaved people find food, schooling, and medical care.

She treated patients other doctors often ignored: women and children who had almost no one else to turn to.`,
      questions: [
        {
          id: 'rd-m9-04-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Dr. Crumpler moving to Richmond to treat people who had almost no access to care', 'A new law passed after the war', 'Dr. Crumpler opening a school in Virginia', 'A war breaking out in Richmond'],
          answer: 0,
          feedback: [null, 'No new law is described.', 'No school is described here.', 'The war has already ended by this point in the story.'],
          why: 'The passage explains why Dr. Crumpler moved to Richmond and who she cared for there.'
        },
        {
          id: 'rd-m9-04-q2',
          kind: 'detail',
          prompt: 'In what year did the Civil War end, according to the passage?',
          choices: ['1831', '1864', '1865', '1900'],
          answer: 2,
          feedback: ['That year is when Rebecca was born.', 'That year is when she graduated.', null, 'That year is not mentioned.'],
          why: 'The passage says, "The Civil War ended in 1865."'
        },
        {
          id: 'rd-m9-04-q3',
          kind: 'word',
          prompt: "The passage says some patients 'had almost no one else to turn to.' What does this phrase suggest?",
          choices: ['They had too many doctors to choose from', 'They had very few other places to get help', 'They preferred to care for themselves alone', 'They were waiting for a letter'],
          answer: 1,
          feedback: ['The passage shows the opposite — very few options existed.', null, 'The passage shows them seeking Dr. Crumpler\'s care, not refusing help.', 'No letter is mentioned in this passage.'],
          why: "Having 'no one else to turn to' means these patients had very few, if any, other options for care, which is exactly why Dr. Crumpler's work mattered so much."
        },
        {
          id: 'rd-m9-04-q4',
          kind: 'inference',
          prompt: 'Why did Dr. Crumpler move to Richmond specifically?',
          choices: ['Because she was born there', 'Because it had the best hospitals in the country', 'Because Richmond needed doctors so badly after the war', 'Because her aunt lived there'],
          answer: 3,
          feedback: ['She was born in Delaware.', 'No claim about the best hospitals is made.', 'This matches the passage.', null],
          why: 'The passage says, "Because Richmond, Virginia needed doctors so badly, Dr. Crumpler moved there soon after the war ended."'
        }
      ]
    },
    {
      id: 'rd-m9-05',
      module: 9,
      week: 18,
      day: 2,
      title: 'Treating Everyone Who Came',
      skill: 'cause and effect',
      text: `In Richmond, some doctors would not treat Black patients at all. Others charged fees that poor families could never afford.

Dr. Crumpler treated patients whether or not they could pay. Because of this, word of her care spread quickly among families who had been turned away elsewhere.

People lined up outside her door the way they once lined up outside her aunt's, many years before. She had become exactly what she set out to be.`,
      questions: [
        {
          id: 'rd-m9-05-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Families refusing to see any doctor at all', 'Patients trusting Dr. Crumpler because she treated everyone, paying or not', 'Dr. Crumpler raising her fees', 'A disagreement between Dr. Crumpler and another doctor'],
          answer: 1,
          feedback: ['Families are shown seeking her care, not refusing doctors entirely.', null, 'She is shown treating patients regardless of payment, not raising fees.', 'No disagreement with another doctor is described.'],
          why: 'The passage shows patients seeking her out because she would treat anyone, which built trust quickly.'
        },
        {
          id: 'rd-m9-05-q2',
          kind: 'detail',
          prompt: 'What did some other doctors in Richmond do, according to the passage?',
          choices: ['Treated every patient equally', 'Refused Black patients or charged fees poor families could not afford', 'Moved away from Richmond entirely', 'Trained with Dr. Crumpler'],
          answer: 1,
          feedback: ['The opposite is described.', null, 'No mass departure is described.', 'No training together is described.'],
          why: 'The passage says, "In Richmond, some doctors would not treat Black patients at all. Others charged fees that poor families could never afford."'
        },
        {
          id: 'rd-m9-05-q3',
          kind: 'word',
          prompt: "The passage says 'word of her care spread quickly.' What does this phrase mean?",
          choices: ['She wrote many letters', 'News about her and her care passed from person to person', 'A rumor about her was false', 'Her office was very loud'],
          answer: 1,
          feedback: ['No letter-writing is described here.', null, 'Nothing in the passage suggests the news was false.', 'Volume is not discussed here.'],
          why: "'Word spreading' is a way of saying that people told other people about her, which is exactly why families who had been turned away elsewhere started coming to her."
        },
        {
          id: 'rd-m9-05-q4',
          kind: 'inference',
          prompt: "Why does the passage compare people lining up at Dr. Crumpler's door to people once lining up at her aunt's?",
          choices: ['To show she had failed to live up to her aunt', 'To show a literal line of the exact same people', 'To show that Dr. Crumpler had grown into the healer her aunt once was', 'To show the two women disliked each other'],
          answer: 3,
          feedback: ['The passage shows the opposite — she succeeded.', 'Years have passed, so it is not the same people.', 'No dislike between them is suggested anywhere.', null],
          why: 'The comparison completes the pattern begun in Lesson 1, where young Rebecca watched her aunt heal people and wanted to do the same.'
        }
      ]
    },
    {
      id: 'rd-m9-06',
      module: 9,
      week: 18,
      day: 3,
      title: 'A Book for Other Families',
      skill: 'cause and effect',
      text: `Dr. Crumpler later returned to Boston. She knew many families still had no doctor nearby.

She wanted her care to reach even families she could not visit. So in 1883, she wrote a book. Its title was "A Book of Medical Discourses." It explained basic care for women and children. The words were plain, so any family could use it at home.

It was one of the first medical books ever written by a Black American. Her early wish to heal reached far beyond the patients she met in person.`,
      questions: [
        {
          id: 'rd-m9-06-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Dr. Crumpler writing a book so her medical knowledge could reach more families', 'Dr. Crumpler retiring and stopping her work completely', 'A disagreement about the book\'s title', 'Dr. Crumpler returning to nursing instead of medicine'],
          answer: 0,
          feedback: [null, 'Writing the book is itself new work, not a stop.', 'No disagreement over the title is described.', 'She remains a doctor and author here, not a nurse again.'],
          why: 'The passage explains why Dr. Crumpler wrote her book and what it meant for families without easy access to a doctor.'
        },
        {
          id: 'rd-m9-06-q2',
          kind: 'detail',
          prompt: "What was the title of Dr. Crumpler's book?",
          choices: ["Finding Rebecca","Letters from Richmond","The Healer's Handbook","A Book of Medical Discourses"],
          answer: 3,
          feedback: ["That title belongs to a book written about her, much later.","That title is not used in the passage.","That title is not used in the passage.",null],
          why: 'The passage says, "Its title was \'A Book of Medical Discourses.\'"'
        },
        {
          id: 'rd-m9-06-q3',
          kind: 'word',
          prompt: "The passage says Dr. Crumpler's wish to heal people 'had reached far beyond the patients she could see herself.' What does this phrase mean?",
          choices: ["Her book's teachings helped many more families than she could ever treat in person", "She traveled to see patients in other countries", "She could no longer see her own patients", "The book was too heavy to carry far"],
          answer: 0,
          feedback: [null, "No travel abroad is described.", "The passage does not say she stopped seeing patients.", "The phrase is not about a heavy, physical object."],
          why: "Her book let her medical knowledge reach families she could never visit in person, stretching her impact 'far beyond' her own patients."
        },
        {
          id: 'rd-m9-06-q4',
          kind: 'inference',
          prompt: "Why did Dr. Crumpler choose to write a book rather than only keep seeing patients in person?",
          choices: ["Because she no longer wanted to treat patients","Because a publisher forced her to write it","Because writing paid more money than medicine","Because she wanted her knowledge to help families even when she could not be there herself"],
          answer: 3,
          feedback: ["The passage shows no loss of interest in patients.","No publisher pressure is described.","No comparison of pay is made.",null],
          why: 'The passage says, "She wanted her care to reach even families she could not visit. So in 1883, she wrote a book."'
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m9-t1',
      module: 9,
      week: 17,
      kind: 'weekly',
      readAloud: false,
      title: 'From Nurse to Doctor',
      text: `Rebecca Davis grew up watching her aunt care for sick neighbors in Pennsylvania. That early lesson stayed with her for the rest of her life.

As a young woman, she moved away from home. Medical schools would not accept women as students at that time, so she could not enroll right away.

Instead, Rebecca spent eight years working as a nurse. Because the doctors she worked beside saw how skilled she was, they later wrote letters backing her for medical school.

In 1864, after years of hard studying, she graduated from the New England Female Medical College. She became the first Black woman in the United States to earn a medical degree.`,
      questions: [
        {
          id: 'rd-m9-t1-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ["The steps that led Rebecca from watching her aunt to earning her own medical degree", 'A disease that spread through Pennsylvania', 'Rebecca deciding never to become a doctor', 'A hospital built in Massachusetts'],
          answer: 0,
          feedback: [null, 'No disease outbreak is described.', 'She works toward becoming a doctor throughout.', 'No hospital building is described.'],
          why: 'The passage traces Rebecca\'s path step by step, from her aunt\'s example to her historic graduation.'
        },
        {
          id: 'rd-m9-t1-q2',
          kind: 'detail',
          prompt: 'Who first showed Rebecca how to care for sick people?',
          choices: ['Her aunt', 'A teacher at medical school', 'A nurse in Massachusetts', 'A doctor in Richmond'],
          answer: 1,
          feedback: ['This matches the passage.', null, 'No specific nurse is named as her first teacher.', 'Richmond is not mentioned in this passage.'],
          why: 'The passage says, "Rebecca Davis grew up watching her aunt care for sick neighbors in Pennsylvania."'
        },
        {
          id: 'rd-m9-t1-q3',
          kind: 'detail',
          prompt: 'Why could Rebecca not enroll in medical school right away?',
          choices: ['She had no interest at the time', 'Medical schools would not accept women as students then', 'She had failed her classes', 'She could not afford the nursing work'],
          answer: 2,
          feedback: ['She clearly wanted to become a healer.', 'No failed classes are mentioned.', null, 'Affording nursing work is not the issue described.'],
          why: 'The passage says, "Medical schools would not accept women as students at that time, so she could not enroll right away."'
        },
        {
          id: 'rd-m9-t1-q4',
          kind: 'detail',
          prompt: 'How many years did Rebecca work as a nurse before medical school?',
          choices: ['One year', 'Three years', 'Eight years', 'Twenty years'],
          answer: 3,
          feedback: ['A longer stretch is given.', 'A longer stretch is given.', 'A shorter stretch is given.', null],
          why: 'The passage says, "Instead, Rebecca spent eight years working as a nurse."'
        },
        {
          id: 'rd-m9-t1-q5',
          kind: 'inference',
          prompt: "Why did doctors agree to write letters backing Rebecca for medical school?",
          choices: ['Because a law required them to', 'Because Rebecca paid for the letters', 'Because they saw firsthand how skilled she was as a nurse', 'Because she was related to one of them'],
          answer: 2,
          feedback: ['No law is mentioned.', 'No payment is mentioned.', null, 'No family relation is mentioned.'],
          why: 'The passage says, "Because the doctors she worked beside saw how skilled she was, they later wrote letters backing her for medical school."'
        },
        {
          id: 'rd-m9-t1-q6',
          kind: 'word',
          prompt: "The passage says Rebecca's early example 'stayed with her for the rest of her life.' What does this phrase mean?",
          choices: ['She forgot about her aunt quickly', 'The memory and inspiration from her aunt continued to shape her choices for years', 'She physically lived with her aunt forever', 'Her aunt followed her to every job'],
          answer: 1,
          feedback: ['The opposite is described — it stayed with her.', null, 'The phrase is not about a physical living arrangement.', 'Her aunt is not described as following her anywhere.'],
          why: "Saying the example 'stayed with her for the rest of her life' shows how one early memory kept influencing her choices for years afterward."
        }
      ]
    },
    {
      id: 'rd-m9-t2',
      module: 9,
      week: 18,
      kind: 'weekly',
      readAloud: false,
      title: 'Dr. Crumpler in Richmond',
      text: `After the Civil War ended in 1865, Dr. Crumpler moved to Richmond, Virginia. Formerly enslaved families there had little access to any doctor.

She worked with the Freedmen's Bureau, caring for women and children who had almost nowhere else to turn. Because she treated every patient, whether or not they could pay, families who had been turned away by other doctors came to trust her completely.

Years later, Dr. Crumpler returned to Boston. She wanted her medical knowledge to reach families even when she could not visit them herself. So in 1883, she wrote "A Book of Medical Discourses," explaining basic health care in plain language that any family could use.`,
      questions: [
        {
          id: 'rd-m9-t2-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ["Dr. Crumpler caring for families in Richmond and later sharing her knowledge in a book", 'A new war breaking out in Virginia', 'Dr. Crumpler refusing to treat poor patients', 'A school built for Dr. Crumpler in Boston'],
          answer: 0,
          feedback: [null, 'The war has already ended by this point.', 'She treats patients regardless of ability to pay.', 'No school building is described.'],
          why: 'The passage follows Dr. Crumpler from her work in Richmond to her book written years later in Boston.'
        },
        {
          id: 'rd-m9-t2-q2',
          kind: 'detail',
          prompt: 'Who did Dr. Crumpler mainly care for in Richmond?',
          choices: ["Women and children who had almost nowhere else to turn","Wealthy landowners","Only soldiers from the war","Doctors from other cities"],
          answer: 0,
          feedback: [null,"She is shown caring for people with little access elsewhere, not wealthy landowners.","The passage does not focus on soldiers.","No visiting doctors are described."],
          why: 'The passage says she cared "for women and children who had almost nowhere else to turn."'
        },
        {
          id: 'rd-m9-t2-q3',
          kind: 'detail',
          prompt: 'What organization did Dr. Crumpler work with in Richmond?',
          choices: ["The Freedmen's Bureau","A local hospital board","The New England Female Medical College","A church group"],
          answer: 0,
          feedback: [null,"No hospital board is named.","That is the school she attended earlier, not where she worked in Richmond.","No church group is named."],
          why: 'The passage says, "She worked with the Freedmen\'s Bureau."'
        },
        {
          id: 'rd-m9-t2-q4',
          kind: 'detail',
          prompt: 'What was the title of the book Dr. Crumpler wrote in 1883?',
          choices: ["Finding Rebecca","Letters from Virginia","A Book of Medical Discourses","The Freedmen's Guide"],
          answer: 2,
          feedback: ["That is a different, later book written about her.","That title is not used in this passage.",null,"That title is not used in this passage."],
          why: 'The passage says, "she wrote \'A Book of Medical Discourses.\'"'
        },
        {
          id: 'rd-m9-t2-q5',
          kind: 'inference',
          prompt: 'Why did families who had been turned away by other doctors come to trust Dr. Crumpler?',
          choices: ["Because she lived closest to them","Because she was the only doctor in the entire state","Because she treated every patient whether or not they could pay","Because she offered free gifts to new patients"],
          answer: 2,
          feedback: ["Distance is not given as the reason.","The passage does not claim she was the only doctor in the state.",null,"No gifts are mentioned."],
          why: 'The passage says, "Because she treated every patient, whether or not they could pay, families who had been turned away by other doctors came to trust her completely."'
        },
        {
          id: 'rd-m9-t2-q6',
          kind: 'word',
          prompt: "The passage says Dr. Crumpler wanted her knowledge to 'reach families even when she could not visit them herself.' What does this phrase explain?",
          choices: ["Why she stopped practicing medicine","Why she refused to see new patients","Why she moved back to Richmond","Why she wrote a book instead of only seeing patients in person"],
          answer: 3,
          feedback: ["She continues to apply her medical knowledge through writing, not by stopping.","The book is meant to help more families, not fewer.","She moves to Boston, not back to Richmond, in this passage.",null],
          why: "This phrase explains her reason for writing 'A Book of Medical Discourses' — to pass on care to families she could not reach in person."
        }
      ]
    }
  ]
};
