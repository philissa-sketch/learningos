// ---------------------------------------------------------------------------
// READING & LITERATURE — MODULE 16 · TWO TEXTS, ONE TOPIC · Quarter 4,
// weeks 31-32. LAST MODULE OF THE YEAR — carries the Q4 quarterTest (2
// parts, 6 questions each), following the shape set by rd-q1-exam
// (readingM4.js), rd-q2-exam (readingM8.js), and rd-q3-exam (readingM12.js).
//
// New skill: INTEGRATING INFORMATION. Each lesson presents two short labeled
// texts, "Text A" and "Text B," on the same gardening topic, inspired by the
// real book below, so each question can draw on facts from BOTH texts
// together rather than just one.
//
// Quarter 4 cap: same shape as Q3 — 14 words a sentence, floor 6.5 (held,
// not measured), long-word cap 10%. Sentences kept short on purpose.
//
// DRAFTING NOTE: every question drafted with correct answer at index 0 and
// feedback[0] = null, then rebalanced by a separate script pass. Kind order
// fixed per lesson/test/part (main, detail, word, inference) so no kind
// goes missing.
// ---------------------------------------------------------------------------

export const READING_M16 = {
  id: 'rd-m16',
  module: 16,
  quarter: 4,
  title: 'Two Texts, One Topic',
  genre: 'nonfiction',
  skill: 'integrating information',
  khanWatch: null,
  book: {
    title: 'Gardening with Emma: Grow and Have Fun: A Kid-to-Kid Guide',
    author: 'Emma Biggs (with Steven Biggs)',
    publisher: 'Storey Publishing (Hachette Book Group)',
    ages: '8-12 (publisher)',
    verifiedOn: '2026-12-01',
    source: 'https://www.hachettebookgroup.com/titles/emma-biggs/gardening-with-emma/9781612129259/',
    note: 'The paired "Text A" / "Text B" passages below are original, written in the spirit of this real kid-to-kid gardening guide, not excerpts from it.'
  },
  lessons: [
    {
      id: 'rd-m16-01',
      module: 16,
      week: 31,
      day: 1,
      title: 'What Tomato Plants Need',
      skill: 'integrating information',
      text: `Text A: Tomato plants need at least six hours of direct sunlight every day. Without enough light, the plants grow tall and thin instead of producing fruit. They also need steady watering, especially during hot summer weeks.

Text B: Tomato plants grow best in loose, well-drained soil mixed with compost. Each plant needs about two feet of space around it. Crowded plants compete for nutrients and often grow smaller fruit.`,
      questions: [
        {
          id: 'rd-m16-01-q1',
          kind: 'main',
          prompt: 'What is the main topic shared by both Text A and Text B?',
          choices: ['What tomato plants need in order to grow well', 'How to cook a meal using fresh tomatoes', 'The history of where tomatoes first grew', 'How to build a greenhouse from scratch'],
          answer: 0,
          feedback: [null, 'Cooking is not discussed in either text.', 'Tomato history is not discussed in either text.', 'Greenhouse building is not discussed in either text.'],
          why: 'Text A focuses on sunlight and water, while Text B focuses on soil and spacing, but both describe what tomato plants need.'
        },
        {
          id: 'rd-m16-01-q2',
          kind: 'detail',
          prompt: 'According to Text A, how many hours of direct sunlight do tomato plants need each day?',
          choices: ["At least two hours","At least six hours","At least ten hours","At least one hour"],
          answer: 1,
          feedback: ["Text A gives a larger number.",null,"Text A gives a smaller number.","Text A gives a smaller number."],
          why: 'Text A says, "Tomato plants need at least six hours of direct sunlight every day."'
        },
        {
          id: 'rd-m16-01-q3',
          kind: 'word',
          prompt: "Text B describes soil that is 'well-drained.' What does this word mean?",
          choices: ["The soil has never been watered at all","The soil is completely dry at all times","Water passes through it instead of sitting in puddles","The soil is made entirely of sand"],
          answer: 2,
          feedback: ["The soil is still watered, just not left soggy.","Well-drained soil can still be watered regularly.",null,"Well-drained does not specifically mean sandy."],
          why: "'Well-drained' means water passes through the soil rather than pooling, which keeps roots from sitting in too much water."
        },
        {
          id: 'rd-m16-01-q4',
          kind: 'inference',
          prompt: 'Combining Text A and Text B, what are TWO different things a tomato plant needs to grow well?',
          choices: ["Only water is mentioned across both texts","Enough sunlight (Text A) and a greenhouse roof (Text B)","Cold temperatures (Text A) and crowded planting (Text B)","Enough sunlight (Text A) and enough space between plants (Text B)"],
          answer: 3,
          feedback: ["Both texts mention other needs beyond water alone.","No greenhouse roof is mentioned in either text.","Neither text mentions cold temperatures, and crowding is described as a problem, not a need.",null],
          why: 'Text A gives sunlight as a need, and Text B gives spacing as a separate need, so combining both texts shows two different requirements.'
        }
      ]
    },
    {
      id: 'rd-m16-02',
      module: 16,
      week: 31,
      day: 2,
      title: 'From Seed to Seedling',
      skill: 'integrating information',
      text: `Text A: Tomato seeds sprout best in warm soil, around seventy degrees. Most seeds sprout within one to two weeks if kept moist and warm indoors.

Text B: A seedling grows its first true leaves at some point. Once that happens, it is ready to be moved outside. Gardeners should also wait until nighttime temperatures stay above fifty degrees before transplanting.`,
      questions: [
        {
          id: 'rd-m16-02-q1',
          kind: 'main',
          prompt: 'What is the main topic shared by both Text A and Text B?',
          choices: ['The early stages of growing a tomato plant from seed', 'How to harvest ripe tomatoes', 'How to cook with tomato seeds', 'The different colors of tomatoes'],
          answer: 0,
          feedback: [null, 'Harvesting is not discussed in either text.', 'Cooking is not discussed in either text.', 'Color is not discussed in either text.'],
          why: 'Text A covers sprouting seeds, and Text B covers moving the young seedling outside, both early steps in growing a tomato plant.'
        },
        {
          id: 'rd-m16-02-q2',
          kind: 'detail',
          prompt: 'According to Text A, about how long do tomato seeds take to sprout?',
          choices: ["One to two days","One to two weeks","One to two months","Six hours"],
          answer: 1,
          feedback: ["Text A gives a longer time than days.",null,"Text A gives a shorter time than months.","Six hours relates to sunlight in a different text."],
          why: 'Text A says, "Most seeds sprout within one to two weeks if kept moist and warm indoors."'
        },
        {
          id: 'rd-m16-02-q3',
          kind: 'word',
          prompt: "Text B says a seedling is ready once it grows its 'first true leaves.' Based on the passage, what does this phrase likely mean?",
          choices: ["The moment the plant produces fruit","The very first day the seed was planted","A stage of growth showing the seedling is ready for its next step","The point where the plant stops growing completely"],
          answer: 2,
          feedback: ["Fruit is not mentioned in connection with this phrase.","The passage links this to being ready to move outside, not planting day.",null,"The plant is described as continuing to grow, not stopping."],
          why: "Since Text B links 'true leaves' directly to being 'ready to be moved outside,' it marks a growth stage showing readiness for the next step."
        },
        {
          id: 'rd-m16-02-q4',
          kind: 'inference',
          prompt: 'Combining Text A and Text B, what is the correct order of early steps in growing a tomato plant?',
          choices: ["Neither text describes any particular order of steps","The seedling is moved outside first, and only later does the seed sprout","Both steps always happen at the exact same time","The seed sprouts indoors first, and only later is the seedling moved outside"],
          answer: 3,
          feedback: ["Each text describes its own stage in a clear order.","A seed must sprout before it can become a seedling to move outside.","Steps in plant growth happen one after another, not together.",null],
          why: 'Text A describes the seed sprouting indoors, and Text B describes the later step of moving the seedling outside, so combining them reveals the correct order.'
        }
      ]
    },
    {
      id: 'rd-m16-03',
      module: 16,
      week: 31,
      day: 3,
      title: 'Troubles in the Tomato Patch',
      skill: 'integrating information',
      text: `Text A: Small green worms called hornworms can strip a tomato plant's leaves within days. Gardeners often pick them off by hand or attract birds that eat them.

Text B: Tomato plants can also develop a disease called blight. This disease causes dark spots on leaves. Blight spreads quickly in wet, humid weather and can kill a plant if untreated.`,
      questions: [
        {
          id: 'rd-m16-03-q1',
          kind: 'main',
          prompt: 'What is the main topic shared by both Text A and Text B?',
          choices: ['Problems that can harm a tomato plant', 'How to water a tomato plant properly', 'How tomato plants are shipped to stores', 'The best season to plant tomato seeds'],
          answer: 0,
          feedback: [null, 'Watering amounts are not the focus of either text.', 'Shipping is not discussed in either text.', 'Planting season is not discussed in either text.'],
          why: 'Text A describes hornworms, and Text B describes blight, both problems that can harm a tomato plant.'
        },
        {
          id: 'rd-m16-03-q2',
          kind: 'detail',
          prompt: 'According to Text A, what do gardeners often do about hornworms?',
          choices: ["Spray the whole garden with water","Pick them off by hand or attract birds that eat them","Remove all the leaves from the plant","Replant the entire garden from scratch"],
          answer: 1,
          feedback: ["Spraying water is not mentioned as the solution here.",null,"Removing all leaves is not mentioned.","Replanting is not mentioned in this text."],
          why: 'Text A says, "Gardeners often pick them off by hand or attract birds that eat them."'
        },
        {
          id: 'rd-m16-03-q3',
          kind: 'word',
          prompt: "Text B says blight spreads quickly in 'humid' weather. What does this word mean?",
          choices: ["Having very little rainfall at all","Being extremely cold outside","Having a lot of moisture in the air","Being completely windless"],
          answer: 2,
          feedback: ["Humid suggests more moisture, not less rainfall.","Humid describes moisture, not cold temperature.",null,"Wind is not what this word refers to."],
          why: "'Humid' describes air with a lot of moisture in it, which explains why wet, humid weather helps blight spread quickly."
        },
        {
          id: 'rd-m16-03-q4',
          kind: 'inference',
          prompt: 'Combining Text A and Text B, what can you conclude about keeping a tomato plant healthy?',
          choices: ["Tomato plants are never at risk of any harm","Only insect pests can ever harm a tomato plant","Only diseases can ever harm a tomato plant","Gardeners need to watch for both insect pests and plant diseases"],
          answer: 3,
          feedback: ["Both texts describe real risks to the plant.","Text B describes blight as a separate kind of threat.","Text A describes hornworms as a separate kind of threat.",null],
          why: 'Text A shows insect pests as one danger, and Text B shows disease as another, so together they show a gardener must watch for more than one kind of problem.'
        }
      ]
    },
    {
      id: 'rd-m16-04',
      module: 16,
      week: 32,
      day: 1,
      title: 'Knowing When to Pick',
      skill: 'integrating information',
      text: `Text A: A ripe tomato usually turns a deep, even color. It can be red, orange, or yellow. It should also feel slightly soft when gently squeezed, not hard or mushy.

Text B: Some gardeners pick tomatoes a little early, while they are still turning color. They do this to protect the fruit from pests or sudden frost. These tomatoes finish ripening indoors on a sunny windowsill.`,
      questions: [
        {
          id: 'rd-m16-04-q1',
          kind: 'main',
          prompt: 'What is the main topic shared by both Text A and Text B?',
          choices: ['How to tell when a tomato is ready to be picked', 'How to plant a brand new tomato seed', 'How to build a raised garden bed', 'The nutrition found inside a tomato'],
          answer: 0,
          feedback: [null, 'Planting seeds is not discussed in either text.', 'Garden bed building is not discussed in either text.', 'Nutrition is not discussed in either text.'],
          why: 'Text A describes signs of ripeness, and Text B describes picking early on purpose, both about deciding when to pick.'
        },
        {
          id: 'rd-m16-04-q2',
          kind: 'detail',
          prompt: 'According to Text A, how should a ripe tomato feel when gently squeezed?',
          choices: ["Completely hard all the way through","Slightly soft, not hard or mushy","Extremely mushy and wet","Cold to the touch"],
          answer: 1,
          feedback: ["Hardness is described as a sign it is not yet ripe.",null,"Mushiness is described as a sign of being overripe.","Temperature is not discussed in Text A."],
          why: 'Text A says, "It should also feel slightly soft when gently squeezed, not hard or mushy."'
        },
        {
          id: 'rd-m16-04-q3',
          kind: 'word',
          prompt: "Text B mentions protecting tomatoes from 'frost.' What does this word mean?",
          choices: ["A tool used for picking tomatoes","A type of garden pest","A thin layer of ice that forms in very cold weather","A nutrient found in healthy soil"],
          answer: 2,
          feedback: ["Frost is not a tool.","Frost is weather-related, not a pest.",null,"Frost is not a soil nutrient."],
          why: "'Frost' refers to a thin layer of ice that forms in cold weather, which can damage a tomato left outside too long."
        },
        {
          id: 'rd-m16-04-q4',
          kind: 'inference',
          prompt: 'Combining Text A and Text B, why might a gardener choose to pick a tomato before it looks fully ripe?',
          choices: ["Because picking early makes a tomato taste better immediately","Because tomatoes are never actually ripe when still on the plant","Because Text A says tomatoes should never be squeezed at all","To protect it from pests or frost, letting it finish ripening safely indoors"],
          answer: 3,
          feedback: ["Taste is not discussed in either text.","Text A clearly describes what a ripe tomato on the plant looks and feels like.","Text A describes squeezing as a normal way to check ripeness.",null],
          why: 'Text A explains what full ripeness looks like, while Text B explains that picking a little early can protect the fruit, so together they show a reasonable tradeoff gardeners make.'
        }
      ]
    },
    {
      id: 'rd-m16-05',
      module: 16,
      week: 32,
      day: 2,
      title: 'Not All Tomatoes Are Alike',
      skill: 'integrating information',
      text: `Text A: Heirloom tomatoes come from seeds passed down for generations. They often have different shapes and colors. Many people prize them for their rich, varied flavors.

Text B: Hybrid tomatoes are made by crossing two different plants. They are often picked for how well they grow, like fighting off disease or turning ripe earlier in the season.`,
      questions: [
        {
          id: 'rd-m16-05-q1',
          kind: 'main',
          prompt: 'What is the main topic shared by both Text A and Text B?',
          choices: ['Two different kinds of tomato varieties', 'How tomatoes are shipped to grocery stores', 'The exact history of the very first tomato', 'How to make tomato sauce from scratch'],
          answer: 0,
          feedback: [null, 'Shipping is not discussed in either text.', 'A full history is not covered in either text.', 'Sauce-making is not discussed in either text.'],
          why: 'Text A describes heirloom tomatoes, and Text B describes hybrid tomatoes, two different types within the same topic.'
        },
        {
          id: 'rd-m16-05-q2',
          kind: 'detail',
          prompt: 'According to Text A, why do many gardeners prize heirloom tomatoes?',
          choices: ["Because they grow the fastest of all tomatoes","For their rich, varied flavors","Because they never get any diseases","Because they are the cheapest to buy"],
          answer: 1,
          feedback: ["Growing speed is linked to hybrids in Text B, not heirlooms here.",null,"Disease resistance is linked to hybrids in Text B.","Cost is not discussed in Text A."],
          why: 'Text A says, "Many people prize them for their rich, varied flavors."'
        },
        {
          id: 'rd-m16-05-q3',
          kind: 'word',
          prompt: "Text B says hybrid tomatoes are made by 'crossing' two different plants. What does this word mean here?",
          choices: ["Removing all the seeds from a tomato","Growing two plants side by side with no connection","Combining traits from two different plant varieties","Cutting a tomato plant in half"],
          answer: 2,
          feedback: ["Seed removal is a separate process from crossing.","Crossing implies combining traits, not simply side-by-side growth.",null,"Cutting a plant in half is unrelated to this word."],
          why: "'Crossing' means combining traits from two different plant varieties to create a new one with qualities from both."
        },
        {
          id: 'rd-m16-05-q4',
          kind: 'inference',
          prompt: 'Combining Text A and Text B, how do heirloom and hybrid tomatoes mainly differ?',
          choices: ["There is no real difference between the two types at all","Heirlooms are always disease-resistant, while hybrids never are","Heirlooms are a brand new invention, while hybrids are centuries old","Heirlooms are valued for flavor and history, while hybrids are valued for growing qualities"],
          answer: 3,
          feedback: ["Each text describes a distinct set of qualities.","Disease resistance is linked to hybrids in Text B, not described this way for heirlooms.","Text A describes heirlooms as coming from old, passed-down seeds, the opposite of new.",null],
          why: 'Text A emphasizes flavor and tradition, while Text B emphasizes practical growing traits, showing the two types serve different purposes for gardeners.'
        }
      ]
    },
    {
      id: 'rd-m16-06',
      module: 16,
      week: 32,
      day: 3,
      title: 'Why Grow Your Own',
      skill: 'integrating information',
      text: `Text A: Growing tomatoes at home can save money for a family over a full growing season. A few plants alone can produce dozens of them.

Text B: Tomatoes grown at home are often picked when they are fully ripe. This gives them a fuller flavor. Tomatoes picked early and shipped long distances to stores often taste less fresh instead.`,
      questions: [
        {
          id: 'rd-m16-06-q1',
          kind: 'main',
          prompt: 'What is the main topic shared by both Text A and Text B?',
          choices: ['Reasons families might choose to grow their own tomatoes', 'How to can and preserve tomatoes for winter', 'The size of a typical commercial tomato farm', 'How tomatoes are used in different countries'],
          answer: 0,
          feedback: [null, 'Canning is not discussed in either text.', 'Farm size is not discussed in either text.', 'Country-by-country use is not discussed in either text.'],
          why: 'Text A gives a money-saving reason, and Text B gives a flavor reason, both reasons to grow tomatoes at home.'
        },
        {
          id: 'rd-m16-06-q2',
          kind: 'detail',
          prompt: 'According to Text A, how can growing tomatoes at home help a family?',
          choices: ["It guarantees a bigger house","It can save money over a full growing season","It eliminates the need for sunlight entirely","It replaces the need for a grocery store completely"],
          answer: 1,
          feedback: ["Housing is not discussed in Text A.",null,"Sunlight needs are described elsewhere as still necessary.","Text A does not claim this eliminates grocery shopping entirely."],
          why: 'Text A says, "Growing tomatoes at home can save money for a family over a full growing season."'
        },
        {
          id: 'rd-m16-06-q3',
          kind: 'word',
          prompt: "Text B says shipped tomatoes travel 'long distances.' What does this phrase suggest about when they are picked?",
          choices: ["They are grown without using any soil at all","They are always picked at the exact same time as home-grown tomatoes","They are likely picked before they are fully ripe, to survive the trip","They never actually reach a grocery store"],
          answer: 2,
          feedback: ["Soil growing methods are not discussed here.","The text contrasts shipped tomatoes with home-grown, full-ripeness ones.",null,"The text assumes shipped tomatoes do reach stores."],
          why: "Describing tomatoes traveling 'long distances' implies they are likely picked early so they can survive the trip, unlike home-grown tomatoes picked at full ripeness."
        },
        {
          id: 'rd-m16-06-q4',
          kind: 'inference',
          prompt: 'Combining Text A and Text B, what are two separate benefits of growing tomatoes at home?',
          choices: ["Only one single benefit is mentioned across both texts","Saving money (Text A) and faster shipping (Text B)","Better flavor (Text A) and saving money (Text B)","Saving money (Text A) and better flavor from full ripeness (Text B)"],
          answer: 3,
          feedback: ["Two separate benefits are described across the two texts.","Shipping is described as a drawback of store-bought tomatoes, not a benefit of home growing.","The texts assign money-saving to Text A and flavor to Text B, not the reverse.",null],
          why: 'Text A highlights saving money, and Text B highlights better flavor, so combining both texts reveals two distinct benefits of growing tomatoes at home.'
        }
      ]
    }
  ],
  tests: [
    {
      id: 'rd-m16-t1',
      module: 16,
      week: 31,
      kind: 'weekly',
      readAloud: false,
      title: 'Growing and Guarding the Plant',
      text: `Text A: Tomato seeds sprout best in warm soil. They need about one to two weeks to come up. Once seedlings grow their first true leaves, they are ready to move outside. They just need nights to stay above fifty degrees.

Text B: Even healthy young plants can face trouble. Hornworms can strip leaves within days. Gardeners often pick them off by hand. Blight is a disease that spreads in wet weather. It can damage or kill a plant if it is not treated quickly.`,
      questions: [
        {
          id: 'rd-m16-t1-q1',
          kind: 'main',
          prompt: 'What is the main topic shared by both Text A and Text B?',
          choices: ['The early growth of a tomato plant and the dangers it can face', 'How to cook with ripe tomatoes', 'The cost of buying tomato seeds', 'How tomatoes are packaged for stores'],
          answer: 0,
          feedback: [null, 'Cooking is not discussed in either text.', 'Seed cost is not discussed in either text.', 'Packaging is not discussed in either text.'],
          why: 'Text A covers early growth stages, and Text B covers threats to a young plant, both part of a tomato plant\'s early life.'
        },
        {
          id: 'rd-m16-t1-q2',
          kind: 'detail',
          prompt: 'According to Text A, when are seedlings ready to move outside?',
          choices: ["As soon as the seed is planted","Once they grow their first true leaves and nights stay above fifty degrees","Only after the plant produces fruit","After exactly one full year of growth"],
          answer: 1,
          feedback: ["Planting day is too early, before sprouting even happens.",null,"Fruit comes much later than this early stage.","A full year is far longer than described in Text A."],
          why: 'Text A says seedlings "are ready to move outside" once they grow their first true leaves, and that "they just need nights to stay above fifty degrees."'
        },
        {
          id: 'rd-m16-t1-q3',
          kind: 'detail',
          prompt: 'According to Text B, what can hornworms do to a plant within days?',
          choices: ["Turn its fruit a different color","Cause its roots to rot","Strip its leaves","Stop it from sprouting at all"],
          answer: 2,
          feedback: ["Fruit color is not discussed in connection with hornworms.","Root rot is not mentioned in Text B.",null,"Sprouting relates to Text A, not hornworms in Text B."],
          why: 'Text B says, "Hornworms can strip leaves within days."'
        },
        {
          id: 'rd-m16-t1-q4',
          kind: 'detail',
          prompt: 'According to Text B, in what kind of weather does blight spread quickly?',
          choices: ["Windy weather","Very dry weather","Extremely cold weather","Wet weather"],
          answer: 3,
          feedback: ["Wind is not linked to blight here.","Dry weather is not linked to blight here.","Cold weather is not linked to blight here.",null],
          why: 'Text B says, "Blight is a disease that spreads in wet weather. It can damage or kill a plant if it is not treated quickly."'
        },
        {
          id: 'rd-m16-t1-q5',
          kind: 'inference',
          prompt: 'Combining Text A and Text B, what must a gardener manage during a tomato plant\'s early life?',
          choices: ['Both the plant\'s growing conditions and the threats that could harm it', 'Only the weather, with no other concerns at all', 'Only pests, since disease is not a real risk', 'Nothing at all, since tomato plants grow on their own'],
          answer: 0,
          feedback: [null, 'Weather alone leaves out the pest and disease risks described in Text B.', 'Text B treats blight as a real risk alongside pests.', 'Both texts describe real needs and real risks.'],
          why: 'Text A shows what the plant needs to grow, and Text B shows what can threaten it, so together they show a gardener has more than one job to manage.'
        },
        {
          id: 'rd-m16-t1-q6',
          kind: 'word',
          prompt: "Text B says blight can damage a plant 'if it is not treated quickly.' What does this phrase suggest?",
          choices: ["Nothing can ever stop blight once it starts","Acting fast can help prevent serious damage","Blight only affects tomato seeds, not grown plants","Treating blight quickly always makes it spread faster"],
          answer: 1,
          feedback: ["The phrase implies treatment can help, not that nothing works.",null,"Text B describes blight affecting leaves on a growing plant.","The phrase suggests speed helps, not harms."],
          why: "Saying damage can happen 'if it is not treated quickly' suggests that acting fast can help prevent the worst of the damage."
        }
      ]
    },
    {
      id: 'rd-m16-t2',
      module: 16,
      week: 32,
      kind: 'weekly',
      readAloud: false,
      title: 'Picking, Varieties, and Reasons to Grow',
      text: `Text A: A ripe tomato turns a deep, even color. It also feels slightly soft, not hard or mushy. Some people pick it a little early to protect it from pests or frost. It then finishes getting ripe indoors.

Text B: Heirloom tomatoes come from seeds passed down for generations. They are prized for their rich flavor. Hybrid tomatoes are bred to grow well, like fighting off disease. Either way, tomatoes grown at home are often picked riper and tastier. Those shipped long distances to stores usually cannot compare.`,
      questions: [
        {
          id: 'rd-m16-t2-q1',
          kind: 'main',
          prompt: 'What is the main topic shared by both Text A and Text B?',
          choices: ["The exact chemistry behind a tomato's color","How to can tomatoes for the winter months","Picking tomatoes well and understanding why home-grown tomatoes can taste better","How tomato plants are shipped overseas"],
          answer: 2,
          feedback: ["Chemistry details are not discussed in either text.","Canning is not discussed in either text.",null,"Overseas shipping specifics are not discussed in either text."],
          why: 'Text A covers picking tomatoes well, and Text B covers variety and flavor, both connected to getting the best tomato.'
        },
        {
          id: 'rd-m16-t2-q2',
          kind: 'detail',
          prompt: 'According to Text A, why might a gardener pick a tomato a little early?',
          choices: ["Because it is required by law","To make it grow bigger afterward","Because early tomatoes always taste better","To protect it from pests or frost"],
          answer: 3,
          feedback: ["No law is mentioned in this text.","Size increase is not described as the reason here.","Taste is not claimed to improve from picking early.",null],
          why: 'Text A says, "Some people pick it a little early to protect it from pests or frost."'
        },
        {
          id: 'rd-m16-t2-q3',
          kind: 'detail',
          prompt: 'According to Text B, what are hybrid tomatoes often bred for?',
          choices: ['Practical qualities, like resisting disease', 'Their unusual shapes and colors only', 'Being passed down for generations', 'Growing without any sunlight at all'],
          answer: 0,
          feedback: [null, 'Unusual shapes and colors are linked to heirlooms in this text.', 'Being passed down for generations describes heirlooms, not hybrids.', 'Sunlight needs are not discussed here.'],
          why: 'Text B says, "Hybrid tomatoes are bred to grow well, like fighting off disease."'
        },
        {
          id: 'rd-m16-t2-q4',
          kind: 'detail',
          prompt: 'According to Text B, how do home-grown tomatoes compare to shipped ones?',
          choices: ["Shipped tomatoes are always picked riper","Home-grown tomatoes are often picked riper and tastier","There is no real difference between them","Home-grown tomatoes cannot be eaten fresh"],
          answer: 1,
          feedback: ["The text says the opposite about shipped tomatoes.",null,"A clear difference is described in this text.","Nothing suggests home-grown tomatoes cannot be eaten fresh."],
          why: 'Text B says, "tomatoes grown at home are often picked riper and tastier," while "those shipped long distances to stores usually cannot compare."'
        },
        {
          id: 'rd-m16-t2-q5',
          kind: 'inference',
          prompt: 'Combining Text A and Text B, what connects how a tomato is picked to how it might taste?',
          choices: ["Only hybrid tomatoes can ever taste good","Picking time has no connection to taste at all","A tomato picked at the right time and grown at home is likely to taste better","Only heirloom tomatoes can ever taste good"],
          answer: 2,
          feedback: ["Both types are described with their own strengths, not one being the only good option.","Both texts connect picking choices to the final quality of the tomato.",null,"Both types are described with their own strengths, not one being the only good option."],
          why: 'Text A shows that careful, well-timed picking matters, and Text B shows home-grown tomatoes are often tastier, so together they connect picking choices to flavor.'
        },
        {
          id: 'rd-m16-t2-q6',
          kind: 'word',
          prompt: "Text B says tomatoes are 'prized' for their flavor. What does this word mean?",
          choices: ["Sold at a very low price","Disliked by most people","Ignored completely by gardeners","Valued highly by people"],
          answer: 3,
          feedback: ["Price is not what this word refers to.","Prized means the opposite of disliked.","Prized suggests attention, not being ignored.",null],
          why: "'Prized' means valued highly, which fits gardeners specifically seeking out heirloom tomatoes for their flavor."
        }
      ]
    }
  ],
  quarterTest: {
    id: 'rd-q4-exam',
    quarter: 4,
    kind: 'quarter',
    readAloud: false,
    parts: [
      {
        id: 'rd-q4-exam-p1',
        title: 'A Whole Season of Tomatoes',
        text: `Text A: A tomato's journey starts with a seed sprouting in warm soil. This happens within one to two weeks. Once the seedling grows its first true leaves and nights stay warm enough, it is ready for the next step. It moves outside into loose, well-drained soil with room to grow. From there, it needs steady sunlight and water through the whole summer.

Text B: Along the way, a tomato plant can face real trouble. Hornworms can strip its leaves within days. Blight can spread quickly in wet weather, damaging or even killing an untreated plant. Careful gardeners stay alert all season. They check their plants often, watching for both pests and the first signs of disease.`,
        questions: [
          {
            id: 'rd-q4-exam-p1-q1',
            kind: 'main',
            prompt: 'What is the main topic shared by both Text A and Text B?',
            choices: ['The stages of growing a tomato plant and the risks along the way', 'How to cook a meal using fresh tomatoes', 'The history of the first tomato ever grown', 'How tomatoes are sold at a farmers market'],
            answer: 0,
            feedback: [null, 'Cooking is not discussed in either text.', 'Tomato history is not discussed in either text.', 'Market selling is not discussed in either text.'],
            why: 'Text A follows the plant\'s growth stages, and Text B follows the risks it can face, together covering a full growing season.'
          },
          {
            id: 'rd-q4-exam-p1-q2',
            kind: 'detail',
            prompt: 'According to Text A, what kind of soil does a tomato seedling move into outside?',
            choices: ["Soil packed tightly with no space at all","Loose, well-drained soil with room to grow","Soil kept completely dry at all times","Soil made entirely of sand with no compost"],
            answer: 1,
            feedback: ["Tight, crowded soil is the opposite of what Text A describes.",null,"The plant still needs regular watering, not dryness.","Text A does not limit the soil to sand alone."],
            why: 'Text A says, "It moves outside into loose, well-drained soil with room to grow."'
          },
          {
            id: 'rd-q4-exam-p1-q3',
            kind: 'detail',
            prompt: 'According to Text B, what should careful gardeners watch for?',
            choices: ["Only how tall the plant has grown","Only the color of the soil","Both pests and the first signs of disease","Only how many flowers have bloomed"],
            answer: 2,
            feedback: ["Height alone is not the focus of Text B.","Soil color is not mentioned as something to watch for here.",null,"Flowers are not mentioned in Text B."],
            why: 'Text B says, "They check their plants often, watching for both pests and the first signs of disease."'
          },
          {
            id: 'rd-q4-exam-p1-q4',
            kind: 'word',
            prompt: "Text A says the plant needs 'steady' sunlight and water through the summer. What does the word 'steady' suggest?",
            choices: ["Completely unnecessary after the first week","Happening only once at the very start","Decreasing a little bit every single day","Consistent and ongoing, not occasional"],
            answer: 3,
            feedback: ["The text treats this need as ongoing, not temporary.","Steady suggests the opposite of a one-time event.","Nothing suggests a steady decrease over time.",null],
            why: "'Steady' suggests something consistent and ongoing, which is why sunlight and water are described as needed through the whole summer, not just once."
          },
          {
            id: 'rd-q4-exam-p1-q5',
            kind: 'inference',
            prompt: 'Combining Text A and Text B, what must a gardener balance across a full growing season?',
            choices: ['Meeting the plant\'s growing needs while also watching for pests and disease', 'Only worrying about sunlight, since nothing else matters', 'Only worrying about pests, since the plant needs nothing else', 'Nothing at all, since tomato plants need no care'],
            answer: 0,
            feedback: [null, 'Text B shows real risks beyond sunlight alone.', 'Text A shows real needs beyond pest-watching alone.', 'Both texts show real care is needed throughout the season.'],
            why: 'Text A shows what the plant needs to grow well, and Text B shows what can threaten it, so together they reveal a gardener\'s two ongoing jobs across the season.'
          },
          {
            id: 'rd-q4-exam-p1-q6',
            kind: 'detail',
            prompt: 'According to Text A, about how long does it take for a tomato seed to sprout?',
            choices: ["One to two days","One to two weeks","One to two months","Six months"],
            answer: 1,
            feedback: ["Text A gives a longer time than days.",null,"Text A gives a shorter time than months.","Six months is far longer than described in Text A."],
            why: 'Text A says, "This happens within one to two weeks," referring to the seed sprouting in warm soil.'
          }
        ]
      },
      {
        id: 'rd-q4-exam-p2',
        title: 'Picking the Best Tomato',
        text: `Text A: A ripe tomato shows a deep, even color. It also feels slightly soft, not hard or mushy. Many people pick it a little early, before full color. They do this to protect it from pests or a sudden frost. It then finishes turning ripe in a sunny spot indoors.

Text B: Heirloom tomatoes are grown from seeds passed down for generations. They are often prized for their different shapes and rich flavor. Hybrid tomatoes are bred to grow well, like fighting off disease or turning ripe earlier. Either kind, tomatoes grown at home and picked at the right time are often tastier. Those shipped long distances to stores usually cannot compare.`,
        questions: [
          {
            id: 'rd-q4-exam-p2-q1',
            kind: 'main',
            prompt: 'What is the main topic shared by both Text A and Text B?',
            choices: ["How tomato sauce is made in factories","The exact temperature needed to grow a tomato seed","How to pick tomatoes well and why home-grown varieties can taste better","The number of tomatoes grown in the world each year"],
            answer: 2,
            feedback: ["Factory sauce-making is not discussed in either text.","Sprouting temperature belongs to an earlier part of the growing process, not this topic.",null,"World totals are not discussed in either text."],
            why: 'Text A covers picking tomatoes at the right time, and Text B covers variety and flavor, both tied to getting the best tomato.'
          },
          {
            id: 'rd-q4-exam-p2-q2',
            kind: 'detail',
            prompt: 'According to Text A, why might a gardener pick a tomato before it reaches full color?',
            choices: ["Because it is required every single time","Because early tomatoes are always sweeter","Because full-color tomatoes cannot be eaten","To protect it from pests or a sudden frost"],
            answer: 3,
            feedback: ["No requirement like this is described in the text.","Sweetness is not claimed to improve from early picking.","Full-color tomatoes are described as the usual sign of ripeness, not inedible.",null],
            why: 'Text A says gardeners do this "to protect it from pests or a sudden frost."'
          },
          {
            id: 'rd-q4-exam-p2-q3',
            kind: 'detail',
            prompt: 'According to Text B, what are heirloom tomatoes often prized for?',
            choices: ['Their different shapes and rich flavor', 'Their resistance to disease', 'Their ability to ripen earlier than other types', 'Their extremely low price at stores'],
            answer: 0,
            feedback: [null, 'Disease resistance is linked to hybrids in this text.', 'Earlier ripening is linked to hybrids in this text.', 'Price is not discussed in this text.'],
            why: 'Text B says, "They are often prized for their different shapes and rich flavor," referring to heirloom tomatoes.'
          },
          {
            id: 'rd-q4-exam-p2-q4',
            kind: 'word',
            prompt: "Text B says tomatoes shipped 'long distances' are often less tasty. What does this phrase suggest about when they were picked?",
            choices: ["They were picked at the exact same time as home-grown tomatoes","They were likely picked early to survive the long trip","They were never picked at all before reaching the store","They were grown without any care at all"],
            answer: 1,
            feedback: ["The text contrasts shipped tomatoes with tomatoes \"picked at the right time\" at home.",null,"The text implies shipped tomatoes reach stores somehow, so they were picked.","Care in growing is not the focus of this contrast."],
            why: "Suggesting they travel 'long distances' implies they were likely picked early so they could survive the trip, unlike home-grown tomatoes picked at the right moment."
          },
          {
            id: 'rd-q4-exam-p2-q5',
            kind: 'inference',
            prompt: 'Combining Text A and Text B, what two separate factors can affect how good a tomato tastes?',
            choices: ["Only its price at the store matters, nothing else","Only its color matters, nothing else","When it is picked (Text A) and where it is grown and its variety (Text B)","Nothing described in either text affects taste at all"],
            answer: 2,
            feedback: ["Price is not discussed as a factor in either text.","Color is one detail, but both texts describe more than just color.",null,"Both texts clearly connect their topics to the final taste of the tomato."],
            why: 'Text A shows timing of picking matters, and Text B shows variety and home-growing matter, so together they reveal two separate factors behind a good-tasting tomato.'
          },
          {
            id: 'rd-q4-exam-p2-q6',
            kind: 'detail',
            prompt: 'According to Text B, what are hybrid tomatoes bred for?',
            choices: ["Having no flavor at all","Different shapes passed down for generations","Being grown only in greenhouses","Growing well, like fighting off disease or turning ripe earlier"],
            answer: 3,
            feedback: ["The text does not claim hybrids have no flavor.","Different shapes passed down for generations describes heirlooms, not hybrids.","Greenhouse-only growing is not mentioned in this text.",null],
            why: 'Text B says, "Hybrid tomatoes are bred to grow well, like fighting off disease or turning ripe earlier."'
          }
        ]
      }
    ]
  }
};
