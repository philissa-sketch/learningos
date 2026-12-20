// ---------------------------------------------------------------------------
// SOCIAL STUDIES PLACEMENT DIAGNOSTIC (Dec 20, 2026).
//
// Part of the full check the parent asked for on Dec 20 (see ela7.js for the
// shape: 4th -> 8th ladder, one item per grade, a named mistake on every
// wrong option).
//
// Rungs follow Georgia's sequence: 4th–5th U.S. history, 6th Latin America,
// Canada, Europe and Australia, 7th Africa and Asia, 8th Georgia studies.
// Social studies is taught in the app itself, so this is the outside check
// on the app's own lesson scores.
// ---------------------------------------------------------------------------

export const SOCIAL_STUDIES_DIAGNOSTIC = {
  id: 'diag-socialstudies-7',
  subject: 'socialStudies',
  title: 'Social Studies Placement Diagnostic',
  strands: [
    {
      id: 'history',
      label: 'History',
      items: [
        { grade: 4, skill: 'Causes of the American Revolution', prompt: 'Why were many colonists angry about taxes like the Stamp Act?',
          o: [{ t: 'They were taxed by a Parliament they could not vote for', ok: true },
              { t: 'The taxes paid for schools they did not want', m: 'Not the cause — the issue was representation' },
              { t: 'France had placed the taxes', m: 'Britain\'s Parliament passed the taxes' },
              { t: 'They did not want to pay for roads', m: 'Not the cause of the protest' }],
          re: '"No taxation without representation."' },
        { grade: 5, skill: 'The Civil Rights Movement', prompt: 'What was the main goal of the 1955–56 Montgomery Bus Boycott?',
          o: [{ t: 'To end segregated seating on city buses', ok: true },
              { t: 'To lower bus fares', m: 'Cost was not the issue' },
              { t: 'To win the right to vote', m: 'Voting rights were a separate campaign (Selma, 1965)' },
              { t: 'To build more bus routes', m: 'Missed what the boycott protested' }],
          re: 'Started after Rosa Parks\' arrest; led to the end of bus segregation in Montgomery.' },
        { grade: 6, skill: 'European exploration and its effects', prompt: 'What was one major effect of the Columbian Exchange?',
          o: [{ t: 'Crops, animals, and diseases moved between the Americas and Europe', ok: true },
              { t: 'Europe stopped trading with Asia', m: 'Trade with Asia continued' },
              { t: 'Native populations grew rapidly', m: 'Reversed — disease caused massive population loss' },
              { t: 'Only gold was exchanged', m: 'Too narrow — the exchange was far broader' }],
          re: 'Potatoes and corn went to Europe; horses, wheat — and smallpox — came to the Americas.' },
        { grade: 7, skill: 'African independence movements', prompt: 'After World War II, many African nations gained independence. From whom?',
          o: [{ t: 'European colonial powers', ok: true },
              { t: 'The United States', m: 'The U.S. was not the main colonial power in Africa' },
              { t: 'China', m: 'China was not a colonial ruler in Africa' },
              { t: 'Each other', m: 'Missed the colonial history' }],
          re: 'Britain, France, Belgium, Portugal and others ruled most of Africa until the 1950s–70s.' },
        { grade: 8, skill: 'Georgia in the Civil Rights era', prompt: 'Why was the Albany Movement (1961–62) in Georgia important?',
          o: [{ t: 'It was a large community-wide campaign against segregation that shaped later strategies', ok: true },
              { t: 'It ended all segregation in Georgia that year', m: 'Over-stated — it did not end segregation at once' },
              { t: 'It was about building railroads in Albany', m: 'Off-topic' },
              { t: 'It was a Civil War battle', m: 'Wrong era' }],
          re: 'Its lessons in organizing shaped the Birmingham campaign the next year.' }
      ]
    },
    {
      id: 'geography',
      label: 'Geography',
      items: [
        { grade: 4, skill: 'Use cardinal directions', prompt: 'On a standard map, which direction is at the top?',
          o: [{ t: 'North', ok: true },
              { t: 'South', m: 'South is at the bottom' },
              { t: 'East', m: 'East is to the right' },
              { t: 'West', m: 'West is to the left' }],
          re: 'Never Eat Soggy Waffles: N, E, S, W clockwise from the top.' },
        { grade: 5, skill: 'Latitude and longitude', prompt: 'Lines of latitude measure distance…',
          o: [{ t: 'North or south of the equator', ok: true },
              { t: 'East or west of the prime meridian', m: 'That is longitude' },
              { t: 'Above sea level', m: 'That is elevation' },
              { t: 'Between two cities', m: 'Latitude measures from the equator' }],
          re: 'Latitude = flat lines, north–south of the equator. Longitude = east–west of the prime meridian.' },
        { grade: 6, skill: 'Physical features of Europe', prompt: 'Which mountain range separates much of Europe from Asia?',
          o: [{ t: 'The Ural Mountains', ok: true },
              { t: 'The Alps', m: 'The Alps are in central Europe' },
              { t: 'The Andes', m: 'The Andes are in South America' },
              { t: 'The Himalayas', m: 'The Himalayas are in South Asia' }],
          re: 'The Urals run north–south through Russia, the usual Europe–Asia boundary.' },
        { grade: 7, skill: 'Physical features of Africa and Southwest Asia', prompt: 'The Sahel is the region just south of which desert?',
          o: [{ t: 'The Sahara', ok: true },
              { t: 'The Kalahari', m: 'The Kalahari is in southern Africa' },
              { t: 'The Gobi', m: 'The Gobi is in Asia' },
              { t: 'The Arabian Desert', m: 'That is in Southwest Asia' }],
          re: 'Sahel means "shore" — the edge of the Sahara, where desertification is a major issue.' },
        { grade: 8, skill: 'Georgia\'s geographic regions', prompt: 'Which Georgia region has the state\'s flat, sandy soil and most of its farmland?',
          o: [{ t: 'The Coastal Plain', ok: true },
              { t: 'The Blue Ridge', m: 'The Blue Ridge is mountainous' },
              { t: 'The Piedmont', m: 'The Piedmont is rolling hills with red clay' },
              { t: 'The Ridge and Valley', m: 'That is in northwest Georgia' }],
          re: 'Georgia\'s five regions: Blue Ridge, Ridge and Valley, Appalachian Plateau, Piedmont, Coastal Plain.' }
      ]
    },
    {
      id: 'civics',
      label: 'Civics & Government',
      items: [
        { grade: 4, skill: 'Branches of government', prompt: 'Which branch of the U.S. government makes laws?',
          o: [{ t: 'Legislative (Congress)', ok: true },
              { t: 'Executive (President)', m: 'The executive carries out laws' },
              { t: 'Judicial (courts)', m: 'The courts interpret laws' },
              { t: 'The military', m: 'Not a branch of government' }],
          re: 'Legislative makes, executive enforces, judicial interprets.' },
        { grade: 5, skill: 'Checks and balances', prompt: 'The President vetoes a bill passed by Congress. This is an example of…',
          o: [{ t: 'Checks and balances', ok: true },
              { t: 'Federalism', m: 'Federalism is power split between national and state governments' },
              { t: 'Popular sovereignty', m: 'That is the people as the source of power' },
              { t: 'Judicial review', m: 'That is the courts\' power' }],
          re: 'Each branch can limit the others so no one branch has too much power.' },
        { grade: 6, skill: 'Types of government', prompt: 'In which system do citizens elect representatives to make laws for them?',
          o: [{ t: 'Representative democracy', ok: true },
              { t: 'Absolute monarchy', m: 'A monarch rules without elections' },
              { t: 'Dictatorship', m: 'One ruler holds power without free elections' },
              { t: 'Direct democracy', m: 'Citizens vote on laws themselves — no representatives' }],
          re: 'Direct: people vote on laws. Representative: people elect lawmakers.' },
        { grade: 7, skill: 'Unitary, confederation, and federal systems', prompt: 'In a UNITARY system, where is most power held?',
          o: [{ t: 'In the central (national) government', ok: true },
              { t: 'In the states or provinces', m: 'That describes a confederation' },
              { t: 'Shared equally between national and state', m: 'That describes a federal system' },
              { t: 'With the military', m: 'Not a system of power distribution' }],
          re: 'Unitary = central. Federal = shared. Confederation = mostly with the members.' },
        { grade: 8, skill: 'Georgia\'s state government', prompt: 'What is Georgia\'s state legislature called?',
          o: [{ t: 'The General Assembly', ok: true },
              { t: 'Congress', m: 'Congress is the national legislature' },
              { t: 'The Supreme Court of Georgia', m: 'That is the judicial branch' },
              { t: 'The Governor\'s Cabinet', m: 'That is part of the executive' }],
          re: 'The General Assembly has two houses: the Senate and the House of Representatives.' }
      ]
    },
    {
      id: 'economics',
      label: 'Economics',
      items: [
        { grade: 4, skill: 'Goods and services', prompt: 'Which is a SERVICE?',
          o: [{ t: 'A haircut', ok: true },
              { t: 'A bicycle', m: 'A bicycle is a good — something you can touch' },
              { t: 'A loaf of bread', m: 'Bread is a good' },
              { t: 'A book', m: 'A book is a good' }],
          re: 'Goods are things. Services are work done for someone.' },
        { grade: 5, skill: 'Opportunity cost', prompt: 'You have $10 and choose a movie ticket instead of a book. What is the opportunity cost?',
          o: [{ t: 'The book you gave up', ok: true },
              { t: 'The movie ticket', m: 'That is what you chose, not what you gave up' },
              { t: 'The $10', m: 'Opportunity cost is the next-best choice, not the money' },
              { t: 'Nothing', m: 'Every choice gives something up' }],
          re: 'Opportunity cost = the next-best thing you gave up.' },
        { grade: 6, skill: 'Supply and demand', prompt: 'A new video game becomes very popular, but stores have few copies. What usually happens to its price?',
          o: [{ t: 'It rises', ok: true },
              { t: 'It falls', m: 'Reversed — scarcity with high demand pushes prices up' },
              { t: 'It stays exactly the same', m: 'Missed how supply and demand set prices' },
              { t: 'It becomes free', m: 'Not how markets work' }],
          re: 'High demand + low supply → higher price.' },
        { grade: 7, skill: 'Economic systems', prompt: 'In a COMMAND economy, who mostly decides what is produced?',
          o: [{ t: 'The government', ok: true },
              { t: 'Individual buyers and sellers', m: 'That is a market economy' },
              { t: 'Custom and tradition', m: 'That is a traditional economy' },
              { t: 'Foreign countries', m: 'Not a type of economic system' }],
          re: 'Traditional = custom. Command = government. Market = buyers and sellers. Most countries are mixed.' },
        { grade: 8, skill: 'Trade barriers', prompt: 'A country places a tax on imported cars. What is this called?',
          o: [{ t: 'A tariff', ok: true },
              { t: 'An embargo', m: 'An embargo bans trade completely' },
              { t: 'A quota', m: 'A quota limits the amount, not taxes it' },
              { t: 'A subsidy', m: 'A subsidy is money given to producers' }],
          re: 'Tariff = tax. Quota = limit. Embargo = ban.' }
      ]
    }
  ]
};
