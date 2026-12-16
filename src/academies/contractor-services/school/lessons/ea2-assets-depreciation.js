// Sources checked (2026-12-16) — exam law: IRC, forms and publications as amended
// through Dec 31, 2025; questions relate to calendar year 2025 unless stated.
//   PSI SEE Candidate Information Bulletin (rev. Oct 9, 2026): https://test-takers.psigov.us/api/content/bulletin/12238
//   Instructions for Form 4562 (2025): §179 limit $2,500,000, phase-out over $4,000,000; SUV §179 cap $31,300;
//     bonus 100% for property acquired after Jan 19, 2025 (P.L. 119-21), 40% if acquired before Jan 20, 2025;
//     election to take 40% instead of 100%: https://www.irs.gov/instructions/i4562
//   Pub 946, How To Depreciate Property: https://www.irs.gov/publications/p946
//   Pub 544, Sales and Other Dispositions of Assets: https://www.irs.gov/publications/p544
//   Pub 551, Basis of Assets: https://www.irs.gov/publications/p551
//   Pub 547, Casualties, Disasters, and Thefts: https://www.irs.gov/publications/p547
//   Tangible property regulations FAQ (de minimis $2,500/$5,000): https://www.irs.gov/businesses/small-businesses-self-employed/tangible-property-final-regulations
//   Instructions for Form 3115: https://www.irs.gov/instructions/i3115
// Every figure in a scenario is made up. No real names.

