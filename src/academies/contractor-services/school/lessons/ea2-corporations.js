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
    },
    {
      type: 'written',
      id: "ea2-corporations-hands-on",
      prompt: "Hands-on: complete Schedule M-1 and figure the tax on Form 1120.",
      scenario: "Made-up C corporation, calendar 2026. Net income per books: $250,000. Included in book income: federal income tax expense $52,000; business meals $6,000 (50% deductible); life insurance premiums on the officer, with the corporation as beneficiary, $3,000; tax-exempt municipal bond interest $8,000; book depreciation $20,000 versus tax depreciation $35,000. Find the M-1 lines and the taxable income, then the tax.",
      modelAnswer: "Line 1: book income $250,000.\nLine 2: federal income tax $52,000.\nLine 5 (expenses on the books but not deducted on the return): meals $3,000 + life insurance premiums $3,000 = $6,000.\nLine 7 (income on the books not taxed): tax-exempt interest $8,000.\nLine 8 (deductions on the return not charged to the books): extra depreciation $15,000.\nTaxable income = $250,000 + $52,000 + $6,000 - $8,000 - $15,000 = $285,000.\nTax = 21% x $285,000 = $59,850.",
      keyPoints: [
        "Adds back $52,000 of federal income tax",
        "Adds back half the meals and all the officer life insurance premiums",
        "Subtracts tax-exempt interest and the $15,000 depreciation difference",
        "Taxable income $285,000; tax $59,850"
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
  ],
  // Extra exam-style questions (Dec 28, 2026), written for 2026 law. Used by the weekly
  // mixed review and the practice exam, not the lesson. taxYear marks a figure that
  // changes by year: recheck those in April against the PSI bulletin and IRS forms.
  bank: [
    {
      id: "ea2-corporations-b1",
      prompt: "A C corporation has $200,000 of taxable income in 2026. What is its regular federal income tax?",
      correct: "$42,000",
      explanation: "\u00a711(b): C corporations pay a flat 21%. $200,000 x 21% = $42,000.",
      distractors: [
        { text: "$40,000", feedback: "This uses 20%; the rate is 21%." },
        { text: "$50,000", feedback: "This uses 25%; the rate is 21%." },
        { text: "A graduated amount starting at 15%", feedback: "Graduated corporate rates ended after 2017." }
      ]
    },
    {
      id: "ea2-corporations-b2",
      prompt: "A C corporation owns 25% of another domestic C corporation and receives a $100,000 dividend from it. Ignoring the taxable-income limit, what is the dividends-received deduction?",
      correct: "$65,000",
      explanation: "\u00a7243: owning 20% or more but less than 80% earns a 65% deduction. Less than 20% earns 50%; 80% or more in an affiliated group earns 100%.",
      distractors: [
        { text: "$50,000", feedback: "50% applies when ownership is under 20%." },
        { text: "$100,000", feedback: "100% needs 80% or more ownership in an affiliated group." },
        { text: "$0", feedback: "A domestic corporation's dividends qualify for the deduction." }
      ]
    },
    {
      id: "ea2-corporations-b3",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "For tax years beginning in 2026, how is a C corporation's charitable contribution deduction limited?",
      correct: "Only gifts above 1% of taxable income count, and the deduction can't be more than 10% of taxable income",
      explanation: "The 2025 tax law added a 1% floor for corporate gifts in tax years beginning after 2025, while keeping the 10% cap. Gifts above the cap carry forward 5 years. Check the 2026 Form 1120 instructions.",
      distractors: [
        { text: "Up to 10% of taxable income with no floor", feedback: "That was the rule through 2025." },
        { text: "Up to 60% of taxable income", feedback: "60% is an individual limit for cash gifts to public charities." },
        { text: "Up to 25% of taxable income", feedback: "25% was a temporary disaster-relief limit." }
      ]
    },
    {
      id: "ea2-corporations-b4",
      prompt: "A C corporation has a $15,000 net capital loss for the year and no capital gains. What happens to it?",
      correct: "None is deductible this year; it carries back 3 years and forward 5 years as a short-term capital loss",
      explanation: "\u00a71211(a) and \u00a71212(a): corporations deduct capital losses only against capital gains. There is no $3,000 allowance like individuals have.",
      distractors: [
        { text: "$3,000 is deductible now and the rest carries forward", feedback: "The $3,000 allowance is for individuals." },
        { text: "It carries forward with no time limit", feedback: "Corporate capital losses carry forward only 5 years." },
        { text: "It is fully deductible against ordinary income", feedback: "Corporate capital losses offset only capital gains." }
      ]
    },
    {
      id: "ea2-corporations-b5",
      prompt: "For a transfer of property to a corporation to be tax-free under \u00a7351, the people transferring property must control what share of it right after the transfer?",
      correct: "At least 80% of voting power and 80% of each class of nonvoting stock",
      explanation: "\u00a7351(a) and \u00a7368(c): control means 80% of the total combined voting power and 80% of the shares of each other class.",
      distractors: [
        { text: "More than 50% of the vote", feedback: "The control test is 80%." },
        { text: "100% of all stock", feedback: "80% is enough." },
        { text: "80% of the value only", feedback: "Control is measured by voting power and by each nonvoting class." }
      ]
    },
    {
      id: "ea2-corporations-b6",
      prompt: "A C corporation's book income is $300,000. It includes $63,000 of federal income tax expense, $4,000 of business meals (50% deductible) and $10,000 of tax-exempt interest. What is taxable income on Schedule M-1?",
      correct: "$355,000",
      explanation: "Add back federal income tax ($63,000) and the nondeductible half of meals ($2,000); subtract tax-exempt interest ($10,000). $300,000 + $63,000 + $2,000 - $10,000 = $355,000.",
      distractors: [
        { text: "$363,000", feedback: "This leaves out the meals add-back and the tax-exempt interest subtraction." },
        { text: "$353,000", feedback: "This leaves out the meals add-back." },
        { text: "$367,000", feedback: "This adds back all the meals and does not subtract the tax-exempt interest." }
      ]
    },
    {
      id: "ea2-corporations-b7",
      prompt: "A corporation had over $1 million of taxable income in one of its last 3 years. How can it use the prior-year safe harbor for estimated tax?",
      correct: "Only for its first installment; it must make up the difference in the second",
      explanation: "\u00a76655(d)(2): a large corporation can base only its first payment on last year's tax. Later payments must be based on the current year.",
      distractors: [
        { text: "For all four installments", feedback: "Large corporations lose the prior-year safe harbor after the first payment." },
        { text: "Not at all", feedback: "It may still use it for the first installment." },
        { text: "For any installment, if last year's tax was over $1 million", feedback: "The test is about taxable income in the prior 3 years, and it limits the safe harbor to the first payment." }
      ]
    },
    {
      id: "ea2-corporations-b8",
      prompt: "An engineering consulting firm (a personal service corporation) is figuring the accumulated earnings tax. What is its minimum accumulated earnings credit?",
      correct: "$150,000",
      explanation: "\u00a7535(c)(2): most corporations may build up $250,000 without the tax. Service corporations in fields like engineering, accounting, health and law get $150,000.",
      distractors: [
        { text: "$250,000", feedback: "That is the amount for most other corporations." },
        { text: "$100,000", feedback: "The amount for service corporations is $150,000." },
        { text: "There is no credit; all built-up earnings are taxed", feedback: "Built-up earnings are taxed only past the credit and the reasonable business needs." }
      ]
    },
    {
      id: "ea2-corporations-b9",
      prompt: "A C corporation pays its sole shareholder's personal home mortgage. The corporation has plenty of E&P. What is the tax result?",
      correct: "A constructive dividend to the shareholder; the corporation gets no deduction",
      explanation: "Pub 542: paying a shareholder's personal expenses is a distribution, taxed as a dividend to the extent of E&P, and it is not a deductible business expense.",
      distractors: [
        { text: "Deductible interest expense for the corporation", feedback: "The debt is the shareholder's, not the corporation's." },
        { text: "Wages to the shareholder, deductible by the corporation", feedback: "It is a dividend unless it is truly paid as pay for services and reported that way." },
        { text: "A tax-free loan to the shareholder", feedback: "There is no loan without real loan terms and an intent to repay." }
      ]
    },
    {
      id: "ea2-corporations-b10",
      prompt: "A calendar-year C corporation needs more time to file Form 1120. What are the original and extended due dates?",
      correct: "April 15, extended to October 15 with Form 7004",
      explanation: "Form 1120 is due the 15th day of the 4th month. Form 7004 gives 6 more months to file, but not to pay.",
      distractors: [
        { text: "March 15, extended to September 15", feedback: "Those are the S corporation and partnership dates." },
        { text: "April 15, extended to September 15", feedback: "The C corporation extension runs 6 months, to October 15." },
        { text: "May 15, extended to November 15", feedback: "Those are the Form 990 dates for exempt organizations." }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
