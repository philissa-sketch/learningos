// Sources checked (2026-12-16) — exam law: IRC, forms and publications as amended
// through Dec 31, 2025; questions relate to calendar year 2025 unless stated.
//   PSI SEE Candidate Information Bulletin (rev. Oct 9, 2026): https://test-takers.psigov.us/api/content/bulletin/12238
//   Instructions for Form 1120 (2025) — Schedules L, M-1, M-2 not required if total receipts and
//     total assets are under $250,000; Schedule M-3 at $10 million of assets: https://www.irs.gov/instructions/i1120
//   Pub 538, Accounting Periods and Methods: https://www.irs.gov/publications/p538
//   Instructions for Form 3115 and Rev. Proc. 2015-13 (§481(a) spread): https://www.irs.gov/instructions/i3115
//   Pub 15-A (worker classification): https://www.irs.gov/publications/p15a
//   Pub 463 (accountable plans): https://www.irs.gov/publications/p463
//   Form 8300 / Pub 1544 (cash over $10,000): https://www.irs.gov/businesses/small-businesses-self-employed/form-8300-and-reporting-cash-payments-of-over-10000
//   Instructions for Form 5472: https://www.irs.gov/instructions/i5472
//   ACA employer information (applicable large employers): https://www.irs.gov/affordable-care-act/employers/determining-if-an-employer-is-an-applicable-large-employer
// Every figure in a scenario is made up. No real names.

