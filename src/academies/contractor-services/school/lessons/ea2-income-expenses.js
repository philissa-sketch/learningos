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
    { label: 'Pub 925, Passive Activity and At-Risk Rules', url: 'https://www.irs.gov/publications/p925' }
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
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
