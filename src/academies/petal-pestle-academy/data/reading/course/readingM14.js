// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 14 · HOW A DOCTOR THINKS · Quarter 4,
// weeks 27-28.
//
// New skill: PROBLEM AND SOLUTION. Each lesson follows a child with a
// medical mystery, showing how a doctor investigates a problem step by step
// to reach a solution — original scenarios inspired by the real book below.
//
// Quarter 4 cap: same shape as Q3 — 14 words a sentence, floor 6.5 (held,
// not measured), long-word cap 10%. Sentences kept short on purpose.
//
// DRAFTING NOTE: every question drafted with correct answer at index 0 and
// feedback[0] = null, then rebalanced by a separate script pass. Kind order
// fixed per lesson/test (main, detail, word, inference) so no kind goes
// missing.
// ---------------------------------------------------------------------------

export const READING_M14 = {
  id: 'rd-m14',
  module: 14,
  quarter: 4,
  title: 'How a Doctor Thinks',
  genre: 'nonfiction',
  skill: 'problem and solution',
  khanWatch: null,
  book: {
    title: 'Checkups, Shots, and Robots: True Stories Behind How Doctors Treat Us',
    author: 'David Rickert',
    publisher: 'Astra Young Readers',
    ages: '8-12 (publisher)',
    verifiedOn: '2026-12-01',
    source: 'https://www.penguinrandomhouse.com/books/742878/checkups-shots-and-robots-by-david-rickert/',
    note: 'The patient scenarios below are original, written in the spirit of this real book\'s subject (the science behind how doctors figure out and treat problems), not retellings from it.'
  },
  lessons: [
    {
      id: 'rd-m14-01',
      module: 14,
      week: 27,
      day: 1,
      title: 'A Mystery Called a Stomachache',
      skill: 'problem and solution',
      text: `A boy named Marcus told his doctor his stomach hurt. That alone did not tell the doctor very much.

So the doctor asked more questions. When did the pain start? Did it hurt more after eating? Had he eaten anything unusual that day?

Marcus remembered eating a big bowl of ice cream an hour earlier. The doctor explained that Marcus's body had trouble digesting dairy, and that was likely the cause of his pain.`,
      questions: [
        {
          id: 'rd-m14-01-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['A doctor using questions to figure out the cause of a stomachache', 'A boy who refuses to answer any questions', 'A doctor who cannot find any cause for the pain', 'A boy who has never eaten ice cream before'],
          answer: 0,
          feedback: [null, 'Marcus answers each question in this passage.', 'The doctor does find a likely cause by the end.', 'Nothing suggests this was his first time eating ice cream.'],
          why: 'The passage shows the doctor narrowing down the cause of the pain through careful questions.'
        },
        {
          id: 'rd-m14-01-q2',
          kind: 'detail',
          prompt: 'What had Marcus eaten an hour before his stomach started hurting?',
          choices: ["A plate of vegetables","A big bowl of ice cream","A piece of plain toast","Nothing at all that day"],
          answer: 1,
          feedback: ["Vegetables are not mentioned.",null,"Toast is not mentioned.","The passage says he had eaten something specific."],
          why: 'The passage says, "Marcus remembered eating a big bowl of ice cream an hour earlier."'
        },
        {
          id: 'rd-m14-01-q3',
          kind: 'word',
          prompt: "The doctor says Marcus had trouble 'digesting' dairy. What does this word mean?",
          choices: ["Cooking food at a high temperature","Tasting food before swallowing it","Breaking down food inside the body so it can be used","Choosing what food to buy at a store"],
          answer: 2,
          feedback: ["Cooking is a separate process from digesting.","Tasting happens before digesting, not the same thing.",null,"Shopping is unrelated to this word."],
          why: "'Digesting' means breaking food down inside the body, which is why trouble digesting dairy can cause stomach pain."
        },
        {
          id: 'rd-m14-01-q4',
          kind: 'inference',
          prompt: 'What was the problem in this passage, and what was the solution the doctor found?',
          choices: ["The problem was a broken bone, and the solution was an x-ray","The problem was that Marcus refused to eat, and the solution was a new diet plan","The problem was a missing appointment, and the solution was rescheduling it","The problem was unexplained stomach pain, and the solution was identifying dairy as the likely cause"],
          answer: 3,
          feedback: ["No bone or x-ray is mentioned here.","Marcus is shown eating in this passage, not refusing food.","No appointment scheduling is mentioned.",null],
          why: 'The passage moves from an unclear stomachache to a clear likely cause, which is the problem-and-solution pattern of the whole passage.'
        }
      ]
    },
    {
      id: 'rd-m14-02',
      module: 14,
      week: 27,
      day: 2,
      title: 'The Fever That Would Not Go Down',
      skill: 'problem and solution',
      text: `A girl named Priya had a fever that lasted five days. Medicine brought it down for a few hours, but it always came back.

Her doctor decided a simple checkup was not enough this time. She ordered a blood test to look for signs of infection.

The blood test showed Priya had a bacterial infection in her throat. Once she started taking the right medicine for it, her fever finally went away for good.`,
      questions: [
        {
          id: 'rd-m14-02-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['A doctor using a blood test to find the real cause of a lasting fever', 'A girl who refuses to take any medicine', 'A fever that goes away after just one day', 'A doctor who cannot explain the fever at all'],
          answer: 0,
          feedback: [null, 'Priya does take medicine in this passage.', 'The passage says the fever lasted five days.', 'The doctor does find an explanation by the end.'],
          why: 'The passage follows the doctor from a mystery fever to a clear cause found through testing.'
        },
        {
          id: 'rd-m14-02-q2',
          kind: 'detail',
          prompt: 'What did the blood test show?',
          choices: ["A problem with Priya's heart","A bacterial infection in Priya's throat","Nothing unusual at all","A broken bone in Priya's arm"],
          answer: 1,
          feedback: ["No heart problem is mentioned.",null,"The test does find something, not nothing.","No broken bone is mentioned."],
          why: 'The passage says, "The blood test showed Priya had a bacterial infection in her throat."'
        },
        {
          id: 'rd-m14-02-q3',
          kind: 'word',
          prompt: "The passage describes an 'infection' in Priya's throat. What does this word mean?",
          choices: ["A tool used during a checkup","A type of medicine doctors give to patients","Germs growing somewhere in the body and causing illness","A kind of fever that never goes away"],
          answer: 2,
          feedback: ["No tool is described here.","Medicine is the treatment, not the infection itself.",null,"The passage shows this fever eventually going away."],
          why: "An 'infection' means germs growing in the body and causing illness, which explains why Priya's fever kept returning until it was treated."
        },
        {
          id: 'rd-m14-02-q4',
          kind: 'inference',
          prompt: 'Why did a simple checkup alone fail to solve Priya\'s problem at first?',
          choices: ["Medicine had already fully cured her before the checkup","The doctor refused to examine her at all","Priya hid her symptoms from the doctor","The checkup could not show what was happening inside her blood, so a test was needed"],
          answer: 3,
          feedback: ["The fever is described as still returning at that point.","The doctor does examine Priya during the checkup.","Nothing suggests Priya hid any symptoms.",null],
          why: 'The passage shows a checkup alone was not enough, which is why the doctor ordered a blood test to look deeper for the real cause.'
        }
      ]
    },
    {
      id: 'rd-m14-03',
      module: 14,
      week: 27,
      day: 3,
      title: 'The Itchy Rash',
      skill: 'problem and solution',
      text: `A boy named Omar had an itchy red rash on his arms. It had appeared the same week his family got a new cat.

His doctor looked closely at the rash and asked what had changed recently in his home. Omar mentioned the new cat right away.

The doctor suspected a pet allergy and suggested a simple test to check. The test confirmed it. With medicine and a few changes at home, Omar's rash slowly faded.`,
      questions: [
        {
          id: 'rd-m14-03-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['A doctor connecting a rash to a new pet in the home', 'A boy who has had the same rash for years', 'A doctor who refuses to examine the rash', 'A family that gets rid of every pet they own'],
          answer: 0,
          feedback: [null, 'The rash is described as new, appearing that same week.', 'The doctor does examine the rash closely.', 'The passage does not describe the family removing every pet.'],
          why: 'The passage connects a recent change at home to the new symptom Omar is experiencing.'
        },
        {
          id: 'rd-m14-03-q2',
          kind: 'detail',
          prompt: 'What had changed in Omar\'s home the same week the rash appeared?',
          choices: ["His family moved to a new house","His family got a new cat","His family started a new diet","His family bought new furniture"],
          answer: 1,
          feedback: ["No move is mentioned.",null,"No new diet is mentioned.","No new furniture is mentioned."],
          why: 'The passage says, "It had appeared the same week his family got a new cat."'
        },
        {
          id: 'rd-m14-03-q3',
          kind: 'word',
          prompt: "The doctor suspected a 'pet allergy.' What does this word mean?",
          choices: ["A medicine used to treat skin rashes","A disease pets can pass only to other pets","The body reacting badly to something, such as a pet","A kind of test used to measure height"],
          answer: 2,
          feedback: ["Medicine is the treatment, not the condition itself.","This is about a person's body reacting, not pet-to-pet illness.",null,"Height is unrelated to this word."],
          why: "An 'allergy' means the body reacting badly to something it is exposed to, such as pet dander, which explains Omar's itchy rash."
        },
        {
          id: 'rd-m14-03-q4',
          kind: 'inference',
          prompt: 'What was the problem in this passage, and how was it eventually solved?',
          choices: ["The problem was a stomachache, and the solution was avoiding ice cream","The problem was a broken arm, and the solution was a cast","The problem was a fever, and the solution was a blood test","The problem was an unexplained rash, and the solution was treating the pet allergy behind it"],
          answer: 3,
          feedback: ["Ice cream and stomachaches belong to a different passage.","No broken arm is described in this passage.","Fever and blood tests belong to a different passage.",null],
          why: 'The passage moves from an unexplained rash to identifying and treating a pet allergy, which is the clear problem-and-solution pattern here.'
        }
      ]
    },
    {
      id: 'rd-m14-04',
      module: 14,
      week: 28,
      day: 1,
      title: 'The Cough That Lingered',
      skill: 'problem and solution',
      text: `A girl named Keisha had a cough that lasted three weeks. It was worse at night and made it hard for her to sleep.

Her doctor placed a stethoscope against her chest and listened carefully to her breathing. He heard a faint wheezing sound each time she breathed out.

Based on that sound, the doctor suspected mild asthma. He prescribed an inhaler, and within days, Keisha's cough and wheezing both improved.`,
      questions: [
        {
          id: 'rd-m14-04-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['A doctor using listening and sound to find the cause of a lasting cough', 'A girl who stops coughing on her own, with no help', 'A doctor who cannot hear anything unusual', 'A cough that starts and ends within one single day'],
          answer: 0,
          feedback: [null, 'The doctor provides treatment that helps Keisha.', 'The doctor does hear something unusual.', 'The passage says the cough lasted three weeks.'],
          why: 'The passage shows the doctor using careful listening to identify the cause of Keisha\'s cough.'
        },
        {
          id: 'rd-m14-04-q2',
          kind: 'detail',
          prompt: 'What tool did the doctor use to listen to Keisha\'s breathing?',
          choices: ["A thermometer","A stethoscope","A blood pressure cuff","A magnifying glass"],
          answer: 1,
          feedback: ["A thermometer measures temperature, not breathing sounds.",null,"A blood pressure cuff is not mentioned here.","A magnifying glass is not used for listening."],
          why: 'The passage says, "Her doctor placed a stethoscope against her chest and listened carefully to her breathing."'
        },
        {
          id: 'rd-m14-04-q3',
          kind: 'word',
          prompt: "The passage describes a 'wheezing' sound. What does this word suggest?",
          choices: ["The normal sound of quiet, easy breathing","A loud, sudden cough","A whistling or squeaky sound made while breathing","A sound made by a medical machine"],
          answer: 2,
          feedback: ["The passage treats this sound as unusual, not normal.","Wheezing is a continuous sound, not a sudden cough.",null,"The sound is described as coming from Keisha's own breathing."],
          why: "'Wheezing' describes a whistling or squeaky sound during breathing, which is an important clue pointing toward asthma."
        },
        {
          id: 'rd-m14-04-q4',
          kind: 'inference',
          prompt: 'What was the problem in this passage, and what solution helped fix it?',
          choices: ["The problem was a high fever, and the solution was a blood test","The problem was a stomachache, and the solution was avoiding dairy","The problem was an itchy rash, and the solution was avoiding a pet","The problem was a lasting cough with wheezing, and the solution was an inhaler for asthma"],
          answer: 3,
          feedback: ["Fevers and blood tests belong to a different passage.","Stomachaches and dairy belong to a different passage.","Rashes and pets belong to a different passage.",null],
          why: 'The passage moves from a lasting cough to identifying mild asthma and treating it with an inhaler, following the problem-and-solution pattern.'
        }
      ]
    },
    {
      id: 'rd-m14-05',
      module: 14,
      week: 28,
      day: 2,
      title: 'The X-Ray Puzzle',
      skill: 'problem and solution',
      text: `A boy named Diego fell off his bike and hurt his wrist. It was swollen, and moving it hurt badly.

His doctor could not tell just by looking whether a bone was broken. So she sent Diego to get an x-ray, a kind of picture that shows the bones inside the body.

The x-ray revealed a small crack in one of Diego's wrist bones. With a cast to hold it steady, the bone was able to heal properly over the following weeks.`,
      questions: [
        {
          id: 'rd-m14-05-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['A doctor using an x-ray to find a hidden problem inside Diego\'s wrist', 'A boy who refuses to see a doctor after his fall', 'A doctor who decides not to investigate the injury at all', 'A wrist injury that heals on its own with no treatment'],
          answer: 0,
          feedback: [null, 'Diego does go see a doctor in this passage.', 'The doctor does investigate using an x-ray.', 'A cast is described as part of the treatment.'],
          why: 'The passage shows the doctor using an x-ray to see something that looking alone could not reveal.'
        },
        {
          id: 'rd-m14-05-q2',
          kind: 'detail',
          prompt: 'What did the x-ray reveal?',
          choices: ["A problem with Diego's blood","A small crack in one of Diego's wrist bones","An infection in Diego's skin","Nothing unusual at all"],
          answer: 1,
          feedback: ["No blood problem is mentioned.",null,"No infection is mentioned here.","The x-ray does reveal something."],
          why: 'The passage says, "The x-ray revealed a small crack in one of Diego\'s wrist bones."'
        },
        {
          id: 'rd-m14-05-q3',
          kind: 'word',
          prompt: "The passage describes an 'x-ray' as 'a kind of picture that shows the bones inside the body.' What does this explanation tell you?",
          choices: ["An x-ray can only be used on animals","An x-ray is a type of medicine given by mouth","An x-ray lets doctors see bones without cutting the body open","An x-ray makes a loud beeping sound during a checkup"],
          answer: 2,
          feedback: ["The passage uses it on Diego, a person.","An x-ray is described as a picture, not a medicine.",null,"No beeping sound is described here."],
          why: "Describing an x-ray as 'a kind of picture that shows the bones' tells you it lets doctors see inside the body without any cutting at all."
        },
        {
          id: 'rd-m14-05-q4',
          kind: 'inference',
          prompt: 'Why did the doctor need an x-ray instead of relying only on looking at Diego\'s wrist?',
          choices: ["X-rays are required for every single doctor visit","The doctor simply wanted to use the x-ray machine that day","Diego asked for an x-ray specifically","A crack inside the bone could not be seen just by looking at the outside"],
          answer: 3,
          feedback: ["Nothing in the passage suggests this is required every visit.","Nothing suggests the choice was random or just for fun.","The passage does not say Diego made this request.",null],
          why: 'The passage says the doctor "could not tell just by looking whether a bone was broken," which is exactly why the x-ray was needed to solve the mystery.'
        }
      ]
    },
    {
      id: 'rd-m14-06',
      module: 14,
      week: 28,
      day: 3,
      title: 'Putting It All Together',
      skill: 'problem and solution',
      text: `Every patient the doctor sees brings a different problem. Some problems are solved with simple questions, like Marcus's stomachache. Others need a blood test, like Priya's fever.

Some problems are solved by noticing a recent change, like Omar's new cat. Others need careful listening, like the wheezing sound in Keisha's cough.

Still others need a special picture of what is happening inside the body, like Diego's x-ray. Each tool helps the doctor turn a confusing problem into a clear solution.`,
      questions: [
        {
          id: 'rd-m14-06-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['How doctors use different tools and methods to solve different problems', 'A single patient who visits the doctor five separate times', 'A doctor who always uses the exact same method every time', 'A list of medicines doctors give out for every illness'],
          answer: 0,
          feedback: [null, 'Several different patients are mentioned, not one.', 'The passage describes several different methods, not one repeated method.', 'The passage focuses on finding causes, not listing medicines.'],
          why: 'The passage reviews several different patients and shows how each one needed a different method to solve their problem.'
        },
        {
          id: 'rd-m14-06-q2',
          kind: 'detail',
          prompt: 'According to the passage, how was Priya\'s fever problem solved?',
          choices: ["With simple questions alone","With a blood test","By noticing a new pet at home","With an x-ray"],
          answer: 1,
          feedback: ["Simple questions alone are linked to Marcus in this passage.",null,"A new pet is linked to Omar in this passage.","An x-ray is linked to Diego in this passage."],
          why: 'The passage says, "Others need a blood test, like Priya\'s fever."'
        },
        {
          id: 'rd-m14-06-q3',
          kind: 'word',
          prompt: "The passage says each tool helps turn 'a confusing problem into a clear solution.' What does the word 'confusing' suggest about these problems at first?",
          choices: ["The problem was not a real medical issue at all","The cause was obvious right away to everyone","The cause was unclear or hard to understand at the start","The problem only affected one single patient"],
          answer: 2,
          feedback: ["Each case is treated as a real medical issue.","Confusing suggests the opposite of obvious.",null,"The passage describes several different patients, not just one."],
          why: "'Confusing' suggests the cause was unclear at first, which is exactly why each doctor needed a specific tool or method to find the real answer."
        },
        {
          id: 'rd-m14-06-q4',
          kind: 'inference',
          prompt: 'What is the main lesson this passage teaches about how doctors solve problems?',
          choices: ["Only blood tests can ever reveal what is truly wrong","Every medical problem can always be solved with the exact same test","Doctors never actually need any special tools to help patients","Different problems often require different methods to reach the right solution"],
          answer: 3,
          feedback: ["Several different methods besides blood tests are shown solving problems.","The passage shows several different methods, not one single test for everything.","The passage shows several tools being used, including x-rays and stethoscopes.",null],
          why: 'By reviewing five different patients and five different methods, the passage teaches that the right solution often depends on matching the right method to the specific problem.'
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m14-t1',
      module: 14,
      week: 27,
      kind: 'weekly',
      readAloud: false,
      title: 'Questions, Tests, and Clues',
      text: `When Marcus told his doctor his stomach hurt, she asked careful questions instead of guessing right away. She learned he had just eaten a big bowl of ice cream. That pointed to trouble digesting dairy.

When Priya's fever lasted five days, a simple checkup was not enough. A blood test revealed a bacterial infection in her throat. The right medicine finally brought the fever down for good.

When Omar developed an itchy rash, his doctor asked about any recent changes at home. A new pet cat turned out to be the cause. A simple allergy test confirmed it.`,
      questions: [
        {
          id: 'rd-m14-t1-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Three different patients whose doctors found the cause of their problem in different ways', 'A single doctor who refuses to run any tests', 'Three patients who never find out what was wrong with them', 'A doctor who only ever asks the same one question'],
          answer: 0,
          feedback: [null, 'Tests and questions are both used across these cases.', 'Each patient\'s cause is identified by the end.', 'Different methods are used for each patient.'],
          why: 'The passage reviews Marcus, Priya, and Omar, showing a different path to the answer for each one.'
        },
        {
          id: 'rd-m14-t1-q2',
          kind: 'detail',
          prompt: 'What had Marcus eaten that pointed to the cause of his stomachache?',
          choices: ["A plate of vegetables","A big bowl of ice cream","Nothing unusual at all","A spicy meal"],
          answer: 1,
          feedback: ["Vegetables are not mentioned.",null,"The passage names a specific food.","Spicy food is not mentioned."],
          why: 'The passage says, "She learned he had just eaten a big bowl of ice cream. That pointed to trouble digesting dairy."'
        },
        {
          id: 'rd-m14-t1-q3',
          kind: 'detail',
          prompt: 'What did the blood test reveal about Priya\'s fever?',
          choices: ["Nothing unusual at all","A problem with her heart","A bacterial infection in her throat","An allergy to a pet"],
          answer: 2,
          feedback: ["The test does find something.","No heart problem is mentioned.",null,"Pet allergy is linked to Omar, not Priya."],
          why: 'The passage says, "A blood test revealed a bacterial infection in her throat."'
        },
        {
          id: 'rd-m14-t1-q4',
          kind: 'detail',
          prompt: 'What recent change in Omar\'s home turned out to be the cause of his rash?',
          choices: ["A new type of soap","A new food in the kitchen","A new piece of furniture","A new pet cat"],
          answer: 3,
          feedback: ["Soap is not mentioned.","Food is not mentioned as the cause for Omar.","Furniture is not mentioned.",null],
          why: 'The passage says, "A new pet cat turned out to be the cause. A simple allergy test confirmed it."'
        },
        {
          id: 'rd-m14-t1-q5',
          kind: 'inference',
          prompt: 'What do all three cases in this passage have in common?',
          choices: ['Each doctor needed more information before reaching the right solution', 'Each patient refused every test offered to them', 'Each problem was solved using the exact same method', 'None of the three problems were ever actually solved'],
          answer: 0,
          feedback: [null, 'Each patient cooperates with tests and questions.', 'Three different methods are described, not one repeated method.', 'Each case reaches a clear solution by the end.'],
          why: 'In each case, the doctor had to gather more clues, whether through questions, a blood test, or noticing a change at home, before reaching the right answer.'
        },
        {
          id: 'rd-m14-t1-q6',
          kind: 'word',
          prompt: "The passage says a checkup 'was not enough' for Priya. What does this phrase suggest?",
          choices: ["The checkup made Priya's fever worse","More investigation was needed beyond a basic checkup","The doctor refused to do a checkup at all","Priya did not actually need any medical care"],
          answer: 1,
          feedback: ["Nothing suggests the checkup caused harm.",null,"A checkup is described as happening.","The passage clearly shows Priya needed care."],
          why: "Saying a checkup 'was not enough' suggests more investigation, like the blood test, was still needed to find the real cause."
        }
      ]
    },
    {
      id: 'rd-m14-t2',
      module: 14,
      week: 28,
      kind: 'weekly',
      readAloud: false,
      title: 'Listening and Looking Inside',
      text: `When Keisha's cough lasted three weeks, her doctor used a stethoscope to listen to her breathing. A faint wheezing sound pointed to mild asthma. An inhaler helped her feel better within days.

When Diego hurt his wrist falling off his bike, his doctor could not tell just by looking whether a bone was broken. An x-ray revealed a small crack. A cast let the bone heal properly.

Across every patient this month, each doctor matched the right tool to the right problem. A confusing symptom turned into a clear and treatable cause.`,
      questions: [
        {
          id: 'rd-m14-t2-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ["A doctor who refuses to use any medical tools","A patient who recovers without ever seeing a doctor","Two patients whose doctors used specific tools to uncover a hidden cause","Two patients whose problems were never actually solved"],
          answer: 2,
          feedback: ["Tools are clearly used in both cases.","Both patients are shown seeing a doctor.",null,"Both problems are solved by the end."],
          why: 'The passage reviews Keisha and Diego, showing a specific tool helping solve each mystery.'
        },
        {
          id: 'rd-m14-t2-q2',
          kind: 'detail',
          prompt: 'What tool did Keisha\'s doctor use to find a clue about her cough?',
          choices: ["A thermometer","An x-ray machine","A blood test","A stethoscope"],
          answer: 3,
          feedback: ["A thermometer is not mentioned here.","An x-ray is linked to Diego, not Keisha.","A blood test is linked to a different passage.",null],
          why: 'The passage says, "her doctor used a stethoscope to listen to her breathing."'
        },
        {
          id: 'rd-m14-t2-q3',
          kind: 'detail',
          prompt: 'What did Diego\'s x-ray reveal?',
          choices: ['A small crack in his wrist bone', 'A problem with his lungs', 'An infection in his skin', 'Nothing unusual at all'],
          answer: 0,
          feedback: [null, 'Lungs are linked to Keisha\'s passage, not Diego\'s.', 'No infection is mentioned for Diego.', 'The x-ray does reveal something specific.'],
          why: 'The passage says, "An x-ray revealed a small crack. A cast let the bone heal properly."'
        },
        {
          id: 'rd-m14-t2-q4',
          kind: 'detail',
          prompt: 'What treatment helped Keisha\'s cough and wheezing improve?',
          choices: ["A cast","An inhaler","A blood test","A new diet"],
          answer: 1,
          feedback: ["A cast is linked to Diego, not Keisha.",null,"A blood test is not the treatment described for Keisha.","No new diet is mentioned for Keisha."],
          why: 'The passage says, "an inhaler helped her feel better within days."'
        },
        {
          id: 'rd-m14-t2-q5',
          kind: 'inference',
          prompt: 'What is the main idea connecting Keisha\'s and Diego\'s cases?',
          choices: ["Both patients received the exact same treatment","Neither doctor was able to find any real cause","Each doctor matched a specific tool to a specific hidden problem","Both patients' problems went away completely on their own"],
          answer: 2,
          feedback: ["Keisha receives an inhaler, while Diego receives a cast.","Both doctors do find a clear cause.",null,"A specific treatment is described for each patient."],
          why: 'The passage says directly, "each doctor matched the right tool to the right problem. A confusing symptom turned into a clear and treatable cause."'
        },
        {
          id: 'rd-m14-t2-q6',
          kind: 'word',
          prompt: "The passage describes each symptom at first as 'confusing.' What does this word suggest about these problems before the doctor investigated?",
          choices: ["The patient was not willing to describe the symptom","The cause was completely obvious from the very start","The symptom was not a real medical concern","The cause was not clear or easy to understand yet"],
          answer: 3,
          feedback: ["Both patients are shown describing their symptoms.","Confusing suggests the opposite of obvious.","Each symptom is treated as a real concern needing investigation.",null],
          why: "'Confusing' suggests the cause was unclear at first, which explains why each doctor needed a specific tool to reach a clear answer."
        }
      ]
    }
  ]
};
