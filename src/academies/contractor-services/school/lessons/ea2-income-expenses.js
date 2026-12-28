// Sources checked (2026-12-16) — exam law: IRC, forms and publications as amended
// through Dec 31, 2025; questions relate to calendar year 2025 unless stated.
//   PSI SEE Candidate Information Bulletin (rev. Oct 9, 2026): https://test-takers.psigov.us/api/content/bulletin/12238
//   Pub 334 (2025), Tax Guide for Small Business: https://www.irs.gov/publications/p334
//   Pub 463 (2025): 70 cents/mile business standard mileage rate for 2025; meals 50%;
//     $25 gift limit: https://www.irs.gov/publications/p463
//   Pub 15 (Circular E) and Pub 15-A (family employees, statutory employees): https://www.irs.gov/publications/p15 ,
//     https://www.irs.gov/publications/p15a
//   Pub 15-B (fringe benefits): https://www.irs.gov/publications/p15b
//   Pub 587 (business use of home; simplified method $5/sq ft, 300 sq ft): https://www.irs.gov/publications/p587
//   Pub 925 (at-risk and passive): https://www.irs.gov/publications/p925
//   Rev. Proc. 2024-40 (2025 inflation items; §448(c) gross receipts test $31,000,000):
//     https://www.irs.gov/pub/irs-drop/rp-24-40.pdf
// Every figure in a scenario is made up. No real names.

