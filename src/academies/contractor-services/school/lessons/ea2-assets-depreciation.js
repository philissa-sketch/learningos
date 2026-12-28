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
    { label: 'Tangible property final regulations (FAQ)', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/tangible-property-final-regulations' },
    { label: "Video (Tom Norton, EA Tax Training, free; 2026 series = 2025 law, so check any dollar amounts): Part 2, video 3: basis, depreciation, sale of business assets", url: "https://www.youtube.com/watch?v=MupztLMJmGk" }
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
    },
    {
      type: 'written',
      id: "ea2-assets-depreciation-hands-on",
      prompt: "Hands-on: fill in Form 4562 and Form 4797 for this client.",
      scenario: "Made-up client: a contractor's S corporation, 2026. Placed in service in March: a new excavator $180,000 and used trailers $40,000 (7-year property). Business income before depreciation: $150,000. They want \u00a7179 up to income, then bonus on the rest. Also sold: an old skid steer bought for $60,000, depreciated $48,000, sold for $25,000. Find: (1) \u00a7179 amount (Part I). (2) bonus depreciation (Part II). (3) the gain on the skid steer and its character (Form 4797 Part III).",
      modelAnswer: "(1) \u00a7179: the limit is $2,560,000 and property is well under $4,090,000, so the only cap is the $150,000 business income limit. Elect $150,000 (\u00a7179 can't create a loss).\n(2) The remaining basis, $220,000 - $150,000 = $70,000, gets 100% bonus (acquired after Jan 19, 2025, used property qualifies if not previously used by the taxpayer). Bonus can create a loss, so total 2026 depreciation = $220,000.\n(3) Adjusted basis $60,000 - $48,000 = $12,000. Gain $25,000 - $12,000 = $13,000, all \u00a71245 ordinary recapture (less than the $48,000 taken). Form 4797 Part III, then Part II.",
      keyPoints: [
        "\u00a7179 limited to $150,000 of business income",
        "100% bonus on the remaining $70,000, including used property",
        "Skid steer adjusted basis $12,000 and gain $13,000",
        "All $13,000 is \u00a71245 ordinary income"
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
  ],
  // Extra exam-style questions (Dec 28, 2026), written for 2026 law. Used by the weekly
  // mixed review and the practice exam, not the lesson. taxYear marks a figure that
  // changes by year: recheck those in April against the PSI bulletin and IRS forms.
  bank: [
    {
      id: "ea2-assets-depreciation-b1",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "In 2026, a business places $4,200,000 of \u00a7179 property in service. What is the most it can expense under \u00a7179, before the business-income limit?",
      correct: "$2,450,000",
      explanation: "Rev. Proc. 2025-32: for 2026 the \u00a7179 limit is $2,560,000, reduced dollar for dollar by property over $4,090,000. $4,200,000 - $4,090,000 = $110,000. $2,560,000 - $110,000 = $2,450,000.",
      distractors: [
        { text: "$2,560,000", feedback: "The limit is reduced because more than $4,090,000 was placed in service." },
        { text: "$2,390,000", feedback: "This uses the 2025 amounts ($2,500,000 and $4,000,000)." },
        { text: "$1,250,000", feedback: "That was the limit before the 2025 tax law." }
      ]
    },
    {
      id: "ea2-assets-depreciation-b2",
      prompt: "A sole proprietor elects $50,000 of \u00a7179 expense. Business taxable income before \u00a7179 is $30,000. What is the result?",
      correct: "$30,000 is deducted and $20,000 carries forward",
      explanation: "\u00a7179(b)(3): the deduction can't be more than taxable income from active businesses. The excess carries forward with no time limit.",
      distractors: [
        { text: "$50,000 deducted, creating a $20,000 loss", feedback: "\u00a7179 can't create a loss." },
        { text: "$30,000 deducted and $20,000 lost", feedback: "The excess carries forward." },
        { text: "No \u00a7179 is allowed", feedback: "It is allowed up to business income." }
      ]
    },
    {
      id: "ea2-assets-depreciation-b3",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "What bonus depreciation rate applies to new or used qualifying equipment bought and placed in service in 2026?",
      correct: "100%, unless the business elects out",
      explanation: "\u00a7168(k) as amended in 2025: property acquired after January 19, 2025, gets 100% bonus depreciation for good. A business can elect out by class.",
      distractors: [
        { text: "20%", feedback: "20% was the phase-down rate scheduled for 2026 before the 2025 law." },
        { text: "40%", feedback: "40% was the scheduled 2025 rate for property bought before Jan 20, 2025." },
        { text: "60%", feedback: "60% applied to property placed in service in 2024." }
      ]
    },
    {
      id: "ea2-assets-depreciation-b4",
      prompt: "When does the mid-quarter convention apply to MACRS personal property?",
      correct: "When more than 40% of the year's depreciable basis is placed in service in the last 3 months of the year",
      explanation: "Pub 946: the test leaves out real property and property expensed under \u00a7179.",
      distractors: [
        { text: "When any property is placed in service in the 4th quarter", feedback: "The test is over 40% of basis." },
        { text: "When the business elects it", feedback: "It is required when the 40% test is met." },
        { text: "Always for vehicles", feedback: "Vehicles follow the same test." }
      ]
    },
    {
      id: "ea2-assets-depreciation-b5",
      prompt: "A business buys an office building (not residential). What MACRS method and recovery period apply to the building?",
      correct: "39 years, straight line, mid-month convention",
      explanation: "Pub 946: nonresidential real property is 39-year straight line with the mid-month convention. Residential rental property is 27.5 years. Land is not depreciated.",
      distractors: [
        { text: "27.5 years, straight line, mid-month", feedback: "That is for residential rental property." },
        { text: "15 years, 150% declining balance", feedback: "That is for land improvements." },
        { text: "39 years, half-year convention", feedback: "Real property uses mid-month." }
      ]
    },
    {
      id: "ea2-assets-depreciation-b6",
      prompt: "Equipment cost $50,000. Depreciation taken was $30,000 (adjusted basis $20,000). It sells for $60,000. How is the $40,000 gain taxed?",
      correct: "$30,000 ordinary income (\u00a71245 recapture) and $10,000 \u00a71231 gain",
      explanation: "\u00a71245: gain is ordinary up to the depreciation taken. Gain above the original cost is \u00a71231 gain. Form 4797.",
      distractors: [
        { text: "$40,000 \u00a71231 gain", feedback: "Depreciation taken must be recaptured as ordinary income." },
        { text: "$40,000 ordinary income", feedback: "Only the depreciation part is recaptured." },
        { text: "$30,000 taxed at 25% and $10,000 capital gain", feedback: "The 25% rate is for real property (unrecaptured \u00a71250 gain)." }
      ]
    },
    {
      id: "ea2-assets-depreciation-b7",
      prompt: "An individual sells a rental building held 10 years for a $150,000 gain. Straight-line depreciation taken was $80,000. How is the gain treated?",
      correct: "$80,000 is unrecaptured \u00a71250 gain (taxed at up to 25%) and $70,000 is \u00a71231 gain",
      explanation: "\u00a71(h)(6): for individuals, gain from straight-line depreciation on real property is unrecaptured \u00a71250 gain, with a maximum 25% rate. The rest is \u00a71231 gain.",
      distractors: [
        { text: "$80,000 ordinary income and $70,000 \u00a71231 gain", feedback: "Straight-line depreciation on buildings is not recaptured as ordinary income." },
        { text: "$150,000 \u00a71231 gain at the normal capital gain rates", feedback: "The depreciation part can be taxed at up to 25%." },
        { text: "$150,000 ordinary income", feedback: "A building held long-term gives \u00a71231 treatment." }
      ]
    },
    {
      id: "ea2-assets-depreciation-b8",
      prompt: "A client has a $20,000 net \u00a71231 gain this year. Three years ago, they had a $12,000 net \u00a71231 loss that was deducted as ordinary. How is this year's gain treated?",
      correct: "$12,000 ordinary income and $8,000 long-term capital gain",
      explanation: "\u00a71231(c): net \u00a71231 gain is ordinary up to the net \u00a71231 losses of the prior 5 years that haven't been recaptured.",
      distractors: [
        { text: "$20,000 long-term capital gain", feedback: "The 5-year lookback recaptures prior losses first." },
        { text: "$20,000 ordinary income", feedback: "Only the $12,000 of prior losses is recaptured." },
        { text: "$8,000 long-term capital gain only", feedback: "The $12,000 is still income, just ordinary." }
      ]
    },
    {
      id: "ea2-assets-depreciation-b9",
      prompt: "A contractor trades in an old work truck for a new one. How is the trade treated for federal tax?",
      correct: "As a sale of the old truck, with gain or loss recognized; it is not a like-kind exchange",
      explanation: "\u00a71031 applies only to real property for exchanges after 2017. Trading equipment or vehicles is a taxable disposition (often with \u00a71245 recapture).",
      distractors: [
        { text: "Tax-free like-kind exchange", feedback: "Since 2018, \u00a71031 covers only real property." },
        { text: "Tax-free only if the trucks are the same model", feedback: "Personal property can't qualify under \u00a71031." },
        { text: "Tax-free if the new truck costs more", feedback: "Personal property can't qualify under \u00a71031." }
      ]
    },
    {
      id: "ea2-assets-depreciation-b10",
      prompt: "In a \u00a71031 exchange, a client gives up land (basis $200,000, value $500,000). She receives land worth $450,000 plus $50,000 cash. What gain is recognized, and what is her basis in the new land?",
      correct: "$50,000 gain; $200,000 basis",
      explanation: "\u00a71031(b) and (d): gain is recognized up to the boot (cash) received. New basis = old basis $200,000 + gain recognized $50,000 - cash received $50,000 = $200,000.",
      distractors: [
        { text: "$300,000 gain; $450,000 basis", feedback: "Only the boot is taxed, up to the realized gain." },
        { text: "$0 gain; $150,000 basis", feedback: "Cash received is taxable boot." },
        { text: "$50,000 gain; $250,000 basis", feedback: "The cash received also reduces basis." }
      ]
    },
    {
      id: "ea2-assets-depreciation-b11",
      prompt: "A business buys another business and pays $90,000 for goodwill. How is the goodwill recovered for tax?",
      correct: "Amortized straight line over 15 years, starting the month it is acquired",
      explanation: "\u00a7197: goodwill and most acquired intangibles are amortized over 15 years (Form 4562, Part VI).",
      distractors: [
        { text: "Amortized over 5 years", feedback: "Some start-up and organizational costs use 180 months; goodwill is 15 years." },
        { text: "Depreciated over 39 years", feedback: "That is for nonresidential buildings." },
        { text: "Not recoverable until the business is sold", feedback: "\u00a7197 allows amortization." }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
