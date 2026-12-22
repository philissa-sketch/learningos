// ---------------------------------------------------------------------------
// THE TWICE-A-WEEK MAP AND MONEY QUESTION (Dec 21, 2026).
//
// A placement check found economics and geography below the rest of social
// studies. The world history course does not teach either one, so nothing
// in the week did. The parent chose ("Build
// both", Dec 21) one short question in Morning Meeting on Tuesdays and
// Thursdays. One question, four choices, and the reason shown after he
// answers, so a wrong pick still teaches the idea.
//
// The question for a day is fixed by the date (the Nth Tuesday/Thursday since
// `startDate`), so both computers show the same one. After the last question
// the list starts again from the top.
// ---------------------------------------------------------------------------

export const MORNING_QUESTIONS = {
  title: 'Map & money question',
  days: [2, 4],
  startDate: '2026-12-29',
  items: [
    { id: 'mq-01', topic: 'Geography', q: 'Which line divides Earth into the Northern and Southern Hemispheres?', choices: ['Prime Meridian', 'Equator', 'Tropic of Cancer', 'International Date Line'], answer: 1, why: 'The Equator is 0° latitude. Everything north of it is the Northern Hemisphere.' },
    { id: 'mq-02', topic: 'Economics', q: 'When many people want a product but there is very little of it, the price usually…', choices: ['goes up', 'goes down', 'stays the same', 'becomes free'], answer: 0, why: 'High demand plus low supply pushes prices up. That is the law of supply and demand.' },
    { id: 'mq-03', topic: 'Geography', q: 'Lines of latitude measure distance…', choices: ['east or west of the Prime Meridian', 'north or south of the Equator', 'above sea level', 'between two cities'], answer: 1, why: 'Latitude = north/south of the Equator. Longitude = east/west of the Prime Meridian.' },
    { id: 'mq-04', topic: 'Economics', q: 'You pick soccer camp instead of guitar lessons. Guitar lessons are your…', choices: ['profit', 'opportunity cost', 'tax', 'budget'], answer: 1, why: 'Opportunity cost is the next-best thing you give up when you make a choice.' },
    { id: 'mq-05', topic: 'Geography', q: 'Georgia is in which region of the United States?', choices: ['Northeast', 'Midwest', 'Southeast', 'Southwest'], answer: 2, why: 'Georgia is in the Southeast, along with Florida, Alabama and the Carolinas.' },
    { id: 'mq-06', topic: 'Economics', q: 'Which is a GOOD, not a service?', choices: ['a haircut', 'a bicycle', 'a doctor visit', 'a car wash'], answer: 1, why: 'Goods are things you can touch and keep. Services are work someone does for you.' },
    { id: 'mq-07', topic: 'Geography', q: 'Which is the largest ocean?', choices: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], answer: 3, why: 'The Pacific is the largest. It covers about a third of Earth\'s surface.' },
    { id: 'mq-08', topic: 'Economics', q: 'Money a business has left after paying all its costs is called…', choices: ['revenue', 'profit', 'interest', 'a loan'], answer: 1, why: 'Profit = money coming in (revenue) minus costs.' },
    { id: 'mq-09', topic: 'Geography', q: 'On most maps, which direction is at the top?', choices: ['South', 'East', 'North', 'West'], answer: 2, why: 'Most maps put north at the top. The compass rose confirms it.' },
    { id: 'mq-10', topic: 'Economics', q: 'Something is SCARCE when…', choices: ['it is free', 'there is not enough of it for everyone who wants it', 'nobody wants it', 'the government makes it'], answer: 1, why: 'Scarcity means wants are bigger than the supply. It is why we have to make choices.' },
    { id: 'mq-11', topic: 'Geography', q: 'Which continent is Egypt in?', choices: ['Asia', 'Europe', 'Africa', 'South America'], answer: 2, why: 'Egypt is in the northeast corner of Africa, on the Nile River.' },
    { id: 'mq-12', topic: 'Economics', q: 'You earn $40 and spend $25. If you save the rest, how much do you save?', choices: ['$10', '$15', '$25', '$65'], answer: 1, why: '$40 − $25 = $15. Income minus spending is what is left to save.' },
    { id: 'mq-13', topic: 'Geography', q: 'A map scale says 1 inch = 50 miles. Two cities are 3 inches apart. How far apart are they?', choices: ['53 miles', '100 miles', '150 miles', '500 miles'], answer: 2, why: '3 × 50 = 150 miles. The scale turns map distance into real distance.' },
    { id: 'mq-14', topic: 'Economics', q: 'A bank pays you extra money for keeping your savings there. That extra money is…', choices: ['interest', 'a fee', 'a tax', 'a fine'], answer: 0, why: 'Interest is what the bank pays you to use your money. When you borrow, you pay interest instead.' },
    { id: 'mq-15', topic: 'Geography', q: 'Which river forms most of the border between Georgia and South Carolina?', choices: ['Chattahoochee', 'Savannah', 'Altamaha', 'Flint'], answer: 1, why: 'The Savannah River runs along the border and reaches the Atlantic at the city of Savannah.' },
    { id: 'mq-16', topic: 'Economics', q: 'Trading goods directly for other goods, with no money, is called…', choices: ['barter', 'credit', 'import', 'auction'], answer: 0, why: 'Barter is a direct trade. Money made trade easier because both sides no longer need to want each other\'s goods.' },
    { id: 'mq-17', topic: 'Geography', q: 'Atlanta sits at about 34° N, 84° W. What does the W tell you?', choices: ['It is west of the Prime Meridian', 'It is in winter', 'It is west of the Mississippi', 'It is west of the Equator'], answer: 0, why: 'W means west longitude: west of the Prime Meridian, which runs through Greenwich, England.' },
    { id: 'mq-18', topic: 'Economics', q: 'Goods a country BUYS from other countries are called…', choices: ['exports', 'imports', 'tariffs', 'taxes'], answer: 1, why: 'Imports come in. Exports go out. A tariff is a tax on imports.' },
    { id: 'mq-19', topic: 'Geography', q: 'Which mountain range runs through north Georgia?', choices: ['Rocky Mountains', 'Appalachian Mountains', 'Andes', 'Sierra Nevada'], answer: 1, why: 'The Appalachians run from Alabama and north Georgia up to Canada.' },
    { id: 'mq-20', topic: 'Economics', q: 'A plan for how you will spend and save money is a…', choices: ['budget', 'receipt', 'loan', 'stock'], answer: 0, why: 'A budget lists income and planned spending, so you decide before the money is gone.' },
    { id: 'mq-21', topic: 'Geography', q: 'What is a peninsula?', choices: ['Land with water on all sides', 'Land with water on three sides', 'A deep valley', 'A high flat area'], answer: 1, why: 'A peninsula has water on three sides. Florida is one. An island has water on all sides.' },
    { id: 'mq-22', topic: 'Economics', q: 'Workers, machines, land and money used to make goods are called…', choices: ['factors of production', 'consumers', 'profits', 'taxes'], answer: 0, why: 'Land, labor, capital and entrepreneurship are the factors of production.' },
    { id: 'mq-23', topic: 'Geography', q: 'Which is the largest continent by area?', choices: ['Africa', 'North America', 'Asia', 'Antarctica'], answer: 2, why: 'Asia is the largest, and it also has the most people.' },
    { id: 'mq-24', topic: 'Economics', q: 'A person who BUYS and uses goods and services is a…', choices: ['producer', 'consumer', 'supplier', 'manufacturer'], answer: 1, why: 'Consumers buy and use. Producers make and sell.' },
    { id: 'mq-25', topic: 'Geography', q: 'Why are many big cities built next to rivers or coasts?', choices: ['Water was easy to defend', 'Water gave transport, trade and drinking water', 'Land there was cheaper', 'Rivers are always flat'], answer: 1, why: 'Before trains and trucks, boats moved goods. Water also meant drinking water and farming.' },
    { id: 'mq-26', topic: 'Economics', q: 'When prices of most things rise over time, money buys less. This is…', choices: ['inflation', 'profit', 'saving', 'trade'], answer: 0, why: 'Inflation means each dollar buys a little less than it did before.' },
    { id: 'mq-27', topic: 'Geography', q: 'The Sahara Desert is in…', choices: ['northern Africa', 'South America', 'Australia', 'Asia'], answer: 0, why: 'The Sahara covers most of northern Africa. It is the largest hot desert in the world.' },
    { id: 'mq-28', topic: 'Economics', q: 'Money the government collects from people and businesses is…', choices: ['interest', 'tax', 'profit', 'wages'], answer: 1, why: 'Taxes pay for roads, schools, the military and other public services.' },
    { id: 'mq-29', topic: 'Geography', q: 'A map that shows mountains, plains and rivers is a…', choices: ['political map', 'physical map', 'road map', 'population map'], answer: 1, why: 'Physical maps show land features. Political maps show borders, countries and cities.' },
    { id: 'mq-30', topic: 'Economics', q: 'In a market economy, who mostly decides what gets made?', choices: ['The government alone', 'Buyers and sellers', 'Tradition', 'The army'], answer: 1, why: 'In a market economy, businesses make what people choose to buy.' },
    { id: 'mq-31', topic: 'Geography', q: 'Which country is directly north of the United States?', choices: ['Mexico', 'Canada', 'Cuba', 'Greenland'], answer: 1, why: 'Canada shares the longest land border in the world with the U.S.' },
    { id: 'mq-32', topic: 'Economics', q: 'A store sells a $20 shirt at 25% off. What is the sale price?', choices: ['$5', '$15', '$18', '$25'], answer: 1, why: '25% of $20 is $5. $20 − $5 = $15.' },
    { id: 'mq-33', topic: 'Geography', q: 'The Amazon rainforest is mostly in which country?', choices: ['Brazil', 'Mexico', 'Egypt', 'India'], answer: 0, why: 'About 60% of the Amazon is in Brazil, in South America.' },
    { id: 'mq-34', topic: 'Economics', q: 'Your $100 earns 5% interest in a year. How much interest is that?', choices: ['$0.50', '$5', '$50', '$105'], answer: 1, why: '5% of $100 is $5. After a year you would have $105.' },
    { id: 'mq-35', topic: 'Geography', q: 'What is the capital of Georgia?', choices: ['Savannah', 'Macon', 'Atlanta', 'Augusta'], answer: 2, why: 'Atlanta has been Georgia\'s capital since 1868.' },
    { id: 'mq-36', topic: 'Economics', q: 'When a country makes what it is best at and trades for the rest, it is using…', choices: ['specialization', 'scarcity', 'inflation', 'barter'], answer: 0, why: 'Specializing lets each side make more of what it does well, then trade.' },
    { id: 'mq-37', topic: 'Geography', q: 'Which two oceans does the Panama Canal connect?', choices: ['Atlantic and Pacific', 'Pacific and Indian', 'Atlantic and Arctic', 'Indian and Southern'], answer: 0, why: 'The canal lets ships cross Panama instead of sailing around South America.' },
    { id: 'mq-38', topic: 'Economics', q: 'Borrowing money with a credit card means you…', choices: ['never pay it back', 'pay it back later, often with interest', 'get free money', 'pay with your savings'], answer: 1, why: 'Credit is a loan. If you don\'t pay the full bill on time, you pay interest.' },
    { id: 'mq-39', topic: 'Geography', q: 'Which line is at 0° longitude?', choices: ['Equator', 'Prime Meridian', 'Arctic Circle', 'Tropic of Capricorn'], answer: 1, why: 'The Prime Meridian is 0° longitude. It runs through Greenwich, England.' },
    { id: 'mq-40', topic: 'Economics', q: 'A company sells part-ownership of itself. Each piece is called a…', choices: ['bond', 'share of stock', 'loan', 'receipt'], answer: 1, why: 'A share of stock is a small piece of a company. If the company grows, the share can be worth more.' },
    { id: 'mq-41', topic: 'Geography', q: 'Moving from one place to live in another is called…', choices: ['migration', 'erosion', 'irrigation', 'navigation'], answer: 0, why: 'Migration is people moving to live somewhere new, like the Great Migration from the South to northern cities.' },
    { id: 'mq-42', topic: 'Economics', q: 'Which is an example of a natural resource?', choices: ['a factory', 'a computer', 'timber from a forest', 'a teacher'], answer: 2, why: 'Natural resources come from nature: water, soil, trees, oil, minerals.' },
    { id: 'mq-43', topic: 'Geography', q: 'Which body of water borders Georgia\'s coast?', choices: ['Gulf of Mexico', 'Atlantic Ocean', 'Pacific Ocean', 'Lake Michigan'], answer: 1, why: 'Georgia\'s coast, with Savannah and the Golden Isles, is on the Atlantic Ocean.' },
    { id: 'mq-44', topic: 'Economics', q: 'If a new phone comes out and fewer people want the old model, the old model\'s price will most likely…', choices: ['rise', 'fall', 'stay the same', 'double'], answer: 1, why: 'Lower demand with the same supply pushes the price down.' }
  ]
};