export const lesson = {
  id: 'ea2-income-expenses',
  title: 'EA Part 2: Business income and expenses',
  subject: 'tax',
  part: 'ea2',
  stage: 'file',
  order: 5,
  summary:
    'Review notes and exam-style questions on gross receipts and cost of goods sold, at-risk limits, compensation and fringe benefits, family employees, rent, bad debts, travel, meals and gifts, vehicles, insurance, taxes and penalties, and the home office.',
  terms: ['accountable-plan', 'officer-wages'],
  sections: [
    {
      heading: 'Income, COGS and loss limits',
      text:
        "- Gross receipts include all business income, cash or property (barter at FMV). Canceled business debt is income unless an exclusion applies (bankruptcy, insolvency, qualified real property business debt for non-C corporations).\n- Small business taxpayers (average gross receipts of $31 million or less for the 3 prior years, for tax years beginning in 2025) may use the cash method, are exempt from UNICAP (§263A), and may treat inventory as non-incidental materials and supplies or follow their books.\n- At-risk (§465): losses limited to cash and adjusted basis of property contributed plus amounts borrowed for which the taxpayer is personally liable. Nonrecourse loans are not at risk, except qualified nonrecourse financing for real property. Form 6198."
    },
    {
      heading: 'Pay, people and fringe benefits',
      text:
        "- Compensation is deductible if reasonable and for services actually performed.\n- Child under 18 employed by a parent's sole proprietorship (or partnership owned only by the parents): no Social Security/Medicare; no FUTA until 21. Not available if the business is a corporation.\n- Spouse employed by the other spouse's sole proprietorship: subject to Social Security/Medicare and income tax withholding, not FUTA.\n- Statutory employees (e.g., certain drivers, full-time life insurance agents, home workers, traveling salespeople): W-2 with box 13 checked; they report on Schedule C and owe no SE tax because FICA was withheld.\n- Fringe benefits: de minimis, working condition, no-additional-cost and similar fringes are excluded for employees. Employers cannot deduct qualified transportation fringes (parking, transit) after 2017, though employees still exclude them."
    },
    {
      heading: 'Travel, meals, gifts and vehicles',
      text:
        "- Travel away from the tax home overnight (or long enough to need sleep): transportation and lodging 100%; meals 50%.\n- Business meals 50% if the taxpayer (or employee) is present and the meal is not lavish. Entertainment (tickets, golf, club dues) is not deductible.\n- Business gifts: $25 per recipient per year.\n- 2025 standard mileage rate: 70 cents per business mile; parking and tolls are added. The standard rate must be chosen in the first year the car is used for business, and is not available for 5 or more vehicles used at the same time.\n- Commuting between home and a regular work location is never deductible. Travel from a home that is the principal place of business to other work locations is.\n- Accountable plan reimbursements are not wages; nonaccountable ones are."
    },
    {
      heading: 'Rent, bad debts, insurance, taxes, home office',
      text:
        "- Rent paid in advance is deducted for the year it covers (12-month rule exception only if the benefit ends within 12 months and by the end of the next year). Self-rental net income is nonpassive.\n- Business bad debts: ordinary deduction, partial worthlessness allowed. Cash-basis taxpayers cannot deduct uncollected fees never included in income.\n- Insurance: business casualty, liability, workers' comp, employee health are deductible; life insurance premiums where the business is a beneficiary are not.\n- Taxes: state and local business taxes deductible; federal income tax is not; sales tax on equipment is added to its basis. Fines and penalties paid to a government for breaking the law are not deductible (§162(f)).\n- Home office: regular and exclusive use as principal place of business (or to meet clients, or a separate structure); storage of inventory/samples is an exception to exclusivity. Simplified method: $5 per sq ft up to 300 sq ft ($1,500)."
    }
  ],
  resources: [
    { label: 'Pub 334, Tax Guide for Small Business', url: 'https://www.irs.gov/publications/p334' },
    { label: 'Pub 463, Travel, Gift, and Car Expenses', url: 'https://www.irs.gov/publications/p463' },
    { label: 'Pub 15-A, Employer\'s Supplemental Tax Guide', url: 'https://www.irs.gov/publications/p15a' },
    { label: 'Pub 15-B, Employer\'s Tax Guide to Fringe Benefits', url: 'https://www.irs.gov/publications/p15b' },
    { label: 'Pub 587, Business Use of Your Home', url: 'https://www.irs.gov/publications/p587' },
    { label: 'Pub 925, Passive Activity and At-Risk Rules', url: 'https://www.irs.gov/publications/p925' },
    { label: "Video (Tom Norton, EA Tax Training, free; 2026 series = 2025 law, so check any dollar amounts): Part 2, video 2: accounting methods, income, inventory", url: "https://www.youtube.com/watch?v=zBQt85hosGo" },
    { label: "Video (Tom Norton, EA Tax Training, free; 2026 series = 2025 law, so check any dollar amounts): Part 2, video 4: deductions, travel and meals, fringe benefits", url: "https://www.youtube.com/watch?v=NNQ-9AvclU4" }
  ],
  practice: [
    {
      id: 'ea2-income-expenses-p1',
      prompt:
        'A contractor spends $200 on a business lunch with a general contractor (both attend, not lavish) and $400 on tickets to a ballgame with the same GC. What is deductible?',
      correct: '$100',
      explanation: 'Pub 463: business meals are 50% deductible; entertainment is not deductible at all (§274(a)), even with a business purpose.',
      distractors: [
        { text: '$300', feedback: 'Entertainment such as game tickets is not deductible, not even at 50%.' },
        { text: '$600', feedback: 'Neither expense is 100% deductible.' },
        { text: '$200', feedback: 'Business meals are limited to 50%.' }
      ]
    },
    {
      id: 'ea2-income-expenses-p2',
      prompt: 'A sole proprietor gives each of 10 customers a holiday gift costing $60. What is the total deduction?',
      correct: '$250',
      explanation: '§274(b) (Pub 463): business gifts are deductible up to $25 per recipient per year. 10 × $25 = $250.',
      distractors: [
        { text: '$600', feedback: 'Gifts are limited to $25 per recipient.' },
        { text: '$300', feedback: 'There is no 50% rule for gifts; the limit is $25 each.' },
        { text: '$0', feedback: 'Gifts are deductible, up to the $25 limit.' }
      ]
    },
    {
      id: 'ea2-income-expenses-p3',
      prompt:
        'In 2025 a self-employed electrician drives 10,000 business miles in her truck and pays $300 for job-site parking. She uses the standard mileage rate. What is her vehicle deduction?',
      correct: '$7,300',
      explanation: 'Pub 463 (2025): 70 cents × 10,000 = $7,000, plus business parking and tolls, which are deducted in addition to the standard rate.',
      distractors: [
        { text: '$7,000', feedback: 'Business parking and tolls are added to the standard mileage amount.' },
        { text: '$6,700', feedback: '67 cents was the 2024 rate. For 2025 it is 70 cents.' },
        { text: '$7,000, plus depreciation on the truck', feedback: 'Depreciation is built into the standard mileage rate.' }
      ]
    },
    {
      id: 'ea2-income-expenses-p4',
      prompt: 'A sole proprietor pays his 16-year-old son reasonable wages for office work. Which is correct?',
      correct: 'The wages are deductible and not subject to Social Security, Medicare or FUTA',
      explanation: 'Pub 15 (family employees): a child under 18 employed by a parent\'s sole proprietorship is exempt from FICA; under 21, from FUTA. Wages are still subject to income tax withholding rules.',
      distractors: [
        { text: 'The wages are not deductible because the son is family', feedback: 'Reasonable pay for real work is deductible regardless of family relationship.' },
        { text: 'The wages are subject to FICA but not FUTA', feedback: 'Under 18 in a parent\'s sole proprietorship, FICA does not apply either.' },
        { text: 'The same exemption applies if the business is an S corporation', feedback: 'The exemption does not apply to wages paid by a corporation.' }
      ]
    },
    {
      type: 'written',
      id: "ea2-income-expenses-hands-on",
      prompt: "Hands-on: build this client's 2026 Schedule C expense lines.",
      scenario: "Made-up client: Tia, a mobile bookkeeper (cash method). 2026: fees received $68,000 (includes a $1,200 check received Dec 30 and deposited Jan 4, 2027). An unpaid $2,500 invoice from a closed customer. 9,000 business miles (standard mileage), plus $180 parking. Client lunches $1,100. Two client gifts at $40 each. Software $1,800. A 4-day conference in another state: airfare $450, hotel $600 for 3 conference nights, 1 extra personal night $200, meals on the 3 business days $150. Find each Schedule C line and the net profit.",
      modelAnswer: "Gross receipts: $68,000 (the Dec 30 check is 2026 income through constructive receipt). The $2,500 unpaid invoice is not deductible (cash method).\nCar: 9,000 x $0.725 = $6,525 + $180 parking = $6,705.\nMeals: 50% of ($1,100 + $150) = $625.\nGifts: $25 x 2 = $50.\nSoftware (office or other): $1,800.\nTravel: airfare $450 + 3 hotel nights $600 = $1,050. The personal night is not deductible.\nTotal expenses: $6,705 + $625 + $50 + $1,800 + $1,050 = $10,230.\nNet profit: $68,000 - $10,230 = $57,770.",
      keyPoints: [
        "Includes the Dec 30 check in 2026 income and does not deduct the unpaid invoice",
        "Car $6,705 at 72.5 cents plus parking",
        "Meals at 50% ($625) and gifts at $25 each ($50)",
        "Travel $1,050, without the personal night",
        "Net profit $57,770"
      ]
    }
  ],
  check: [
    {
      id: 'ea2-income-expenses-c1',
      prompt: 'A cash-basis consultant billed a client $5,000 that will never be collected. What can she deduct?',
      correct: 'Nothing, because the $5,000 was never included in income',
      explanation: 'Pub 334 (bad debts): a cash-method taxpayer cannot deduct uncollected receivables; there is no basis in income never reported.',
      distractors: [
        { text: '$5,000 as a business bad debt', feedback: 'That works for an accrual-basis taxpayer who already reported the income.' },
        { text: '$3,000 as a capital loss', feedback: 'There is no loss at all, and business bad debts are ordinary anyway.' },
        { text: '$5,000 as a nonbusiness bad debt', feedback: 'There is no basis to deduct.' }
      ]
    },
    {
      id: 'ea2-income-expenses-c2',
      prompt: 'Which payment by a business in 2025 is deductible as a current expense?',
      correct: 'State unemployment tax on employee wages',
      explanation: 'Pub 334 (taxes): state and local taxes on the business, including state unemployment tax, are deductible.',
      distractors: [
        { text: 'A fine paid to a city for an overweight truck', feedback: '§162(f): fines and penalties paid to a government for violating a law are not deductible.' },
        { text: 'Sales tax paid on a new excavator', feedback: 'Sales tax on property is part of the property\'s cost, recovered through depreciation.' },
        { text: 'The owner\'s federal income tax paid from the business account', feedback: 'Federal income tax is never deductible.' }
      ]
    },
    {
      id: 'ea2-income-expenses-c3',
      prompt: 'A worker receives a Form W-2 with the "statutory employee" box checked and has business expenses. How does she report?',
      correct: 'Wages and expenses on Schedule C, with no self-employment tax',
      explanation: 'Pub 15-A and Schedule C instructions: statutory employees report on Schedule C; Social Security and Medicare were already withheld, so no SE tax.',
      distractors: [
        { text: 'Wages on Form 1040 line 1; no expense deduction', feedback: 'Statutory employees can deduct expenses on Schedule C.' },
        { text: 'On Schedule C with self-employment tax', feedback: 'FICA was withheld, so SE tax does not apply.' },
        { text: 'Expenses as miscellaneous itemized deductions', feedback: 'Those are suspended; and statutory employees use Schedule C.' }
      ]
    },
    {
      id: 'ea2-income-expenses-c4',
      prompt: 'Which amount is NOT considered at risk for a taxpayer in an equipment-leasing activity?',
      correct: 'A nonrecourse loan secured only by the equipment',
      explanation: 'Pub 925 / §465(b): amounts borrowed are at risk only if the taxpayer is personally liable or pledges other property; nonrecourse debt is not (the real-property exception does not apply to equipment).',
      distractors: [
        { text: 'Cash the taxpayer contributed', feedback: 'Cash contributed is at risk.' },
        { text: 'A recourse loan the taxpayer is personally liable for', feedback: 'Personal liability puts the amount at risk.' },
        { text: 'The adjusted basis of property contributed', feedback: 'Contributed property\'s basis is at risk.' }
      ]
    },
    {
      id: 'ea2-income-expenses-c5',
      prompt: 'A sole proprietor hires his wife as a bookkeeper. Which taxes apply to her wages?',
      correct: 'Income tax withholding, Social Security and Medicare; not FUTA',
      explanation: 'Pub 15 (family employees): wages paid to a spouse by the other spouse\'s business are subject to FICA but exempt from FUTA.',
      distractors: [
        { text: 'None, because spouses are family', feedback: 'Only the FUTA exemption applies to a spouse.' },
        { text: 'FUTA only', feedback: 'It is the reverse: FICA applies, FUTA does not.' },
        { text: 'Self-employment tax on her wages', feedback: 'As an employee, she has FICA, not SE tax.' }
      ]
    },
    {
      id: 'ea2-income-expenses-c6',
      prompt: 'A plumbing supply partnership had average annual gross receipts of $8 million for 2022–2024. For 2025, which is true?',
      correct: 'It is exempt from the uniform capitalization rules',
      explanation: '§263A(i) and §448(c) (Rev. Proc. 2024-40): for tax years beginning in 2025, a taxpayer with average gross receipts of $31 million or less is a small business taxpayer, exempt from UNICAP.',
      distractors: [
        { text: 'It must use the accrual method for purchases and sales of inventory', feedback: 'Small business taxpayers may use the cash method and simplified inventory treatment.' },
        { text: 'It must capitalize indirect costs to inventory under §263A', feedback: 'UNICAP does not apply below the gross receipts threshold.' },
        { text: 'It must file Form 3115 to remain on the cash method every year', feedback: 'No annual filing is required.' }
      ]
    },
    {
      id: 'ea2-income-expenses-c7',
      prompt: 'A self-employed estimator uses a 400 sq ft room regularly and exclusively as her principal place of business. Using the simplified method, what is the maximum home office deduction (before the income limit)?',
      correct: '$1,500',
      explanation: 'Pub 587: simplified method is $5 per square foot for up to 300 square feet.',
      distractors: [
        { text: '$2,000', feedback: 'The area is capped at 300 square feet.' },
        { text: '$1,500 plus depreciation on the home', feedback: 'No depreciation is taken under the simplified method.' },
        { text: '$0, because the simplified method is only for employees', feedback: 'It is for self-employed taxpayers; employees cannot deduct home office costs (the suspension of miscellaneous itemized deductions is now permanent).' }
      ]
    },
    {
      id: 'ea2-income-expenses-c8',
      prompt: 'An employer provides employees with qualified parking worth $250 a month. Which is correct for 2025?',
      correct: 'Employees exclude it, and the employer cannot deduct its cost',
      explanation: '§274(a)(4) (Pub 15-B): since 2018, employers cannot deduct qualified transportation fringe costs; employees may still exclude them up to the monthly limit.',
      distractors: [
        { text: 'Employees exclude it and the employer deducts it', feedback: 'The employer deduction was disallowed beginning in 2018.' },
        { text: 'It is taxable wages to employees', feedback: 'Qualified parking within the monthly limit is excludable.' },
        { text: 'The employer may deduct 50% of it', feedback: 'There is no 50% rule here; the cost is nondeductible.' }
      ]
    },
    {
      id: 'ea2-income-expenses-c9',
      prompt:
        'On July 1, 2025, a cash-basis contractor pays $36,000 for 3 years\' rent on a storage yard (July 2025–June 2028). How much is deductible for 2025?',
      correct: '$6,000',
      explanation: 'Pub 334 / Reg. §1.263(a)-4(f): prepaid rent is deductible for the period it covers; the 12-month rule does not apply because the benefit extends beyond 12 months. 6 months × $1,000.',
      distractors: [
        { text: '$36,000', feedback: 'A cash-basis taxpayer still cannot deduct rent for future years.' },
        { text: '$12,000', feedback: 'Only the 6 months of 2025 are deductible.' },
        { text: '$18,000', feedback: 'Rent is allocated by months covered, not by half.' }
      ]
    },
    {
      id: 'ea2-income-expenses-c10',
      prompt: 'A corporation pays premiums on a life insurance policy covering its president, with the corporation as beneficiary. How are the premiums treated?',
      correct: 'Not deductible',
      explanation: '§264(a)(1) (Pub 334): premiums on life insurance where the taxpayer is directly or indirectly a beneficiary are not deductible. (This is also an M-1 adjustment.)',
      distractors: [
        { text: 'Deductible as an insurance expense', feedback: 'Life insurance where the business is beneficiary is the exception to deductible insurance.' },
        { text: 'Deductible as officer compensation', feedback: 'The president receives no benefit; the corporation does.' },
        { text: 'Deductible only by an S corporation', feedback: 'The rule applies to all businesses.' }
      ]
    }
  ],
  // Extra exam-style questions (Dec 28, 2026), written for 2026 law. Used by the weekly
  // mixed review and the practice exam, not the lesson. taxYear marks a figure that
  // changes by year: recheck those in April against the PSI bulletin and IRS forms.
  bank: [
    {
      id: "ea2-income-expenses-b1",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "A self-employed client drove 10,000 business miles in 2026 and uses the standard mileage rate. What is the car deduction, before parking and tolls?",
      correct: "$7,250",
      explanation: "Notice 2026-10: the 2026 business rate is 72.5 cents a mile. 10,000 x $0.725 = $7,250. Parking and tolls are deducted on top.",
      distractors: [
        { text: "$7,000", feedback: "This uses the 2025 rate of 70 cents." },
        { text: "$6,700", feedback: "This uses the 2024 rate of 67 cents." },
        { text: "$7,500", feedback: "The 2026 rate is 72.5 cents, not 75 cents." }
      ]
    },
    {
      id: "ea2-income-expenses-b2",
      prompt: "In 2026, a business owner pays $400 for a meal with a client where they talk business. How much is deductible?",
      correct: "$200",
      explanation: "\u00a7274(k) and (n): business meals with clients are 50% deductible if not lavish and the owner or an employee is present.",
      distractors: [
        { text: "$400", feedback: "Client meals are limited to 50%." },
        { text: "$0", feedback: "Client business meals are still 50% deductible. Entertainment is the part that is not deductible." },
        { text: "$320", feedback: "There is no 80% rule for client meals. (80% applies only to certain transportation workers' meals while away.)" }
      ]
    },
    {
      id: "ea2-income-expenses-b3",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "In 2026, an employer provides free meals in its on-site break room for its own convenience. How much of the cost can it deduct?",
      correct: "Generally none",
      explanation: "\u00a7274(o): for amounts paid after Dec 31, 2025, meals provided for the employer's convenience on its premises (and the cost of an on-site eating facility) are generally not deductible, with narrow exceptions (for example, certain restaurants and fishing vessels). Check the 2026 Pub 463 and Pub 15-B before you sit.",
      distractors: [
        { text: "50%", feedback: "50% applied for 2018 through 2025." },
        { text: "100%", feedback: "Full deduction for these meals ended after 2017." },
        { text: "80%", feedback: "80% is for hours-of-service transportation workers' meals while traveling." }
      ]
    },
    {
      id: "ea2-income-expenses-b4",
      prompt: "A contractor gives a client a holiday gift basket that cost $60. How much is deductible as a business gift?",
      correct: "$25",
      explanation: "\u00a7274(b): business gifts are deductible only up to $25 per recipient per year. Incidental costs like wrapping and shipping are not counted toward the $25.",
      distractors: [
        { text: "$60", feedback: "Gifts are capped at $25 per recipient per year." },
        { text: "$30", feedback: "50% applies to meals, not gifts." },
        { text: "$0", feedback: "Business gifts are deductible up to $25." }
      ]
    },
    {
      id: "ea2-income-expenses-b5",
      prompt: "An accrual-method business receives $12,000 on November 1, 2026, for 12 months of services. It defers the income on its books. How much may it include in 2026 if it uses the deferral method?",
      correct: "$2,000, with the other $10,000 in 2027",
      explanation: "\u00a7451(c) and Reg. 1.451-8: an accrual taxpayer may defer advance payments to the next year to the extent they are deferred on its books. Nov and Dec = 2/12 of $12,000. The deferral is never more than one year.",
      distractors: [
        { text: "All $12,000", feedback: "That is required only if it does not use the deferral method." },
        { text: "$1,000 in 2026, and the rest spread over 2027 and 2028", feedback: "The deferral can't run past the next year." },
        { text: "$0 in 2026; all in 2027", feedback: "The amount earned on the books in 2026 must be included in 2026." }
      ]
    },
    {
      id: "ea2-income-expenses-b6",
      prompt: "A cash-method contractor gets a customer's check on December 30, 2026, but doesn't deposit it until January 3, 2027. When is it income?",
      correct: "2026",
      explanation: "Constructive receipt (Reg. 1.451-2): income is received when it is made available without real restrictions, even if not deposited.",
      distractors: [
        { text: "2027, when it is deposited", feedback: "Waiting to deposit does not delay income for a cash-method taxpayer." },
        { text: "2027, when the check clears", feedback: "Clearing does not matter if the check is good." },
        { text: "Either year, at the taxpayer's choice", feedback: "Constructive receipt makes it 2026." }
      ]
    },
    {
      id: "ea2-income-expenses-b7",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "For tax years beginning in 2026, what is the gross receipts test for a small business taxpayer (cash method allowed, inventory and \u00a7263A relief, exempt from the \u00a7163(j) interest limit)?",
      correct: "Average annual gross receipts of $32 million or less for the prior 3 years",
      explanation: "\u00a7448(c), adjusted for inflation by Rev. Proc. 2025-32: $32 million for 2026.",
      distractors: [
        { text: "$31 million", feedback: "That was the 2025 amount." },
        { text: "$25 million", feedback: "That was the base amount before inflation adjustments." },
        { text: "$10 million", feedback: "That was an older limit under earlier rules." }
      ]
    },
    {
      id: "ea2-income-expenses-b8",
      prompt: "A cash-method bookkeeping client never collected a $3,000 invoice from a customer who closed. Can the client deduct it as a bad debt?",
      correct: "No. The $3,000 was never included in income, so there is no basis to write off",
      explanation: "Pub 535: a cash-method taxpayer cannot deduct unpaid fees as a bad debt because they were never reported as income.",
      distractors: [
        { text: "Yes, as a business bad debt", feedback: "That works only for an accrual-method taxpayer that already reported the income." },
        { text: "Yes, as a short-term capital loss", feedback: "That is the treatment for a nonbusiness bad debt with basis." },
        { text: "Yes, but only if the customer was sent a 1099-C", feedback: "1099-C is for lenders that cancel debt, and it does not create basis here." }
      ]
    },
    {
      id: "ea2-income-expenses-b9",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "A business that is not a small business taxpayer has $500,000 of adjusted taxable income (figured with depreciation added back) and $200,000 of business interest expense in 2026. It has no business interest income. How much interest can it deduct?",
      correct: "$150,000, with $50,000 carried forward",
      explanation: "\u00a7163(j): the deduction is limited to 30% of adjusted taxable income. For tax years beginning after 2024, depreciation and amortization are added back again when figuring adjusted taxable income. 30% x $500,000 = $150,000. The rest carries forward with no time limit.",
      distractors: [
        { text: "$200,000", feedback: "The 30% limit applies, since this is not a small business taxpayer." },
        { text: "$100,000", feedback: "The limit is 30%, not 20%." },
        { text: "$150,000, and the rest is lost", feedback: "Disallowed interest carries forward with no time limit." }
      ]
    },
    {
      id: "ea2-income-expenses-b10",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "How are domestic research and experimental costs paid in 2026 treated?",
      correct: "They can be deducted in full in 2026, or the business may choose to capitalize them and amortize them over at least 60 months",
      explanation: "New \u00a7174A (2025 tax law): domestic R&E costs paid in tax years beginning after 2024 are deductible right away again. Foreign research still must be amortized over 15 years. Check the 2026 instructions before you sit.",
      distractors: [
        { text: "They must be amortized over 5 years", feedback: "That was the rule for 2022 to 2024 costs." },
        { text: "They must be amortized over 15 years", feedback: "15 years applies to foreign research." },
        { text: "They are not deductible at all", feedback: "R&E costs are deductible." }
      ]
    },
    {
      id: "ea2-income-expenses-b11",
      prompt: "A self-employed client flies to a 5-day conference within the U.S. She spends 3 days at the conference and 2 days sightseeing. What can she deduct?",
      correct: "All of the airfare, plus lodging and 50% of meals for the 3 business days",
      explanation: "Pub 463: for travel inside the U.S. that is mainly for business, the travel to and from is fully deductible. Costs on personal days are not.",
      distractors: [
        { text: "Only 60% of the airfare", feedback: "Domestic trips that are mainly business don't split the airfare." },
        { text: "All costs for all 5 days", feedback: "Lodging and meals on personal days are not deductible." },
        { text: "Nothing, because there was personal time", feedback: "Some personal time does not take away the business part." }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
