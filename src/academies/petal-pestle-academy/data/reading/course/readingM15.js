// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 15 · ONE LONG STORY, SIX PARTS · Quarter 4,
// weeks 29-30.
//
// New skill: SEQUENCE OF EVENTS. One original treasure-hunt story, told in
// six chapters across the six lessons, inspired by the real series below
// (not a retelling of it).
//
// Quarter 4 cap: same shape as Q3 — 14 words a sentence, floor 6.5 (held,
// not measured), long-word cap 10%. Sentences kept short on purpose.
//
// DRAFTING NOTE: every question drafted with correct answer at index 0 and
// feedback[0] = null, then rebalanced by a separate script pass. Kind order
// fixed per lesson/test (main, detail, word, inference) so no kind goes
// missing. The 'inference' question in each unit tests ordering of events.
// ---------------------------------------------------------------------------

export const READING_M15 = {
  id: 'rd-m15',
  module: 15,
  quarter: 4,
  title: 'One Long Story, Six Parts',
  genre: 'adventure',
  skill: 'sequence of events',
  khanWatch: null,
  book: {
    title: 'Treasure Hunters',
    author: 'James Patterson, Mark Shulman, and Chris Grabenstein',
    publisher: 'Jimmy Patterson',
    ages: '9-12 (publisher, Middle Grade)',
    verifiedOn: '2026-12-01',
    source: 'https://bookroo.com/books/treasure-hunters-patterson',
    note: 'The six-chapter story below is original, written in the spirit of this real treasure-hunting adventure series, not a retelling of its plot or characters.'
  },
  lessons: [
    {
      id: 'rd-m15-01',
      module: 15,
      week: 29,
      day: 1,
      title: 'Chapter One: The Old Map',
      skill: 'sequence of events',
      text: `Twins Lena and Max found an old, folded map inside their grandfather's desk. A faded note on the back read, "For whoever is brave enough to look."

The map showed their town, but with strange symbols drawn in red ink. One symbol marked the old library. Another marked the lighthouse down by the harbor.

Lena and Max decided to start at the library first. It was the nearest symbol on the map. They packed flashlights and set out early the next morning.`,
      questions: [
        {
          id: 'rd-m15-01-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['Two children discovering a mysterious map and planning their first step', 'Two children cleaning out their grandfather\'s entire desk', 'A library that has been closed for many years', 'A lighthouse that no longer works at all'],
          answer: 0,
          feedback: [null, 'Only the map is described as being found, not a full cleanup.', 'Nothing says the library is closed.', 'Nothing says the lighthouse no longer works.'],
          why: 'The passage introduces the map and shows the twins deciding where to go first.'
        },
        {
          id: 'rd-m15-01-q2',
          kind: 'detail',
          prompt: 'Where did Lena and Max find the old map?',
          choices: ["Under their own beds","Inside their grandfather's desk","Inside an old library book","Buried near the lighthouse"],
          answer: 1,
          feedback: ["No bed location is mentioned.",null,"A library book is not where the map was found.","The map was not found buried."],
          why: 'The passage says, "Twins Lena and Max found an old, folded map inside their grandfather\'s desk."'
        },
        {
          id: 'rd-m15-01-q3',
          kind: 'word',
          prompt: "The note on the map says it is for whoever is 'brave enough.' What does this phrase suggest about what lies ahead?",
          choices: ["The journey has already been completed by someone else","The journey ahead will be extremely easy","The journey ahead may involve some risk or challenge","The journey does not actually require leaving the house"],
          answer: 2,
          feedback: ["Nothing says the journey is already finished.","Needing bravery suggests difficulty, not ease.",null,"The twins do leave the house to begin the journey."],
          why: "Needing to be 'brave enough' suggests the journey ahead will involve some risk or challenge, which is why it is not for everyone."
        },
        {
          id: 'rd-m15-01-q4',
          kind: 'inference',
          prompt: 'Which event happens first in this chapter, and which happens last?',
          choices: ["Visiting the lighthouse happens first; packing flashlights happens last","Packing flashlights happens first; finding the map happens last","Visiting the library happens first; finding the map happens last","Finding the map happens first; packing flashlights to leave happens last"],
          answer: 3,
          feedback: ["The lighthouse visit does not happen within this chapter yet.","The map must be found before anyone could decide to pack for a trip.","The library visit does not happen within this chapter yet.",null],
          why: 'The chapter moves in this order: the map is found, the symbols are studied, a decision is made, and then the twins pack to leave the next morning.'
        }
      ]
    },
    {
      id: 'rd-m15-02',
      module: 15,
      week: 29,
      day: 2,
      title: 'Chapter Two: The Librarian\'s Clue',
      skill: 'sequence of events',
      text: `At the library, Lena and Max showed the map to an old librarian. She recognized the red symbol right away.

"That mark means a hidden page," she said. She led them to a dusty shelf and pulled out a thin, old book about the town's history.

Inside the book, tucked between two pages, was a small folded note. It read, "Follow the harbor light to find what the Kidds once hid."`,
      questions: [
        {
          id: 'rd-m15-02-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['The twins finding a hidden clue with the librarian\'s help', 'The twins getting lost inside the library', 'The librarian refusing to help the twins at all', 'The twins deciding to give up their search'],
          answer: 0,
          feedback: [null, 'Nothing suggests the twins get lost.', 'The librarian helps right away.', 'The twins do not give up in this passage.'],
          why: 'The passage shows the librarian recognizing the symbol and helping the twins uncover a new clue.'
        },
        {
          id: 'rd-m15-02-q2',
          kind: 'detail',
          prompt: 'Where was the folded note hidden?',
          choices: ["Taped under the librarian's desk","Tucked between two pages of an old book","Folded inside the original map","Hidden behind a library poster"],
          answer: 1,
          feedback: ["No desk location is mentioned.",null,"The note is a separate item from the map.","No poster is mentioned."],
          why: 'The passage says, "Inside the book, tucked between two pages, was a small folded note."'
        },
        {
          id: 'rd-m15-02-q3',
          kind: 'word',
          prompt: "The note says to 'follow the harbor light.' What does this phrase most likely mean?",
          choices: ["Wait at the library until dark","Go swimming in the harbor water","Go toward the lighthouse near the harbor","Follow a boat leaving the harbor"],
          answer: 2,
          feedback: ["The note points them away from the library, not to wait there.","Swimming is not suggested by this phrase.",null,"No boat is mentioned in this passage."],
          why: "'The harbor light' almost certainly refers to the lighthouse, which was already marked on the original map near the harbor."
        },
        {
          id: 'rd-m15-02-q4',
          kind: 'inference',
          prompt: 'What happened right after the librarian recognized the symbol on the map?',
          choices: ["She refused to say anything else about the symbol","She told the twins to leave the library immediately","She called their grandfather on the phone","She led the twins to a dusty shelf and pulled out an old book"],
          answer: 3,
          feedback: ["The librarian continues helping right afterward.","The twins are not asked to leave.","No phone call is mentioned.",null],
          why: 'The passage shows this order: she recognizes the symbol, then leads them to the shelf, and then pulls out the book.'
        }
      ]
    },
    {
      id: 'rd-m15-03',
      module: 15,
      week: 29,
      day: 3,
      title: 'Chapter Three: The Lighthouse Climb',
      skill: 'sequence of events',
      text: `Lena and Max biked to the harbor and climbed the narrow stairs of the old lighthouse. Near the top, a rusty metal plate was bolted to the wall.

Max noticed the plate had tiny numbers stamped into it. Lena realized the numbers matched the red symbols from their grandfather's map.

Using the numbers, they found a loose stone near the lighthouse's base. Behind the stone was a small metal box, locked tight with no visible key.`,
      questions: [
        {
          id: 'rd-m15-03-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['The twins finding a locked box using clues from the lighthouse', 'The twins deciding the lighthouse climb is too dangerous', 'The twins losing the map somewhere in the lighthouse', 'A storm that damages the old lighthouse'],
          answer: 0,
          feedback: [null, 'The twins do climb the lighthouse successfully.', 'The map is used, not lost, in this passage.', 'No storm is mentioned.'],
          why: 'The passage follows the twins from the climb to discovering the locked box at the base.'
        },
        {
          id: 'rd-m15-03-q2',
          kind: 'detail',
          prompt: 'What did Max notice on the rusty metal plate?',
          choices: ["A painted picture of a ship","Tiny numbers stamped into it","A list of names","A small drawing of a key"],
          answer: 1,
          feedback: ["No picture is mentioned.",null,"No list of names is mentioned.","No drawing of a key is mentioned."],
          why: 'The passage says, "Max noticed the plate had tiny numbers stamped into it."'
        },
        {
          id: 'rd-m15-03-q3',
          kind: 'word',
          prompt: "The passage describes the box as 'locked tight with no visible key.' What does this phrase suggest?",
          choices: ["The box contains nothing of value","The box is actually already open","Opening the box will require solving another puzzle first","The box can be opened without any trouble at all"],
          answer: 2,
          feedback: ["Nothing suggests the box is empty or valueless.","The box is described as locked, not open.",null,"A locked box with no visible key suggests real difficulty opening it."],
          why: "A box 'locked tight with no visible key' suggests the twins will need to solve another puzzle before they can open it."
        },
        {
          id: 'rd-m15-03-q4',
          kind: 'inference',
          prompt: 'Put these events from the chapter in the correct order: finding the loose stone, noticing the numbers, climbing the stairs.',
          choices: ["All three events happened at exactly the same moment","Finding the loose stone, then climbing the stairs, then noticing the numbers","Noticing the numbers, then finding the loose stone, then climbing the stairs","Climbing the stairs, then noticing the numbers, then finding the loose stone"],
          answer: 3,
          feedback: ["Events in a story generally occur one after another, not simultaneously.","The stairs must be climbed before anything near the top could be noticed.","The stone could not be found before the numbers were even noticed.",null],
          why: 'The passage describes the twins climbing the stairs first, then noticing the numbers on the plate, and only then finding the loose stone using those numbers.'
        }
      ]
    },
    {
      id: 'rd-m15-04',
      module: 15,
      week: 30,
      day: 1,
      title: 'Chapter Four: A Rival Appears',
      skill: 'sequence of events',
      text: `As Lena lifted the metal box from behind the stone, a voice called out from below. "That belongs to me," the stranger said.

A tall man in a gray coat climbed toward them. He explained that he, too, had been searching for the Kidd family's old treasure for years.

Max quickly slipped the box into his backpack before the man reached them. "We found it fair and square," Max said firmly. The twins hurried back down the stairs.`,
      questions: [
        {
          id: 'rd-m15-04-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['A rival treasure hunter confronting the twins about the box', 'The twins accidentally dropping the box into the ocean', 'The twins deciding to give the box to the stranger', 'A new clue appearing on the metal box itself'],
          answer: 0,
          feedback: [null, 'Nothing is dropped into the ocean here.', 'The twins keep the box instead of giving it away.', 'No new clue on the box is described here.'],
          why: 'The passage introduces a rival who confronts the twins just as they find the box.'
        },
        {
          id: 'rd-m15-04-q2',
          kind: 'detail',
          prompt: 'What did Max do before the stranger reached the twins?',
          choices: ["Handed the box directly to the stranger","Slipped the box into his backpack","Threw the box off the lighthouse","Opened the box right away"],
          answer: 1,
          feedback: ["The box is not handed over in this passage.",null,"The box is not thrown anywhere.","The box remains locked in this passage."],
          why: 'The passage says, "Max quickly slipped the box into his backpack before the man reached them."'
        },
        {
          id: 'rd-m15-04-q3',
          kind: 'word',
          prompt: "Max says, 'We found it fair and square.' What does this phrase mean?",
          choices: ["They stole it from someone else first","They found it by complete accident","They found it honestly, without cheating or tricking anyone","They found it a very long time ago"],
          answer: 2,
          feedback: ["The phrase defends against the idea of stealing, not confirms it.","The phrase emphasizes honesty, not accident.",null,"Timing is not what this phrase refers to."],
          why: "'Fair and square' means something was done honestly, which is why Max uses it to defend the twins' claim to the box."
        },
        {
          id: 'rd-m15-04-q4',
          kind: 'inference',
          prompt: 'What happened immediately after the stranger called out to the twins?',
          choices: ["The twins called their grandfather for help","The twins immediately handed him the box","The lighthouse began to collapse","A tall man in a gray coat began climbing toward them"],
          answer: 3,
          feedback: ["No phone call is mentioned here.","The twins keep the box rather than hand it over.","No collapse is mentioned.",null],
          why: 'The passage shows this order: the stranger calls out, then he climbs toward them, and only then does Max hide the box.'
        }
      ]
    },
    {
      id: 'rd-m15-05',
      module: 15,
      week: 30,
      day: 2,
      title: 'Chapter Five: Cracking the Code',
      skill: 'sequence of events',
      text: `Back at home, Lena and Max examined the metal box closely. A small dial with letters, not numbers, was built into its lid.

Max remembered the note from the library: "Follow the harbor light." Lena wondered if the lighthouse itself held a clue they had missed.

She pulled out a photo of the lighthouse from the map's folder. On the photo's back, faint letters spelled "K-I-D-D." Max spun the dial to match those letters. The lid clicked open.`,
      questions: [
        {
          id: 'rd-m15-05-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['The twins figuring out the code that opens the box', 'The twins losing the metal box completely', 'The twins deciding the box is not worth opening', 'A new map appearing out of nowhere'],
          answer: 0,
          feedback: [null, 'The box is not lost in this passage.', 'The twins work hard to open the box, showing it matters to them.', 'No new map appears in this passage.'],
          why: 'The passage follows the twins as they piece together clues to finally open the locked box.'
        },
        {
          id: 'rd-m15-05-q2',
          kind: 'detail',
          prompt: 'What was built into the lid of the metal box?',
          choices: ["A simple keyhole","A small dial with letters","A tiny glowing light","A photograph of their grandfather"],
          answer: 1,
          feedback: ["No keyhole is mentioned.",null,"No glowing light is mentioned.","A photograph is found elsewhere, not on the lid."],
          why: 'The passage says, "A small dial with letters, not numbers, was built into its lid."'
        },
        {
          id: 'rd-m15-05-q3',
          kind: 'word',
          prompt: "The passage says the letters on the photo were 'faint.' What does this word mean?",
          choices: ["Written in a completely different language","Extremely bright and bold","Hard to see clearly, as if fading","Carved deeply into solid metal"],
          answer: 2,
          feedback: ["No different language is mentioned.","Faint suggests the opposite of bright and bold.",null,"The letters are on a photo, not carved metal."],
          why: "'Faint' means hard to see clearly, which is why Lena had to look closely to find the hidden letters."
        },
        {
          id: 'rd-m15-05-q4',
          kind: 'inference',
          prompt: 'What had to happen before Max could spin the dial to the correct letters?',
          choices: ["The box had to be thrown off the lighthouse","The stranger in the gray coat had to return","The twins had to visit the library a second time","Lena had to find the faint letters spelling \"K-I-D-D\" on the photo"],
          answer: 3,
          feedback: ["Nothing is thrown in this chapter.","The stranger does not reappear in this chapter.","A second library visit is not described here.",null],
          why: 'The dial could only be set correctly once Lena discovered the hidden letters on the back of the photo, which came before Max turned the dial.'
        }
      ]
    },
    {
      id: 'rd-m15-06',
      module: 15,
      week: 30,
      day: 3,
      title: 'Chapter Six: What the Box Held',
      skill: 'sequence of events',
      text: `Inside the box, Lena and Max found an old photograph and a short letter from their grandfather. It explained that the real treasure was never gold or jewels.

The letter described a small, hand-built sailboat he had hidden years ago in an old shed. It was meant for whichever grandchild solved his puzzle.

The twins rushed to the shed behind their house. There, covered in dust, sat the little sailboat. It waited exactly where their grandfather had left it long ago.`,
      questions: [
        {
          id: 'rd-m15-06-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['The twins discovering the true treasure their grandfather hid for them', 'The twins finding a second metal box hidden nearby', 'The twins losing the letter before reading it', 'A storm damaging the sailboat before they could find it'],
          answer: 0,
          feedback: [null, 'No second box is mentioned.', 'The twins do read the letter in this passage.', 'No storm or damage is mentioned.'],
          why: 'The passage reveals what was inside the box and leads the twins to their grandfather\'s real gift.'
        },
        {
          id: 'rd-m15-06-q2',
          kind: 'detail',
          prompt: 'What was the real treasure, according to the letter?',
          choices: ["A chest full of gold coins","A small, hand-built sailboat","A valuable piece of jewelry","A large sum of money"],
          answer: 1,
          feedback: ["The letter says the treasure was never gold.",null,"No jewelry is mentioned as the treasure.","No money is mentioned as the treasure."],
          why: 'The passage says, "The letter described a small, hand-built sailboat he had hidden years ago in an old shed."'
        },
        {
          id: 'rd-m15-06-q3',
          kind: 'word',
          prompt: "The passage says the sailboat was 'hand-built.' What does this word tell you about the boat?",
          choices: ["It was never actually finished being made","It was built entirely by a large factory","Someone made it carefully using their own hands, not a machine","It was purchased brand new from a store"],
          answer: 2,
          feedback: ["Nothing suggests it was left unfinished.","Hand-built suggests the opposite of a factory process.",null,"Hand-built suggests it was made, not bought."],
          why: "'Hand-built' means someone made it carefully by hand, which makes the grandfather's gift feel personal rather than store-bought."
        },
        {
          id: 'rd-m15-06-q4',
          kind: 'inference',
          prompt: 'What was the very last event in the whole six-chapter story?',
          choices: ["The stranger in the gray coat confronting the twins","The twins finding the old map in their grandfather's desk","The librarian leading the twins to the dusty shelf","The twins finding the sailboat waiting for them in the shed"],
          answer: 3,
          feedback: ["This event happened in chapter four, not at the very end.","Finding the map was the very first event, not the last.","This event happened early in the story, in chapter two.",null],
          why: 'Looking back across the whole story, finding the sailboat waiting in the shed is the final event that brings the mystery to a close.'
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m15-t1',
      module: 15,
      week: 29,
      kind: 'weekly',
      readAloud: false,
      title: 'From the Desk to the Lighthouse',
      text: `Lena and Max first found an old map hidden inside their grandfather's desk. Red symbols on the map marked the library and the lighthouse.

Next, the twins visited the library. A librarian recognized the symbol and led them to an old book. Inside the book was a note pointing them toward the lighthouse.

Finally, the twins climbed the lighthouse stairs. Near the top, they noticed numbers stamped into a metal plate. Using those numbers, they found a loose stone and a locked box hidden behind it.`,
      questions: [
        {
          id: 'rd-m15-t1-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ['The twins following clues in order, from the map to a locked box', 'The twins losing the map somewhere along the way', 'The librarian refusing to help the twins at all', 'A storm that stops the twins from reaching the lighthouse'],
          answer: 0,
          feedback: [null, 'The map is used throughout, not lost.', 'The librarian helps the twins in this passage.', 'No storm is mentioned.'],
          why: 'The passage reviews the twins moving step by step from the map to the locked box.'
        },
        {
          id: 'rd-m15-t1-q2',
          kind: 'detail',
          prompt: 'What did the twins find inside the old library book?',
          choices: ["A second hidden map","A note pointing them toward the lighthouse","A photograph of their grandfather","A key that opened the metal box"],
          answer: 1,
          feedback: ["No second map is mentioned.",null,"A photograph appears in a later chapter, not here.","No key is found in the library."],
          why: 'The passage says, "Inside the book was a note pointing them toward the lighthouse."'
        },
        {
          id: 'rd-m15-t1-q3',
          kind: 'detail',
          prompt: 'What did the twins notice near the top of the lighthouse?',
          choices: ["A photograph taped to the wall","A second folded map","Numbers stamped into a metal plate","A locked door with no handle"],
          answer: 2,
          feedback: ["No photograph is mentioned at the lighthouse.","No second map is described at the lighthouse.",null,"The passage describes a loose stone, not a locked door."],
          why: 'The passage says, "Near the top, they noticed numbers stamped into a metal plate."'
        },
        {
          id: 'rd-m15-t1-q4',
          kind: 'detail',
          prompt: 'What was found behind the loose stone?',
          choices: ["A written letter","A second map","An old photograph","A locked box"],
          answer: 3,
          feedback: ["A letter appears in a later chapter.","No second map is mentioned here.","A photograph appears in a later chapter.",null],
          why: 'The passage says, "they found a loose stone and a locked box hidden behind it."'
        },
        {
          id: 'rd-m15-t1-q5',
          kind: 'inference',
          prompt: 'Which event happened first: visiting the library, or climbing the lighthouse?',
          choices: ['Visiting the library happened first', 'Climbing the lighthouse happened first', 'Both events happened at the exact same time', 'Neither event is mentioned in this passage'],
          answer: 0,
          feedback: [null, 'The library visit is described before the lighthouse climb.', 'Events in this passage happen one after another, not together.', 'Both events are clearly described in this passage.'],
          why: 'The passage uses the words "first," "next," and "finally" to show the library visit happening before the lighthouse climb.'
        },
        {
          id: 'rd-m15-t1-q6',
          kind: 'word',
          prompt: "The passage uses the words 'first,' 'next,' and 'finally' to organize events. What do these words help a reader understand?",
          choices: ["The feelings each character had","The order in which events happened","The exact location of each event","The reason each event occurred"],
          answer: 1,
          feedback: ["Feelings are not the focus of these words.",null,"Location is described separately from these words.","Reasons are not the focus of these words."],
          why: "Words like 'first,' 'next,' and 'finally' are sequence words that help a reader follow the order in which events happened."
        }
      ]
    },
    {
      id: 'rd-m15-t2',
      module: 15,
      week: 30,
      kind: 'weekly',
      readAloud: false,
      title: 'From the Rival to the Shed',
      text: `A rival treasure hunter confronted the twins just as they found the locked box. Max quickly hid it in his backpack before the man could take it.

Back at home, the twins studied the box's letter dial. Lena found faint letters on an old photograph, which helped Max unlock the lid.

Inside the box was a letter from their grandfather. It explained that the true treasure was a small sailboat. The twins then ran to the shed. There, they finally found the little boat waiting for them.`,
      questions: [
        {
          id: 'rd-m15-t2-q1',
          kind: 'main',
          prompt: 'What is this passage mostly about?',
          choices: ["The twins forgetting about the box completely","The twins giving the box to the rival treasure hunter","The twins escaping a rival and finally discovering their grandfather's true gift","A new map appearing inside the shed"],
          answer: 2,
          feedback: ["The twins remain focused on the box throughout.","The twins keep the box rather than give it away.",null,"No new map appears in the shed."],
          why: 'The passage follows the twins from the confrontation with the rival to finally discovering the sailboat.'
        },
        {
          id: 'rd-m15-t2-q2',
          kind: 'detail',
          prompt: 'What did Max do when the rival treasure hunter approached?',
          choices: ["Opened the box immediately","Handed the box over right away","Dropped the box into the water","Quickly hid the box in his backpack"],
          answer: 3,
          feedback: ["The box stays locked at this point.","The box is not handed over in this passage.","Nothing is dropped into water here.",null],
          why: 'The passage says, "Max quickly hid it in his backpack before the man could take it."'
        },
        {
          id: 'rd-m15-t2-q3',
          kind: 'detail',
          prompt: 'What helped Max finally unlock the box\'s lid?',
          choices: ['Faint letters Lena found on an old photograph', 'A key the rival accidentally dropped', 'A second map hidden in the shed', 'A phone call from their grandfather'],
          answer: 0,
          feedback: [null, 'No key is dropped by the rival in this passage.', 'No second map is mentioned here.', 'No phone call is mentioned in this passage.'],
          why: 'The passage says, "Lena found faint letters on an old photograph, which helped Max unlock the lid."'
        },
        {
          id: 'rd-m15-t2-q4',
          kind: 'detail',
          prompt: 'What did the grandfather\'s letter say the true treasure was?',
          choices: ["A chest of gold coins","A small sailboat","A rare piece of jewelry","A large sum of money"],
          answer: 1,
          feedback: ["No gold coins are mentioned as the treasure.",null,"No jewelry is mentioned as the treasure.","No money is mentioned as the treasure."],
          why: 'The passage says, "the true treasure was a small sailboat."'
        },
        {
          id: 'rd-m15-t2-q5',
          kind: 'inference',
          prompt: 'What happened right after Lena found the faint letters on the photograph?',
          choices: ["The twins decided to give up the search","The rival treasure hunter suddenly returned","Max used them to unlock the lid of the box","A new map appeared inside the shed"],
          answer: 2,
          feedback: ["The twins continue the search rather than give up.","The rival does not reappear in this passage.",null,"No new map appears in this passage."],
          why: 'The passage shows this order: Lena finds the letters, and that discovery is what helps Max unlock the lid right afterward.'
        },
        {
          id: 'rd-m15-t2-q6',
          kind: 'word',
          prompt: "The passage says the twins 'finally found the little boat waiting for them.' What does the word 'finally' suggest here?",
          choices: ["The boat had already been found once before","This was actually the very first thing that happened","The boat was found by complete accident","This was the last step after a long search"],
          answer: 3,
          feedback: ["Nothing suggests the boat was found earlier.","The word suggests an ending, not a beginning.","The whole passage shows a planned search, not an accident.",null],
          why: "'Finally' signals that this was the last step after a long search, bringing the twins' journey to its end."
        }
      ]
    }
  ]
};
