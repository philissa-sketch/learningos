// Sources checked (2026-12-16) — exam law: IRC, forms and publications as amended
// through Dec 31, 2025; questions relate to calendar year 2025 unless stated.
//   PSI SEE Candidate Information Bulletin (rev. Oct 9, 2026): https://test-takers.psigov.us/api/content/bulletin/12238
//   Pub 542, Corporations: https://www.irs.gov/publications/p542
//   Instructions for Form 1120 (2025): https://www.irs.gov/instructions/i1120
//   Instructions for Form 2220 (corporate estimated tax): https://www.irs.gov/instructions/i2220
//   Instructions for Form 1120-W: https://www.irs.gov/forms-pubs/about-form-1120-w
// Rules used here are statutory and unchanged for 2025 (21% flat rate; DRD 50/65/100%;
// charitable limit 10% of taxable income for 2025 — the 1% floor added by P.L. 119-21
// starts with tax years beginning after 2025).
// Every figure in a scenario is made up. No real names.

export const lesson = {
  id: 'ea2-corporations',
  title: 'EA Part 2: C corporations',
  subject: 'tax',
  part: 'ea2',
  stage: 'file',
  order: 3,
  summary:
    'Review notes and exam-style questions on C corporation filing and estimated tax, earnings and profits and distributions, special deductions, redemptions and liquidations, the accumulated earnings tax, forming a corporation under §351, controlled groups and closely held corporations.',
  terms: [],
  sections: [
    {
      heading: 'Filing, rate and estimated tax',
      text:
        "- Form 1120; flat 21% rate (including personal service corporations).\n- Calendar-year return due April 15 (15th day of the 4th month); Form 7004 extends filing 6 months, not payment.\n- Estimated tax required if expected tax is $500 or more; installments on the 15th day of the 4th, 6th, 9th and 12th months. Safe harbor: 100% of current-year tax or of the prior year's tax (prior-year method only if the prior year was 12 months with a positive tax; a \"large corporation\" — $1 million+ taxable income in any of the 3 prior years — may use it only for the first installment). Penalty on Form 2220.\n- Capital losses: deductible only against capital gains; carry back 3 years and forward 5 as short-term.\n- Corporate AMT (CAMT) applies only to corporations with average annual adjusted financial statement income over $1 billion; the minimum tax credit for CAMT paid can offset regular tax in later years (Form 8827)."
    },
    {
      heading: 'Distributions and E&P',
      text:
        "- A distribution is a dividend to the extent of current E&P, then accumulated E&P; the rest is a nontaxable return of stock basis; any excess is capital gain.\n- Distributing appreciated property: the corporation recognizes gain as if sold (§311(b)); losses are not recognized. The shareholder's amount and basis = FMV.\n- Dividends-received deduction: 50% (owns less than 20%), 65% (20% or more), 100% (affiliated, 80%+). Limited to the same percentage of taxable income unless the full DRD creates or increases an NOL.\n- Charitable contributions: limited to 10% of taxable income (figured without the DRD, NOL carryback, capital loss carryback, and the contributions themselves); excess carries forward 5 years. An accrual-basis corporation may deduct a gift authorized by the board during the year and paid by the 15th day of the 4th month after year end."
    },
    {
      heading: 'Redemptions, liquidations, AET',
      text:
        "- Redemption = exchange (capital gain/loss) if it meets §302(b): not essentially equivalent to a dividend; substantially disproportionate (after: less than 50% of voting stock and less than 80% of the shareholder's prior percentage); complete termination; or partial liquidation (noncorporate shareholder). Otherwise a dividend. Family attribution (§318) applies.\n- Complete liquidation: corporation recognizes gain or loss as if it sold its assets at FMV (§336); shareholders have capital gain or loss (§331). A parent owning 80% or more of a subsidiary recognizes nothing (§332).\n- Accumulated earnings tax: 20% of accumulated taxable income when earnings are kept beyond reasonable business needs to avoid shareholder tax. Minimum credit $250,000; $150,000 for personal service corporations (health, law, engineering, architecture, accounting, actuarial science, performing arts, consulting). Assessed by the IRS, not self-reported."
    },
    {
      heading: 'Forming a corporation (§351) and groups',
      text:
        "- No gain or loss when property is transferred solely for stock and the transferors control 80% or more immediately after.\n- Boot (cash or other property): gain recognized up to the boot received; never a loss.\n- Liabilities assumed are not boot, but if they exceed the transferor's total basis, the excess is gain (§357(c)).\n- Services are not property: stock received for services is ordinary income, and a person who transfers only services is not counted for the 80% control test.\n- Shareholder's stock basis = basis of property transferred + gain recognized − boot received − liabilities assumed. Corporation's basis = transferor's basis + gain the transferor recognized.\n- Controlled groups (parent-subsidiary 80%; brother-sister: 5 or fewer persons owning more than 50% with identical ownership) share certain limits (e.g., §179 dollar limit, AET credit) and aggregate gross receipts tests.\n- Closely held corporation (more than 50% owned by 5 or fewer individuals in the last half of the year): at-risk rules apply; passive losses may offset net active income but not portfolio income."
    }
  ],
  resources: [
    { label: 'Pub 542, Corporations', url: 'https://www.irs.gov/publications/p542' },
    { label: 'Instructions for Form 1120', url: 'https://www.irs.gov/instructions/i1120' },
    { label: 'Instructions for Form 2220', url: 'https://www.irs.gov/instructions/i2220' },
    { label: 'Pub 550, Investment Income and Expenses (distributions)', url: 'https://www.irs.gov/publications/p550' }
  ],
  practice: [
    {
      id: 'ea2-corporations-p1',
      prompt:
        'A C corporation has current E&P of $30,000 and no accumulated E&P. It distributes $50,000 to its sole shareholder, whose stock basis is $15,000. How is the distribution treated?',
      correct: '$30,000 dividend, $15,000 return of basis, $5,000 capital gain',
      explanation: '§301(c) (Pub 542): dividend to the extent of E&P; then nontaxable return of basis; any excess is gain from the sale of property.',
      distractors: [
        { text: '$50,000 dividend', feedback: 'Only the part covered by E&P is a dividend.' },
        { text: '$30,000 dividend and $20,000 return of basis', feedback: 'Return of basis is limited to the $15,000 basis; the excess is capital gain.' },
        { text: '$35,000 capital gain', feedback: 'The E&P portion is a dividend, not capital gain.' }
      ]
    },
    {
      id: 'ea2-corporations-p2',
      prompt:
        'A C corporation owns 30% of another domestic corporation and receives $100,000 of dividends from it. The taxable income limit does not apply. What is the dividends-received deduction?',
      correct: '$65,000',
      explanation: '§243 (Form 1120 Schedule C instructions): 65% for dividends from a 20%-or-more-owned corporation.',
      distractors: [
        { text: '$50,000', feedback: '50% applies when the corporation owns less than 20%.' },
        { text: '$100,000', feedback: '100% applies to affiliated (80%+) corporations and certain small business investment companies.' },
        { text: '$30,000', feedback: 'The DRD percentage does not equal the ownership percentage.' }
      ]
    },
    {
      id: 'ea2-corporations-p3',
      prompt:
        'Two individuals transfer property to a new corporation solely for all of its stock. One transfers land with a built-in gain of $40,000. How much gain is recognized?',
      correct: 'None',
      explanation: '§351: transferors who together control at least 80% immediately after the exchange recognize no gain or loss when they receive only stock.',
      distractors: [
        { text: '$40,000', feedback: 'The §351 conditions are met, so the gain is deferred in the stock\'s basis.' },
        { text: '$20,000, half the gain', feedback: 'There is no partial recognition without boot.' },
        { text: 'The gain is recognized by the corporation', feedback: 'A corporation never recognizes gain on issuing its own stock (§1032).' }
      ]
    },
    {
      id: 'ea2-corporations-p4',
      prompt: 'A corporation must make estimated tax payments if it expects its tax for the year to be…',
      correct: '$500 or more',
      explanation: '§6655 and Form 1120-W instructions: estimated tax is required if the corporation expects its tax to be $500 or more.',
      distractors: [
        { text: '$1,000 or more', feedback: '$1,000 is the threshold for individuals, not corporations.' },
        { text: 'Any amount at all', feedback: 'There is a $500 threshold.' },
        { text: '$1 million or more', feedback: '$1 million taxable income defines a "large corporation" for the safe-harbor rule, not the filing threshold.' }
      ]
    }
  ],
  check: [
    {
      id: 'ea2-corporations-c1',
      prompt:
        'A C corporation with ample E&P distributes land (adjusted basis $10,000, FMV $40,000) to a shareholder. What are the results?',
      correct: 'Corporation recognizes $30,000 gain; shareholder has a $40,000 dividend and a $40,000 basis in the land',
      explanation: '§311(b) requires gain on distributed appreciated property; §301(b) and (d) use FMV for the shareholder\'s amount and basis (Pub 542).',
      distractors: [
        { text: 'No gain to the corporation; the shareholder has a $10,000 dividend', feedback: 'Appreciated property distributions trigger corporate gain, and the shareholder uses FMV.' },
        { text: 'Corporation recognizes $30,000 gain; shareholder\'s basis is $10,000', feedback: 'The shareholder\'s basis is FMV, $40,000.' },
        { text: 'Shareholder has a $30,000 dividend, the gain only', feedback: 'The dividend is the full FMV of the property (given ample E&P).' }
      ]
    },
    {
      id: 'ea2-corporations-c2',
      prompt: 'A C corporation has a $12,000 net capital loss in 2025 and no capital gains. What can it do with the loss?',
      correct: 'Carry it back 3 years and forward 5 years against capital gains only',
      explanation: '§§1211(a), 1212(a) (Pub 542): corporations deduct capital losses only against capital gains; no $3,000 allowance against ordinary income.',
      distractors: [
        { text: 'Deduct $3,000 against ordinary income and carry the rest forward', feedback: 'The $3,000 allowance is for individuals only.' },
        { text: 'Deduct all $12,000 against ordinary income', feedback: 'Corporate capital losses cannot offset ordinary income.' },
        { text: 'Carry it forward indefinitely', feedback: 'Indefinite carryforward is the individual rule. Corporations: back 3, forward 5.' }
      ]
    },
    {
      id: 'ea2-corporations-c3',
      prompt:
        'For 2025, a C corporation\'s taxable income before the charitable deduction (and before any DRD, NOL or capital loss carrybacks) is $200,000. It gave $25,000 to qualified charities. How much is deductible in 2025?',
      correct: '$20,000, with $5,000 carried forward up to 5 years',
      explanation: '§170(b)(2) (Pub 542): limited to 10% of taxable income for 2025. The 1% floor added by P.L. 119-21 does not apply until tax years beginning after 2025.',
      distractors: [
        { text: '$25,000', feedback: 'Corporate charitable deductions are limited to 10% of taxable income.' },
        { text: '$50,000, because the limit is 25%', feedback: 'The 25% limit was a temporary 2020–2021 rule for cash contributions.' },
        { text: '$20,000, and the excess is lost', feedback: 'The excess carries forward 5 years.' }
      ]
    },
    {
      id: 'ea2-corporations-c4',
      prompt:
        'In a §351 exchange, a transferor gives property (basis $50,000, FMV $80,000) and receives stock worth $70,000 plus $10,000 cash. What gain is recognized, and what is the stock basis?',
      correct: '$10,000 gain; stock basis $50,000',
      explanation: '§351(b): gain recognized is the lesser of realized gain ($30,000) or boot ($10,000). §358 basis: $50,000 + $10,000 gain − $10,000 boot = $50,000.',
      distractors: [
        { text: '$30,000 gain; stock basis $70,000', feedback: 'Only gain up to the boot is recognized.' },
        { text: 'No gain; stock basis $40,000', feedback: 'Boot triggers gain up to its amount.' },
        { text: '$10,000 gain; stock basis $60,000', feedback: 'Basis is reduced by the boot received: 50,000 + 10,000 − 10,000.' }
      ]
    },
    {
      id: 'ea2-corporations-c5',
      prompt:
        'In a §351 transfer, an owner contributes equipment with a basis of $25,000 subject to a $40,000 loan the corporation assumes. What is the result?',
      correct: '$15,000 gain because liabilities exceed basis',
      explanation: '§357(c): when liabilities assumed exceed the total adjusted basis of property transferred, the excess is gain.',
      distractors: [
        { text: 'No gain; liabilities are never boot', feedback: 'Generally true, but §357(c) creates gain when liabilities exceed basis.' },
        { text: '$40,000 gain', feedback: 'Only the excess over basis ($15,000) is gain.' },
        { text: 'A $15,000 loss', feedback: 'Liabilities in excess of basis create gain, not loss.' }
      ]
    },
    {
      id: 'ea2-corporations-c6',
      prompt:
        'A transfers property for 70% of a new corporation\'s stock. B receives 30% solely for services. Is A\'s transfer tax-free under §351?',
      correct: 'No — B is not a transferor of property, so A alone has only 70% control',
      explanation: 'Pub 542: stock issued for services is not issued for property, and the service provider is not counted toward the 80% control requirement. B also has ordinary income for the stock\'s FMV.',
      distractors: [
        { text: 'Yes — together they own 100%', feedback: 'Only those who transfer property count toward control.' },
        { text: 'Yes — §351 has no control requirement', feedback: '§351 requires 80% control immediately after.' },
        { text: 'Yes, but B\'s stock is tax-free too', feedback: 'Stock received for services is compensation income in any case.' }
      ]
    },
    {
      id: 'ea2-corporations-c7',
      prompt:
        'A shareholder owns 60 of a corporation\'s 100 shares (no attribution applies). The corporation redeems 30 of her shares. How is the redemption treated?',
      correct: 'As an exchange, because it is substantially disproportionate',
      explanation: '§302(b)(2): after the redemption she owns 30/70 = 42.9%, which is under 50% and under 80% of her prior 60% (48%).',
      distractors: [
        { text: 'As a dividend, because she still owns stock', feedback: 'A partial redemption can still qualify as an exchange under the disproportionate test.' },
        { text: 'As a dividend, because she still owns more than 40%', feedback: 'The test is under 50% and under 80% of prior ownership; both are met.' },
        { text: 'As a complete termination', feedback: 'She still owns shares, so it is not a complete termination.' }
      ]
    },
    {
      id: 'ea2-corporations-c8',
      prompt: 'A C corporation (not a subsidiary) completely liquidates, distributing appreciated assets to its individual shareholders. What is the tax result?',
      correct: 'The corporation recognizes gain as if it sold the assets, and shareholders have capital gain or loss',
      explanation: '§336 (corporate gain/loss at FMV) and §331 (shareholders treat amounts received as full payment for their stock). Pub 542.',
      distractors: [
        { text: 'No gain to the corporation; shareholders have dividends', feedback: 'That describes neither level correctly in a complete liquidation.' },
        { text: 'Only the shareholders are taxed', feedback: 'Liquidations are taxed at both levels.' },
        { text: 'No tax at either level, as under §332', feedback: '§332 applies only to an 80%-or-more corporate parent liquidating a subsidiary.' }
      ]
    },
    {
      id: 'ea2-corporations-c9',
      prompt: 'Which statement about the accumulated earnings tax is correct?',
      correct: 'A consulting firm (PSC) gets a minimum accumulated earnings credit of $150,000',
      explanation: '§535(c)(2): $250,000 generally, $150,000 for corporations whose principal function is services in health, law, engineering, architecture, accounting, actuarial science, performing arts or consulting. The tax is 20% (§531).',
      distractors: [
        { text: 'It is reported each year on Schedule J of Form 1120', feedback: 'The AET is not self-assessed; it is asserted by the IRS on examination.' },
        { text: 'It applies at the 21% corporate rate', feedback: 'The AET rate is 20%.' },
        { text: 'It applies to S corporations', feedback: 'S corporations are not subject to the AET.' }
      ]
    },
    {
      id: 'ea2-corporations-c10',
      prompt:
        'A closely held C corporation (not a PSC) has $50,000 of net active business income, $10,000 of interest income, and a $70,000 passive loss. How much passive loss can it use in 2025?',
      correct: '$50,000',
      explanation: '§469(e)(2) (Pub 925): a closely held C corporation may offset passive losses against net active income, but not against portfolio income such as interest.',
      distractors: [
        { text: '$60,000', feedback: 'Portfolio income (interest) cannot absorb passive losses.' },
        { text: '$70,000', feedback: 'The loss is limited to net active income.' },
        { text: '$0', feedback: 'Unlike a PSC, a closely held corporation can offset net active income.' }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