export const lesson = {
  id: 'ea2-records-advising',
  title: 'EA Part 2: Financial records, accounting methods and advising the business',
  subject: 'tax',
  part: 'ea2',
  stage: 'file',
  order: 8,
  summary:
    'Review notes and exam-style questions on reconciling books to the return (M-1, M-2, M-3, Schedule L), accounting methods and Form 3115, related parties and owner loans, filing and reporting obligations, accountable plans, worker classification, ACA rules and year-end planning.',
  terms: ['accountable-plan', 'shareholder-distribution', 'form-w-9'],
  sections: [
    {
      heading: 'Books to return',
      text:
        "- Schedule L (balance sheet per books): beginning balances must equal the prior year's ending balances; retained earnings tie to M-2; accumulated depreciation ties to the books, not necessarily the return.\n- Schedule M-1 reconciles book income to taxable income. Common add-backs: federal income tax expense, 50% of meals, entertainment, fines, life insurance premiums (company beneficiary), excess of book over tax depreciation reversals, capital losses over gains. Common subtractions: tax-exempt interest, tax depreciation in excess of book.\n- Schedule M-2: analysis of retained earnings (C corp) or AAA (S corp) / partners' capital (1065 M-2).\n- Corporations with total receipts and total assets under $250,000 need not complete Schedules L, M-1 and M-2. Schedule M-3 replaces M-1 when total assets are $10 million or more.\n- Use the right business activity code and compare to prior years — big swings are questions to ask."
    },
    {
      heading: 'Accounting methods',
      text:
        "- Cash, accrual, or hybrid (e.g., accrual for inventory purchases and sales, cash for everything else). A taxpayer with more than one business can use different methods for each if separate books are kept.\n- C corporations and partnerships with a C corporation partner must use accrual unless average gross receipts are $31 million or less (2025). Tax shelters must use accrual.\n- Changing a method needs consent: Form 3115 (automatic or non-automatic). The §481(a) adjustment prevents duplication or omission: positive (income) adjustments are generally spread over 4 years; negative adjustments are taken in full in the year of change."
    },
    {
      heading: 'Related parties and owners',
      text:
        "- §267: no loss deduction on sales to related parties (family: spouse, siblings, ancestors, lineal descendants; corporation more than 50% owned). An accrual payer cannot deduct amounts owed to a related cash-basis payee until the payee includes them in income.\n- Loans to or from owners need notes, interest and repayment to be respected. A below-market loan imputes interest (§7872); an advance never meant to be repaid is a distribution, dividend or compensation.\n- Commingling: personal expenses paid from a business account are not business deductions — they are draws, distributions or (if agreed) wages, and they make records unreliable."
    },
    {
      heading: 'Filing, reporting and advising',
      text:
        "- Extensions extend time to file, not to pay. Failure to file 5% per month (max 25%); failure to pay 0.5% per month.\n- Form 8300: cash over $10,000 received in one or related transactions, within 15 days.\n- International information returns: Form 5472 for a 25% foreign-owned U.S. corporation (or foreign-owned disregarded entity) with related-party transactions; Form 5471 for U.S. persons with interests in certain foreign corporations.\n- Accountable plan: business connection, substantiation within a reasonable time (60 days safe harbor), return of excess (120 days). Otherwise reimbursements are wages.\n- Worker classification: control — behavioral, financial, and type of relationship. Form SS-8 asks the IRS; Section 530 relief and the Voluntary Classification Settlement Program can limit exposure.\n- ACA: an applicable large employer (50 or more full-time employees including FTEs in the prior year) files Forms 1094-C and 1095-C and is subject to the employer shared responsibility payment.\n- Planning: cash-basis timing of income and deductions; §179 (elect asset by asset, limited to business income) versus bonus (by class, can create an NOL); entity choice (C corp double tax vs. pass-through; S corp wages vs. distributions)."
    }
  ],
  resources: [
    { label: 'Instructions for Form 1120 (Schedules L, M-1, M-2, M-3)', url: 'https://www.irs.gov/instructions/i1120' },
    { label: 'Pub 538, Accounting Periods and Methods', url: 'https://www.irs.gov/publications/p538' },
    { label: 'Instructions for Form 3115', url: 'https://www.irs.gov/instructions/i3115' },
    { label: 'Pub 15-A, Employer\'s Supplemental Tax Guide', url: 'https://www.irs.gov/publications/p15a' },
    { label: 'Form 8300 and reporting cash payments over $10,000', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/form-8300-and-reporting-cash-payments-of-over-10000' },
    { label: 'Instructions for Form 5472', url: 'https://www.irs.gov/instructions/i5472' },
    { label: "Video (Tom Norton, EA Tax Training, free; 2026 series = 2025 law, so check any dollar amounts): Part 2, video 2: accounting periods and methods", url: "https://www.youtube.com/watch?v=zBQt85hosGo" }
  ],
  practice: [
    {
      id: 'ea2-records-advising-p1',
      prompt: 'A C corporation\'s book net income is $250,000 after deducting $52,500 of federal income tax expense. Ignoring other items, what is taxable income on Schedule M-1?',
      correct: '$302,500',
      explanation: 'Form 1120 instructions (Schedule M-1): federal income tax per books is added back because it is not deductible.',
      distractors: [
        { text: '$250,000', feedback: 'Federal income tax expense must be added back to book income.' },
        { text: '$197,500', feedback: 'The tax is added, not subtracted again.' },
        { text: '$276,250', feedback: 'All of the federal income tax is added back, not half.' }
      ]
    },
    {
      id: 'ea2-records-advising-p2',
      prompt: 'A small C corporation has total receipts of $180,000 and total assets of $90,000. Which schedules can it skip?',
      correct: 'Schedules L, M-1 and M-2',
      explanation: 'Form 1120 instructions (Schedule K, question 13): if total receipts and total assets at year end are both under $250,000, Schedules L, M-1 and M-2 are not required.',
      distractors: [
        { text: 'Only Schedule M-3', feedback: 'M-3 is never required at this size anyway; it can also skip L, M-1 and M-2.' },
        { text: 'None; every corporation must complete them', feedback: 'There is a small corporation exception.' },
        { text: 'Schedule K', feedback: 'Schedule K (other information) is always required.' }
      ]
    },
    {
      id: 'ea2-records-advising-p3',
      prompt: 'An equipment dealer receives $14,000 in currency from one customer for a used skid steer. What is required?',
      correct: 'File Form 8300 within 15 days',
      explanation: '§6050I (Form 8300 guidance): a business that receives more than $10,000 in cash in one transaction or related transactions must file Form 8300 within 15 days and give the payer a written statement by January 31.',
      distractors: [
        { text: 'File a Form 1099-K', feedback: '1099-K is filed by payment settlement entities, not for cash received.' },
        { text: 'Nothing unless the cash exceeds $15,000', feedback: 'The threshold is more than $10,000.' },
        { text: 'File Form 8300 by the due date of the business\'s tax return', feedback: 'The deadline is 15 days after receipt.' }
      ]
    },
    {
      id: 'ea2-records-advising-p4',
      prompt: 'Which group of factors does the IRS use to decide whether a worker is an employee or an independent contractor?',
      correct: 'Behavioral control, financial control, and the type of relationship',
      explanation: 'Pub 15-A: the common-law rules look at evidence of control and independence in these three categories.',
      distractors: [
        { text: 'Hours worked, pay rate, and whether a 1099 was issued', feedback: 'Issuing a 1099 does not decide status; control does.' },
        { text: 'The written contract alone', feedback: 'A contract label is only one relationship factor.' },
        { text: 'Whether the worker has an EIN', feedback: 'Having an EIN does not make someone a contractor.' }
      ]
    },
    {
      type: 'written',
      id: "ea2-records-advising-hands-on",
      prompt: "Hands-on: prepare one quarter of payroll filings for a small employer.",
      scenario: "Made-up client: a small remodeling company, monthly depositor. Q2 2026 (April to June): gross wages $45,000; federal income tax withheld $5,400; all wages subject to Social Security and Medicare. Two employees, each past $7,000 of wages by May. Find: (1) Form 941 lines 2, 3, 5a, 5c and total tax (line 12). (2) when each month's deposit is due. (3) the FUTA for the year on these two employees (no credit-reduction state, state tax paid on time). (4) when Form 941 for Q2 is due.",
      modelAnswer: "(1) Line 2: $45,000 wages. Line 3: $5,400 withheld. Line 5a: $45,000 x 12.4% = $5,580. Line 5c: $45,000 x 2.9% = $1,305. Line 12: $5,400 + $5,580 + $1,305 = $12,285.\n(2) Monthly: April tax by May 15, May tax by June 15, June tax by July 15 (next business day if on a weekend).\n(3) FUTA: 0.6% x $7,000 x 2 = $84 for the year (Form 940).\n(4) Form 941 for Q2 is due July 31, 2026 (Aug 10 if all deposits were on time).",
      keyPoints: [
        "Social Security 12.4% and Medicare 2.9% on $45,000",
        "Total tax $12,285",
        "Monthly deposits due the 15th of the next month",
        "FUTA $84; Form 941 due July 31"
      ]
    }
  ],
  check: [
    {
      id: 'ea2-records-advising-c1',
      prompt: 'When must a corporation file Schedule M-3 instead of Schedule M-1?',
      correct: 'When total assets at the end of the year are $10 million or more',
      explanation: 'Form 1120 instructions: Schedule M-3 is required for corporations with total assets of $10 million or more; others may file it voluntarily.',
      distractors: [
        { text: 'When total receipts are $250,000 or more', feedback: '$250,000 is the threshold for having to complete L, M-1 and M-2.' },
        { text: 'When it has foreign shareholders', feedback: 'Foreign ownership triggers Form 5472, not M-3.' },
        { text: 'When gross receipts exceed $31 million', feedback: 'That is the 2025 small business taxpayer threshold, not the M-3 test.' }
      ]
    },
    {
      id: 'ea2-records-advising-c2',
      prompt: 'A business changes from cash to accrual with Form 3115, creating a positive §481(a) adjustment of $80,000. How is it generally taken into income?',
      correct: '$20,000 a year over 4 years, starting with the year of change',
      explanation: 'Rev. Proc. 2015-13 (Form 3115 instructions): positive adjustments are generally spread over 4 tax years; negative adjustments are taken in full in the year of change.',
      distractors: [
        { text: 'All $80,000 in the year of change', feedback: 'That is the rule for negative adjustments (or a positive one under the de minimis election).' },
        { text: 'Over 10 years', feedback: 'The general spread period is 4 years.' },
        { text: 'By amending the prior year return', feedback: 'Method changes are made prospectively with a §481(a) adjustment, not by amending.' }
      ]
    },
    {
      id: 'ea2-records-advising-c3',
      prompt: 'A taxpayer sells stock to her brother for $6,000; her basis is $10,000. What is the result?',
      correct: 'The $4,000 loss is not deductible because they are related',
      explanation: '§267(a)(1), (b)(1), (c)(4): siblings are related; losses on sales between them are disallowed. The brother may use the disallowed loss to offset his own later gain on the stock.',
      distractors: [
        { text: 'A $4,000 capital loss', feedback: 'Related-party losses are disallowed.' },
        { text: 'A $4,000 loss deferred until the brother sells', feedback: 'It is not deferred for her; it is disallowed (the brother can only reduce his later gain).' },
        { text: '$3,000 deductible, $1,000 carried forward', feedback: 'The $3,000 limit is irrelevant; nothing is deductible.' }
      ]
    },
    {
      id: 'ea2-records-advising-c4',
      prompt: 'An accrual-basis C corporation accrues a $40,000 bonus on December 31, 2025 for its 60% shareholder-employee, who uses the cash method. It is paid February 10, 2026. When can the corporation deduct it?',
      correct: '2026, when the shareholder includes it in income',
      explanation: '§267(a)(2): an accrual payer cannot deduct an amount owed to a related cash-method payee (here, a more-than-50% shareholder) until the payee includes it in income.',
      distractors: [
        { text: '2025, because it was paid within 2½ months', feedback: 'The 2½-month rule helps with unrelated employees; §267 defers it for a related shareholder.' },
        { text: 'Never', feedback: 'It is deductible, just deferred.' },
        { text: '2025, because it is accrued', feedback: 'Accrual alone is not enough for a related-party payee.' }
      ]
    },
    {
      id: 'ea2-records-advising-c5',
      prompt: 'An S corporation regularly advances money to its shareholder with no note, no interest and no repayments. What is the most likely treatment on examination?',
      correct: 'The advances are treated as distributions (or compensation), not loans',
      explanation: 'A loan must be bona fide — evidence of debt, interest, a repayment schedule and actual repayment. Without them the IRS can recharacterize advances by their substance. Form 1120-S instructions (Schedule L, loans to shareholders).',
      distractors: [
        { text: 'Loans to shareholders on Schedule L, with no further question', feedback: 'Calling it a loan does not make it one; substance controls.' },
        { text: 'Deductible business expenses', feedback: 'Payments to an owner for personal use are not business deductions.' },
        { text: 'Tax-free gifts', feedback: 'A corporation transferring money to its owner is not making a gift.' }
      ]
    },
    {
      id: 'ea2-records-advising-c6',
      prompt: 'Which feature is required for an employer reimbursement arrangement to be an accountable plan?',
      correct: 'Employees must return any excess reimbursement within a reasonable period',
      explanation: 'Pub 463 / Reg. §1.62-2: business connection, adequate accounting within a reasonable time (60-day safe harbor) and return of excess (120-day safe harbor). Otherwise amounts are wages.',
      distractors: [
        { text: 'Reimbursements must be a flat monthly allowance', feedback: 'A flat allowance with no accounting is a nonaccountable plan.' },
        { text: 'Reimbursements must be reported in box 1 of Form W-2', feedback: 'Accountable plan amounts are excluded from wages.' },
        { text: 'The plan must be filed with the IRS', feedback: 'No filing is required; it must meet the three requirements.' }
      ]
    },
    {
      id: 'ea2-records-advising-c7',
      prompt: 'A contractor had an average of 42 full-time employees plus part-timers equal to 12 full-time equivalents in 2024. For 2025, which is correct?',
      correct: 'It is an applicable large employer and must file Forms 1094-C and 1095-C',
      explanation: '§4980H and §6056 (IRS ALE guidance): 50 or more full-time employees including FTEs in the prior year makes an ALE. 42 + 12 = 54.',
      distractors: [
        { text: 'It is not an ALE because it has fewer than 50 full-time employees', feedback: 'Full-time equivalents from part-time hours count toward the 50.' },
        { text: 'It must file Forms 1094-B and 1095-B only', feedback: 'ALEs report on the C forms.' },
        { text: 'ALE status depends on having 100 or more employees', feedback: 'The threshold is 50, including FTEs.' }
      ]
    },
    {
      id: 'ea2-records-advising-c8',
      prompt: 'A U.S. corporation is 30% owned by a foreign person and paid that owner management fees. What information return applies?',
      correct: 'Form 5472, attached to Form 1120',
      explanation: '§6038A (Form 5472 instructions): a 25% foreign-owned U.S. corporation reports reportable transactions with foreign related parties. The penalty for failure is $25,000 per form.',
      distractors: [
        { text: 'Form 5471', feedback: '5471 is for U.S. persons with interests in foreign corporations — the reverse situation.' },
        { text: 'Form 8938', feedback: '8938 reports specified foreign financial assets of certain taxpayers.' },
        { text: 'None, because the owner holds less than 50%', feedback: 'The threshold is 25%.' }
      ]
    },
    {
      id: 'ea2-records-advising-c9',
      prompt: 'A sole proprietor with modest business income buys a $60,000 machine in 2025 and wants the deduction to reduce income to zero without creating a loss. Which is the better fit?',
      correct: '§179 for the amount needed, depreciating the rest normally',
      explanation: 'Form 4562 instructions: §179 is elected asset by asset in any amount up to the limit and is capped at business income. Bonus applies to the whole class unless the taxpayer elects out of the class, and can create a loss.',
      distractors: [
        { text: 'Bonus depreciation, which can be taken on part of one asset', feedback: 'Bonus applies to all of the asset\'s basis (by class) unless elected out; it cannot be taken in a chosen partial amount.' },
        { text: 'Expense it under the de minimis safe harbor', feedback: 'The de minimis safe harbor is $2,500 per item without an AFS.' },
        { text: 'Defer the purchase to 2026 to get a larger deduction', feedback: 'Delaying does not increase the deduction; timing is a planning choice, not a requirement.' }
      ]
    },
    {
      id: 'ea2-records-advising-c10',
      prompt: 'A client files a timely extension for her calendar-year 2025 Schedule C but pays nothing until she files in August 2026. Which is correct?',
      correct: 'No failure-to-file penalty, but failure-to-pay penalty and interest from April 15, 2026',
      explanation: '§6651 (Form 4868 instructions): an extension extends the time to file, not to pay. The failure-to-pay penalty is 0.5% per month of unpaid tax, plus interest.',
      distractors: [
        { text: 'No penalties, because the extension was timely', feedback: 'The extension does not cover payment.' },
        { text: 'A failure-to-file penalty of 5% per month', feedback: 'The return was filed within the extension, so there is no failure-to-file penalty.' },
        { text: 'Interest only, no penalty', feedback: 'Unless at least 90% was paid by the due date, the failure-to-pay penalty applies too.' }
      ]
    }
  ],
  // Extra exam-style questions (Dec 28, 2026), written for 2026 law. Used by the weekly
  // mixed review and the practice exam, not the lesson. taxYear marks a figure that
  // changes by year: recheck those in April against the PSI bulletin and IRS forms.
  bank: [
    {
      id: "ea2-records-advising-b1",
      prompt: "How long must an employer keep employment tax records?",
      correct: "At least 4 years after the tax is due or paid, whichever is later",
      explanation: "Pub 15: employment tax records must be kept at least 4 years.",
      distractors: [
        { text: "3 years from the date filed", feedback: "That is the general rule for income tax returns." },
        { text: "7 years", feedback: "7 years applies to bad debt and worthless securities claims." },
        { text: "Until the business closes", feedback: "4 years is the rule." }
      ]
    },
    {
      id: "ea2-records-advising-b2",
      prompt: "When is Form 941 for the April to June quarter due?",
      correct: "July 31",
      explanation: "Form 941 is due the last day of the month after the quarter ends (April 30, July 31, October 31, January 31). Employers who deposited everything on time get 10 more days.",
      distractors: [
        { text: "July 15", feedback: "941 is due at the end of the month." },
        { text: "June 30", feedback: "That is the last day of the quarter itself." },
        { text: "August 15", feedback: "Without timely deposits, the date is July 31." }
      ]
    },
    {
      id: "ea2-records-advising-b3",
      prompt: "An employer's lookback period showed $42,000 of total employment taxes. What deposit schedule applies for the current year?",
      correct: "Monthly, by the 15th of the next month",
      explanation: "Pub 15: $50,000 or less in the lookback period means monthly depositor. More than $50,000 means semiweekly.",
      distractors: [
        { text: "Semiweekly", feedback: "That applies above $50,000." },
        { text: "Quarterly with Form 941", feedback: "Only employers with less than $2,500 of tax for the quarter may pay with the return." },
        { text: "Annually with Form 944", feedback: "Form 944 needs IRS notice and very small payrolls." }
      ]
    },
    {
      id: "ea2-records-advising-b4",
      prompt: "A monthly depositor builds up $105,000 of employment tax liability on one payday. What happens?",
      correct: "It must deposit by the next business day and becomes a semiweekly depositor",
      explanation: "Pub 15: the $100,000 next-day deposit rule applies to all depositors. A monthly depositor that hits it becomes semiweekly for the rest of that year and the next.",
      distractors: [
        { text: "Nothing changes; deposit by the 15th of next month", feedback: "The $100,000 rule overrides the monthly schedule." },
        { text: "It must deposit within 3 business days", feedback: "The deadline is the next business day." },
        { text: "It may pay with Form 941 at quarter-end", feedback: "Paying with the return is only for small amounts." }
      ]
    },
    {
      id: "ea2-records-advising-b5",
      prompt: "The owner of a small company signs checks and decides which bills get paid. He chose to pay suppliers instead of depositing withheld payroll taxes. What may apply to him personally?",
      correct: "The trust fund recovery penalty, equal to 100% of the unpaid withheld taxes",
      explanation: "\u00a76672: a responsible person who willfully fails to pay over trust fund taxes (income tax withheld and the employee share of FICA) is personally liable.",
      distractors: [
        { text: "Nothing; only the corporation owes the tax", feedback: "Responsible persons can be personally liable." },
        { text: "A 5% failure-to-deposit penalty only", feedback: "Failure-to-deposit penalties hit the employer; \u00a76672 reaches the person." },
        { text: "The employer share of FICA only", feedback: "The penalty covers trust fund taxes: withheld income tax and the employee share of FICA." }
      ]
    },
    {
      id: "ea2-records-advising-b6",
      prompt: "An employer in a state with no credit reduction has 3 employees who each earned $30,000. It paid its state unemployment tax on time. What is its FUTA tax?",
      correct: "$126",
      explanation: "FUTA is 6.0% on the first $7,000 per employee, less up to a 5.4% credit for state tax = 0.6% x $7,000 = $42 per employee x 3.",
      distractors: [
        { text: "$1,260", feedback: "This uses 6.0% on $7,000 for 3 employees without the state credit." },
        { text: "$540", feedback: "This uses 0.6% of all wages; FUTA applies only to the first $7,000 per employee." },
        { text: "$42", feedback: "$42 is per employee; there are 3 employees." }
      ]
    },
    {
      id: "ea2-records-advising-b7",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "For 2026, when must a payment app or card processor (a third-party settlement organization) file Form 1099-K for a payee?",
      correct: "When payments are more than $20,000 and there are more than 200 transactions",
      explanation: "The 2025 tax law put back the $20,000 and 200-transaction thresholds for third-party networks, reversing the planned $600 rule. Payment card transactions are reported at any amount.",
      distractors: [
        { text: "When payments are more than $600, at any number of transactions", feedback: "The $600 rule was repealed." },
        { text: "When payments are more than $2,500", feedback: "That was a phase-in amount that was repealed." },
        { text: "When payments are more than $5,000", feedback: "That was a phase-in amount that was repealed." }
      ]
    },
    {
      id: "ea2-records-advising-b8",
      prompt: "A contractor won't give a W-9 with a taxpayer identification number. What must the business do when it pays him?",
      correct: "Withhold backup withholding at 24% and deposit it",
      explanation: "\u00a73406: backup withholding is 24%. It is reported on Form 945 and on the 1099.",
      distractors: [
        { text: "Withhold 10%", feedback: "The rate is 24%." },
        { text: "Withhold 30%", feedback: "30% is for certain payments to foreign persons." },
        { text: "Nothing, as long as a 1099 is filed", feedback: "Backup withholding is required when no TIN is given." }
      ]
    },
    {
      id: "ea2-records-advising-b9",
      prompt: "A partnership under the centralized audit rules finds an error on a return it already filed. How does it correct it?",
      correct: "File an administrative adjustment request (AAR), not amended K-1s",
      explanation: "Form 1065 instructions: BBA partnerships that did not elect out correct filed returns with an AAR (Form 8082, or an electronic AAR).",
      distractors: [
        { text: "File an amended Form 1065 and amended K-1s", feedback: "That is for partnerships that elected out of the BBA rules." },
        { text: "Each partner files Form 1040-X", feedback: "Partners don't fix partnership items directly." },
        { text: "Nothing can be done until the IRS audits", feedback: "AARs exist so the partnership can fix the error itself." }
      ]
    },
    {
      id: "ea2-records-advising-b10",
      prompt: "Which partnership can elect out of the centralized audit rules?",
      correct: "One with 5 individual partners and an S corporation partner",
      explanation: "\u00a76221(b): a partnership with 100 or fewer partners, all eligible (individuals, C and S corporations, foreign entities that would be corporations, estates of deceased partners), may elect out on Schedule B-2.",
      distractors: [
        { text: "One with an LLC partner taxed as a partnership", feedback: "Partnerships are not eligible partners." },
        { text: "One with a trust as a partner", feedback: "Trusts (other than a deceased partner's estate) are not eligible." },
        { text: "One with 150 individual partners", feedback: "The limit is 100 partners." }
      ]
    },
    {
      id: "ea2-records-advising-b11",
      prompt: "A client failed to depreciate a business asset for 3 years and finds out in the 4th year. What is the usual fix?",
      correct: "File Form 3115 to change accounting method and take the missed depreciation as a \u00a7481(a) adjustment",
      explanation: "Rev. Proc. 2015-13 and the automatic change list: using an impermissible method for 2 or more years is a method of accounting. A \u00a7481(a) catch-up lets the taxpayer claim it without amending. (Amending is possible if only one return is involved.)",
      distractors: [
        { text: "Amend all 3 years only", feedback: "After 2 or more years, it is a method change, so Form 3115 is used." },
        { text: "The depreciation is lost forever", feedback: "It can be recovered." },
        { text: "Deduct all of it this year without any filing", feedback: "The change needs Form 3115." }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