export const lesson = {
  id: 'ea2-assets-depreciation',
  title: 'EA Part 2: Business assets, depreciation and dispositions',
  subject: 'tax',
  part: 'ea2',
  stage: 'file',
  order: 6,
  summary:
    'Review notes and exam-style questions on basis, MACRS, §179 and bonus depreciation for 2025, start-up costs, correcting depreciation, recapture and listed property, like-kind exchanges, casualties and condemnations, converted property, and the repair regulations.',
  terms: [],
  sections: [
    {
      heading: 'MACRS basics',
      text:
        "- Common GDS lives: 5-year (cars, light trucks, computers, construction equipment generally), 7-year (office furniture, most machinery), 27.5-year residential rental (straight line, mid-month), 39-year nonresidential real property (straight line, mid-month). Land is never depreciated.\n- Personal property: half-year convention, unless more than 40% of the year's depreciable basis (excluding real property and §179 amounts) is placed in service in the last 3 months — then mid-quarter.\n- Basis is reduced by depreciation \"allowed or allowable\" — even if the taxpayer failed to claim it.\n- Correcting an impermissible method used for 2 or more years is a change in accounting method: Form 3115 with a §481(a) adjustment, not amended returns.\n- Intangibles: §197 intangibles (goodwill, covenants not to compete) amortize over 15 years. Start-up and organizational costs: deduct up to $5,000 each, reduced dollar-for-dollar by costs over $50,000; the rest over 180 months.\n- Depletion: cost or percentage (percentage depletion limited for oil and gas to independent producers and royalty owners)."
    },
    {
      heading: '§179 and bonus for 2025',
      text:
        "- §179 (tax years beginning in 2025, per P.L. 119-21): up to $2,500,000, reduced dollar-for-dollar once §179 property placed in service exceeds $4,000,000. Limited to taxable income from active trades or businesses; the excess carries forward. SUV cap $31,300. Property must be more than 50% business use.\n- Bonus (special depreciation allowance): 100% for qualified property acquired after January 19, 2025; 40% for property acquired before January 20, 2025 and placed in service in 2025. A taxpayer can elect 40% instead of 100% for the first year ending after January 19, 2025, or elect out by class.\n- Bonus is not limited by taxable income and can create a loss; §179 cannot."
    },
    {
      heading: 'Recapture and listed property',
      text:
        "- §1245 (personal property): gain is ordinary to the extent of all depreciation taken (including §179 and bonus); the rest is §1231.\n- §1250 (real property): with straight-line MACRS there is no additional depreciation to recapture, but for individuals the gain from depreciation is \"unrecaptured §1250 gain\" taxed at up to 25%. Corporations recapture 20% of the straight-line amount as ordinary (§291).\n- Listed property (§280F, e.g., passenger autos): must be used more than 50% for business to use §179, bonus or accelerated MACRS. If business use drops to 50% or less in a later year, the excess depreciation over straight-line ADS is recaptured as ordinary income. Passenger autos also have annual dollar caps."
    },
    {
      heading: 'Exchanges, casualties, conversions',
      text:
        "- Like-kind exchanges (§1031) apply only to real property held for business or investment (since 2018). Identify replacement within 45 days; receive it within 180 days (or the return due date, if earlier). Boot received is taxable up to realized gain.\n- Condemnations and involuntary conversions (§1033): replace within 2 years after the end of the year gain is realized; 3 years for condemned business or investment real property.\n- Business property completely destroyed: loss = adjusted basis − insurance. Partially destroyed: the lesser of the decline in FMV or adjusted basis, minus insurance.\n- Personal use property converted to business or rental use: depreciable basis is the lesser of FMV or adjusted basis on the date of conversion.\n- Repair regulations: capitalize betterments, restorations and adaptations. Safe harbors: de minimis expensing up to $2,500 per invoice or item ($5,000 with an applicable financial statement), elected annually by statement; routine maintenance; small taxpayer safe harbor for buildings."
    }
  ],
  resources: [
    { label: 'Instructions for Form 4562 (2025)', url: 'https://www.irs.gov/instructions/i4562' },
    { label: 'Pub 946, How To Depreciate Property', url: 'https://www.irs.gov/publications/p946' },
    { label: 'Pub 544, Sales and Other Dispositions of Assets', url: 'https://www.irs.gov/publications/p544' },
    { label: 'Pub 551, Basis of Assets', url: 'https://www.irs.gov/publications/p551' },
    { label: 'Pub 547, Casualties, Disasters, and Thefts', url: 'https://www.irs.gov/publications/p547' },
    { label: 'Tangible property final regulations (FAQ)', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/tangible-property-final-regulations' }
  ],
  practice: [
    {
      id: 'ea2-assets-depreciation-p1',
      prompt:
        'In 2025 a contractor places $4,300,000 of §179 property in service and has ample business income. What is the maximum §179 deduction?',
      correct: '$2,200,000',
      explanation: 'Form 4562 instructions (2025): $2,500,000 limit reduced dollar-for-dollar by the $300,000 placed in service above $4,000,000.',
      distractors: [
        { text: '$2,500,000', feedback: 'The limit is reduced because more than $4,000,000 was placed in service.' },
        { text: '$1,220,000', feedback: 'That was the 2024 limit, before P.L. 119-21 raised it for 2025.' },
        { text: '$0', feedback: 'The deduction phases out completely only at $6,500,000 for 2025.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-p2',
      prompt: 'A business buys and places in service a new excavator in August 2025. What is the special depreciation allowance, absent any election?',
      correct: '100% of its depreciable basis',
      explanation: 'Form 4562 instructions (2025): P.L. 119-21 reinstated 100% bonus for qualified property acquired after January 19, 2025.',
      distractors: [
        { text: '40%', feedback: '40% applies to property acquired before January 20, 2025 (or by election).' },
        { text: '60%', feedback: '60% was the 2024 rate.' },
        { text: 'None; bonus depreciation expired after 2022', feedback: 'It phased down but never expired, and P.L. 119-21 restored 100%.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-p3',
      prompt: 'Which recovery period and method apply to a newly acquired office building used in a business?',
      correct: '39 years, straight line, mid-month convention',
      explanation: 'Pub 946: nonresidential real property is 39-year property using straight line and the mid-month convention.',
      distractors: [
        { text: '27.5 years, straight line, mid-month', feedback: '27.5 years is for residential rental property.' },
        { text: '39 years, 200% declining balance, half-year', feedback: 'Real property uses straight line and mid-month.' },
        { text: '15 years, 150% declining balance', feedback: 'That is for land improvements, not buildings.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-p4',
      prompt: 'A new sole proprietorship incurred $53,000 of start-up costs and began business July 1. How much can it deduct in the first year (before amortization of the rest)?',
      correct: '$2,000',
      explanation: '§195(b) (Pub 334/946): $5,000 reduced by the $3,000 of costs over $50,000. The remaining $51,000 is amortized over 180 months starting the month business begins.',
      distractors: [
        { text: '$5,000', feedback: 'The $5,000 is reduced dollar-for-dollar by costs above $50,000.' },
        { text: '$53,000', feedback: 'Start-up costs are not fully deductible at once.' },
        { text: '$0', feedback: 'The phase-out removes the deduction only at $55,000.' }
      ]
    }
  ],
  check: [
    {
      id: 'ea2-assets-depreciation-c1',
      prompt: 'A sole proprietor has $40,000 of business income and elects $70,000 of §179 for 2025. What happens to the excess?',
      correct: '$40,000 is deducted; $30,000 carries forward',
      explanation: '§179(b)(3) (Form 4562 instructions): the deduction cannot exceed taxable income from the active conduct of trades or businesses; the excess carries forward indefinitely.',
      distractors: [
        { text: '$70,000 deducted, creating a $30,000 loss', feedback: '§179 cannot create a loss. Bonus depreciation can.' },
        { text: '$40,000 deducted; the $30,000 is lost', feedback: 'The excess carries forward.' },
        { text: '$40,000 deducted; $30,000 becomes bonus depreciation automatically', feedback: 'There is no automatic conversion.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-c2',
      prompt: 'A calendar-year business places $100,000 of equipment in service: $30,000 in March and $70,000 in November. Which convention applies (no §179 or bonus)?',
      correct: 'Mid-quarter',
      explanation: 'Pub 946: if more than 40% of the depreciable basis of personal property placed in service during the year is placed in service in the last 3 months, mid-quarter applies. 70% > 40%.',
      distractors: [
        { text: 'Half-year', feedback: 'Half-year is the default, but the 40% test is failed.' },
        { text: 'Mid-month', feedback: 'Mid-month applies to real property.' },
        { text: 'Full-month', feedback: 'MACRS has no full-month convention for equipment.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-c3',
      prompt: 'Equipment cost $100,000; $60,000 of depreciation was taken. It sells for $70,000. How is the gain treated?',
      correct: '$30,000 ordinary income under §1245',
      explanation: 'Pub 544: adjusted basis $40,000, gain $30,000. §1245 recaptures gain as ordinary up to depreciation taken ($60,000), so all $30,000 is ordinary.',
      distractors: [
        { text: '$30,000 §1231 gain', feedback: 'Depreciation recapture comes first; here it covers the whole gain.' },
        { text: '$60,000 ordinary income', feedback: 'Recapture is limited to the gain realized.' },
        { text: '$30,000 unrecaptured §1250 gain', feedback: 'Equipment is §1245 property.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-c4',
      prompt: 'Which exchange in 2025 can qualify as a like-kind exchange under §1031?',
      correct: 'A rental house exchanged for raw land held for investment',
      explanation: 'Pub 544: after 2017, §1031 applies only to real property held for business or investment; all such real property is like-kind to other real property in the U.S.',
      distractors: [
        { text: 'An old dump truck traded for a new one', feedback: 'Personal property no longer qualifies after 2017.' },
        { text: 'A personal residence exchanged for a rental', feedback: 'A personal residence is not held for business or investment.' },
        { text: 'Partnership interests in two different LLCs', feedback: 'Partnership interests are excluded.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-c5',
      prompt: 'A city condemns a contractor\'s storage yard (business real property) in 2025, producing a gain. To defer the gain, by when must replacement property be bought?',
      correct: 'Within 3 years after the end of 2025',
      explanation: '§1033(g)(4) (Pub 544): 3 years for condemned real property held for business or investment; 2 years for other involuntary conversions.',
      distractors: [
        { text: 'Within 2 years after the end of 2025', feedback: 'Two years is the general rule, but condemned business real property gets 3.' },
        { text: 'Within 180 days', feedback: 'That is a like-kind exchange deadline.' },
        { text: 'By the due date of the 2025 return', feedback: 'The replacement period is much longer.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-c6',
      prompt: 'A pickup used 80% for business in its first year (with accelerated MACRS) is used 40% for business in year 3. What happens?',
      correct: 'Depreciation in excess of straight-line ADS is recaptured as ordinary income in year 3',
      explanation: '§280F(b)(2) (Pub 946, listed property): when business use falls to 50% or less, excess depreciation (including §179/bonus) over ADS is recaptured; ADS straight line is used going forward.',
      distractors: [
        { text: 'Nothing; only the first year\'s use matters', feedback: 'The more-than-50% test applies each year of the recovery period.' },
        { text: 'All depreciation taken is recaptured', feedback: 'Only the excess over what ADS would have allowed.' },
        { text: 'The truck must be sold', feedback: 'No sale is required; recapture happens without a disposition.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-c7',
      prompt: 'A business without an applicable financial statement buys 20 laptops at $1,800 each (one invoice). It made the de minimis safe harbor election. What can it do?',
      correct: 'Deduct all of them, because each item costs $2,500 or less',
      explanation: 'Reg. §1.263(a)-1(f): the de minimis limit is $2,500 per invoice or per item (substantiated by invoice) for taxpayers without an AFS; the election is made annually by a statement with the return.',
      distractors: [
        { text: 'Capitalize them because the invoice total exceeds $2,500', feedback: 'The $2,500 applies per item when items are stated on the invoice.' },
        { text: 'Deduct only $2,500 in total', feedback: 'The limit is per item, not an annual cap.' },
        { text: 'Deduct them only with Form 3115', feedback: 'The de minimis safe harbor is an annual election, not an accounting method change.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-c8',
      prompt: 'A client has used the wrong recovery period on a building for 4 years. How is it corrected?',
      correct: 'File Form 3115 for a change in accounting method and take a §481(a) adjustment',
      explanation: 'Form 3115 instructions / Rev. Proc. 2015-13: using an impermissible method for 2 or more years is a method of accounting; the catch-up adjustment is made in the year of change.',
      distractors: [
        { text: 'Amend the last 4 returns', feedback: 'Once an impermissible method has been used on 2 or more returns, the fix is a method change.' },
        { text: 'Amend only the years still open under the statute', feedback: 'Amending open years would leave closed-year errors; the method change captures all of them.' },
        { text: 'Use the correct period going forward with no adjustment', feedback: 'The §481(a) adjustment is required to catch up past depreciation.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-c9',
      prompt: 'A taxpayer converts her home to a rental. Adjusted basis is $220,000 (excluding land); FMV of the building is $190,000. What is the depreciable basis?',
      correct: '$190,000',
      explanation: 'Pub 551 / Pub 527: for property changed from personal to business or rental use, depreciable basis is the lesser of FMV or adjusted basis on the date of conversion.',
      distractors: [
        { text: '$220,000', feedback: 'Adjusted basis is used only if it is lower than FMV.' },
        { text: '$205,000, the average', feedback: 'There is no averaging; it is the lesser of the two.' },
        { text: '$190,000 plus the land value', feedback: 'Land is not depreciable.' }
      ]
    },
    {
      id: 'ea2-assets-depreciation-c10',
      prompt: 'A trailer used only in business is completely destroyed by fire. Adjusted basis $12,000; FMV before $9,000; insurance pays $5,000. What is the deductible loss?',
      correct: '$7,000',
      explanation: 'Pub 547: for business property completely destroyed, the loss is adjusted basis minus insurance ($12,000 − $5,000), regardless of FMV.',
      distractors: [
        { text: '$4,000', feedback: 'Using FMV ($9,000 − $5,000) is the rule for personal property or partial destruction, not total destruction of business property.' },
        { text: '$12,000', feedback: 'Insurance reimbursement reduces the loss.' },
        { text: '$6,900', feedback: 'The $100 and 10%-of-AGI floors apply only to personal-use property.' }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
