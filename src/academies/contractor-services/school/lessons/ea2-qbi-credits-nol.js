// Sources checked (2026-12-16) — exam law: IRC, forms and publications as amended
// through Dec 31, 2025; questions relate to calendar year 2025 unless stated.
//   PSI SEE Candidate Information Bulletin (rev. Oct 9, 2026): https://test-takers.psigov.us/api/content/bulletin/12238
//   Instructions for Form 8995 (2025): threshold $197,300 / $394,600 MFJ: https://www.irs.gov/instructions/i8995
//   Instructions for Form 8995-A (2025): phase-in ends $247,300 / $494,600 MFJ; 50% W-2 wages or
//     25% W-2 wages + 2.5% UBIA: https://www.irs.gov/instructions/i8995a
//   Instructions for Form 3800: https://www.irs.gov/instructions/i3800
//   Instructions for Form 8826 (disabled access credit): https://www.irs.gov/forms-pubs/about-form-8826
//   Instructions for Form 6765 (research credit, payroll tax election): https://www.irs.gov/instructions/i6765
//   Instructions for Form 8941 (small employer health insurance premiums credit): https://www.irs.gov/instructions/i8941
//   Pub 536 / Form 172 instructions (NOL; 80% limit, no carryback except farming): https://www.irs.gov/instructions/i172
//   Pub 15 (2025) deposit rules; Form 940 instructions (FUTA): https://www.irs.gov/publications/p15 , https://www.irs.gov/instructions/i940
// Every figure in a scenario is made up. No real names.

export const lesson = {
  id: 'ea2-qbi-credits-nol',
  title: 'EA Part 2: QBI deduction, business credits, NOLs and employment taxes',
  subject: 'tax',
  part: 'ea2',
  stage: 'file',
  order: 7,
  summary:
    'Review notes and exam-style questions on the qualified business income deduction for 2025, the general business credits most often tested, net operating losses, and employment tax deposits and penalties.',
  terms: ['form-941', 'reasonable-compensation'],
  sections: [
    {
      heading: 'QBI deduction (§199A) for 2025',
      text:
        "- Up to 20% of qualified business income from each trade or business, limited overall to 20% of taxable income minus net capital gain.\n- QBI excludes: S corporation wages paid to the owner, guaranteed payments, capital gains, most interest and dividends. A net QBI loss carries forward.\n- Threshold (taxable income before QBI) for 2025: $197,300 ($394,600 MFJ). At or below: no wage/UBIA limit and SSTBs qualify; Form 8995 may be used.\n- Phase-in ends at $247,300 ($494,600 MFJ). Above that: QBI deduction for each business limited to the greater of 50% of W-2 wages, or 25% of W-2 wages + 2.5% of UBIA; an SSTB gets no deduction.\n- SSTBs: health, law, accounting, actuarial science, performing arts, consulting, athletics, financial and brokerage services, and any business whose principal asset is the reputation or skill of its owners/employees. Engineering and architecture are NOT SSTBs.\n- UBIA: unadjusted basis immediately after acquisition of depreciable property still within its depreciable period (later of 10 years or the last full year of its MACRS recovery period)."
    },
    {
      heading: 'General business credits',
      text:
        "- Most business credits combine on Form 3800; unused credit carries back 1 year and forward 20.\n- Disabled access credit (Form 8826): eligible small business (prior-year gross receipts ≤ $1 million or ≤ 30 full-time employees); 50% of eligible access expenditures over $250 up to $10,250 — maximum $5,000.\n- Research credit (Form 6765): a qualified small business (gross receipts under $5 million and none before the 5-year period ending with the current year) can elect to apply up to $500,000 against payroll taxes.\n- Small employer health insurance premiums credit (Form 8941): fewer than 25 FTEs, average wages under the indexed limit, employer pays at least 50% of employee-only premiums through a SHOP Marketplace; up to 50% of premiums (35% for tax-exempt employers); available for 2 consecutive years.\n- Foreign tax credit: corporations use Form 1118."
    },
    {
      heading: 'Net operating losses',
      text:
        "- NOLs arising in tax years beginning after 2020: no carryback (except farming losses, 2 years); carry forward indefinitely.\n- Deduction of post-2017 NOLs is limited to 80% of taxable income figured without the NOL deduction. Pre-2018 NOLs are not subject to the 80% limit.\n- Individual NOLs exclude nonbusiness deductions in excess of nonbusiness income (Form 172)."
    },
    {
      heading: 'Employment taxes',
      text:
        "- Deposit schedule from the lookback period (the 4 quarters ending June 30 of the prior year): $50,000 or less of 941 taxes → monthly; more → semiweekly.\n- $100,000 or more accumulated on any day → deposit by the next business day (and become semiweekly).\n- Less than $2,500 for the quarter → may pay with Form 941.\n- FUTA: 6.0% on the first $7,000 per employee; credit up to 5.4% for state unemployment paid (net 0.6%), less in credit-reduction states. Form 940 annually.\n- Trust fund recovery penalty (§6672): responsible persons who willfully fail to pay withheld income and employee FICA taxes are personally liable for 100% of them."
    }
  ],
  resources: [
    { label: 'Instructions for Form 8995', url: 'https://www.irs.gov/instructions/i8995' },
    { label: 'Instructions for Form 8995-A', url: 'https://www.irs.gov/instructions/i8995a' },
    { label: 'Instructions for Form 3800', url: 'https://www.irs.gov/instructions/i3800' },
    { label: 'Instructions for Form 6765', url: 'https://www.irs.gov/instructions/i6765' },
    { label: 'Instructions for Form 8941', url: 'https://www.irs.gov/instructions/i8941' },
    { label: 'Instructions for Form 172 (NOLs)', url: 'https://www.irs.gov/instructions/i172' },
    { label: 'Pub 15, Employer\'s Tax Guide', url: 'https://www.irs.gov/publications/p15' },
    { label: "Video (Tom Norton, EA Tax Training, free; 2026 series = 2025 law, so check any dollar amounts): Part 2, video 4: at-risk and passive losses, business credits", url: "https://www.youtube.com/watch?v=NNQ-9AvclU4" }
  ],
  practice: [
    {
      id: 'ea2-qbi-credits-nol-p1',
      prompt:
        'For 2025, a single taxpayer has taxable income before the QBI deduction of $120,000, including $80,000 of QBI from a Schedule C and no capital gains. What is the QBI deduction?',
      correct: '$16,000',
      explanation: 'Form 8995 instructions (2025): below the $197,300 threshold, the deduction is 20% of QBI ($16,000), limited to 20% of taxable income ($24,000).',
      distractors: [
        { text: '$24,000', feedback: 'That is the taxable income limit; the deduction is the smaller of the two.' },
        { text: '$8,000', feedback: 'The rate is 20%, not 10%.' },
        { text: '$0, because Schedule C income does not qualify', feedback: 'Sole proprietorship income is QBI.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-p2',
      prompt: 'Which business is NOT a specified service trade or business for the QBI deduction?',
      correct: 'A structural engineering firm',
      explanation: '§199A(d)(2) and Reg. §1.199A-5: engineering and architecture were specifically left out of the SSTB list.',
      distractors: [
        { text: 'A law practice', feedback: 'Law is an SSTB.' },
        { text: 'A medical practice', feedback: 'Health services are an SSTB.' },
        { text: 'An accounting firm', feedback: 'Accounting is an SSTB.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-p3',
      prompt:
        'A C corporation has 2025 taxable income of $100,000 before any NOL deduction and a $150,000 NOL carryforward from 2022. How much NOL can it deduct in 2025?',
      correct: '$80,000, carrying $70,000 forward',
      explanation: '§172(a)(2) (Form 1120 / Pub 536): post-2017 NOLs are limited to 80% of taxable income figured without the NOL deduction; the rest carries forward indefinitely.',
      distractors: [
        { text: '$100,000', feedback: 'The 80% limit applies to post-2017 NOLs.' },
        { text: '$150,000, creating a new NOL', feedback: 'An NOL carryforward cannot be used beyond the 80% limit.' },
        { text: '$80,000, with the rest expiring after 20 years', feedback: 'Post-2017 NOLs carry forward indefinitely.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-p4',
      prompt: 'An employer reported $40,000 of total Form 941 taxes during its lookback period. What is its 2025 deposit schedule?',
      correct: 'Monthly',
      explanation: 'Pub 15: $50,000 or less of taxes in the lookback period means monthly deposits (unless the $100,000 next-day rule is triggered).',
      distractors: [
        { text: 'Semiweekly', feedback: 'Semiweekly applies when the lookback total is more than $50,000.' },
        { text: 'Quarterly with Form 941', feedback: 'Paying with the return is allowed only if the quarter\'s liability is under $2,500.' },
        { text: 'Annually with Form 944', feedback: 'Form 944 is only for employers the IRS has notified to file it.' }
      ]
    },
    {
      type: 'written',
      id: "ea2-qbi-credits-nol-hands-on",
      prompt: "Hands-on: complete Form 8995-A (QBI) for this married couple.",
      scenario: "Made-up clients, married filing jointly, 2026. Taxable income before the QBI deduction: $480,000, with no net capital gain. One business: a general contractor (not a specified service), QBI $300,000, W-2 wages paid $80,000, qualified property (UBIA) $200,000. Threshold $403,500; phase-in range $150,000. Find: (1) 20% of QBI. (2) the wage and property limit. (3) the phase-in reduction and the final deduction. (4) the overall 20% of taxable income cap.",
      modelAnswer: "(1) 20% x $300,000 = $60,000.\n(2) Greater of 50% x $80,000 = $40,000, or 25% x $80,000 + 2.5% x $200,000 = $20,000 + $5,000 = $25,000. Limit = $40,000.\n(3) Taxable income is $76,500 over the threshold. $76,500 / $150,000 = 51% of the way. The difference ($60,000 - $40,000 = $20,000) x 51% = $10,200 reduction. Deduction = $60,000 - $10,200 = $49,800.\n(4) Cap = 20% x $480,000 = $96,000. The deduction is $49,800.",
      keyPoints: [
        "20% of QBI is $60,000",
        "Wage limit is $40,000 (50% of wages beats wages plus property)",
        "51% phase-in gives a $10,200 reduction and a $49,800 deduction",
        "Checks the 20% of taxable income cap ($96,000)"
      ]
    }
  ],
  check: [
    {
      id: 'ea2-qbi-credits-nol-c1',
      prompt:
        'For 2025, a married couple filing jointly has taxable income of $600,000. Their non-SSTB partnership share: QBI $300,000, W-2 wages $80,000, UBIA $400,000. What is the QBI deduction (no capital gains)?',
      correct: '$40,000',
      explanation: 'Form 8995-A (2025): above $494,600 the full limit applies. 20% × $300,000 = $60,000, limited to the greater of 50% × $80,000 = $40,000 or 25% × $80,000 + 2.5% × $400,000 = $30,000.',
      distractors: [
        { text: '$60,000', feedback: 'Above the phase-in range, the W-2 wage/UBIA limit applies in full.' },
        { text: '$30,000', feedback: 'The limit is the greater of the two tests, not the lesser.' },
        { text: '$120,000', feedback: 'That is 20% of taxable income, the overall cap — not the business limit.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-c2',
      prompt: 'For 2025, a single management consultant has taxable income of $300,000 (before QBI), all from her consulting Schedule C. What is her QBI deduction?',
      correct: '$0',
      explanation: 'Form 8995-A instructions (2025): consulting is an SSTB, and her taxable income exceeds the $247,300 top of the phase-in range, so no QBI from the SSTB is allowed.',
      distractors: [
        { text: '$60,000', feedback: 'SSTB income does not qualify above the phase-in range.' },
        { text: 'A partial deduction, phased in over the range', feedback: 'She is above the range entirely, not within it.' },
        { text: '$60,000, limited by W-2 wages', feedback: 'The wage limit does not rescue an SSTB above the range.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-c3',
      prompt: 'An S corporation shareholder receives $90,000 of W-2 wages and a $150,000 K-1 share of ordinary business income. What is his QBI from this business?',
      correct: '$150,000',
      explanation: 'Reg. §1.199A-3(b)(2)(ii)(H): reasonable compensation paid to an S corporation shareholder is not QBI. The wages do count as W-2 wages of the business for the limitation.',
      distractors: [
        { text: '$240,000', feedback: 'Wages paid to the shareholder are excluded from QBI.' },
        { text: '$90,000', feedback: 'The wages are the part that is excluded.' },
        { text: '$60,000', feedback: 'Wages are not subtracted from the K-1 amount again; it already reflects the wage deduction.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-c4',
      prompt: 'An eligible small business spends $8,000 to make its office accessible to people with disabilities. What is the disabled access credit?',
      correct: '$3,875',
      explanation: '§44 (Form 8826): 50% of eligible expenditures over $250 and up to $10,250. ($8,000 − $250) × 50%.',
      distractors: [
        { text: '$4,000', feedback: 'The first $250 of expenditures is excluded.' },
        { text: '$5,000', feedback: '$5,000 is the maximum, reached at $10,250 of expenditures.' },
        { text: '$8,000', feedback: 'The credit is 50% of eligible expenditures above $250.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-c5',
      prompt: 'A 3-year-old startup with $2 million of gross receipts has a research credit but no income tax liability. What can it do?',
      correct: 'Elect to apply up to $500,000 of the credit against its employer payroll taxes',
      explanation: '§41(h) (Form 6765 instructions): a qualified small business (gross receipts under $5 million; no receipts before the 5-year period) may elect the payroll tax credit, up to $500,000 for tax years beginning after 2022, applied on Form 8974 with Form 941.',
      distractors: [
        { text: 'Receive a cash refund of the full credit', feedback: 'The research credit is not generally refundable; the payroll election is the relief for small startups.' },
        { text: 'Nothing; it must carry the credit forward', feedback: 'It may carry it forward, but it also qualifies for the payroll tax election.' },
        { text: 'Apply up to $250,000 against payroll taxes', feedback: '$250,000 was the limit before the Inflation Reduction Act raised it to $500,000.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-c6',
      prompt: 'Which is a requirement for the small employer health insurance premiums credit?',
      correct: 'Paying at least 50% of employee-only premium costs for coverage bought through a SHOP Marketplace',
      explanation: '§45R (Form 8941 instructions): fewer than 25 FTEs, average wages under the indexed limit, a uniform contribution of at least 50%, and SHOP coverage. The credit is available for 2 consecutive years.',
      distractors: [
        { text: 'Having 50 or more full-time employees', feedback: '50 is the applicable large employer threshold; this credit requires fewer than 25 FTEs.' },
        { text: 'Paying 100% of family premiums', feedback: 'The requirement is at least 50% of the employee-only cost.' },
        { text: 'Claiming it in any number of years', feedback: 'It is limited to 2 consecutive tax years.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-c7',
      prompt: 'An unused general business credit for 2025 can be carried…',
      correct: 'Back 1 year and forward 20 years',
      explanation: '§39(a) (Form 3800 instructions).',
      distractors: [
        { text: 'Back 2 years and forward 20 years', feedback: 'Two years back is the farming NOL rule.' },
        { text: 'Forward indefinitely only', feedback: 'That is the post-2020 NOL rule.' },
        { text: 'Back 3 years and forward 5 years', feedback: 'That is the corporate capital loss rule.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-c8',
      prompt: 'A monthly depositor accumulates $105,000 of employment taxes on a Tuesday payday. When must it deposit?',
      correct: 'By Wednesday, the next business day, and it becomes a semiweekly depositor',
      explanation: 'Pub 15: the $100,000 next-day deposit rule overrides the regular schedule; a monthly depositor that triggers it becomes semiweekly for the rest of the year and the next year.',
      distractors: [
        { text: 'By the 15th of next month', feedback: 'The $100,000 rule overrides the monthly schedule.' },
        { text: 'By Friday', feedback: 'Friday is the semiweekly date for Saturday–Tuesday paydays, but the $100,000 rule requires next-day deposit.' },
        { text: 'With the quarterly Form 941', feedback: 'Only liabilities under $2,500 for the quarter can be paid with the return.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-c9',
      prompt: 'A company withheld income tax and employee FICA but used the money to pay suppliers. Who can be held personally liable for those taxes?',
      correct: 'Any responsible person who willfully failed to pay them over',
      explanation: '§6672 (Pub 15): the trust fund recovery penalty equals 100% of the unpaid trust fund taxes and can be assessed against owners, officers or employees with authority who acted willfully.',
      distractors: [
        { text: 'No one; only the company is liable', feedback: 'The trust fund recovery penalty reaches responsible individuals.' },
        { text: 'Only the payroll service', feedback: 'Anyone responsible and willful can be liable, including owners and officers.' },
        { text: 'Only the shareholders, in proportion to ownership', feedback: 'Liability follows responsibility and willfulness, not ownership share.' }
      ]
    },
    {
      id: 'ea2-qbi-credits-nol-c10',
      prompt: 'An employer in a state with no credit reduction pays all state unemployment tax on time. What is the net FUTA tax per employee earning $30,000?',
      correct: '$42',
      explanation: 'Form 940 instructions: 6.0% on the first $7,000 = $420, less the maximum 5.4% credit ($378) = $42 (0.6%).',
      distractors: [
        { text: '$420', feedback: 'The 5.4% credit for state unemployment tax paid reduces it.' },
        { text: '$180', feedback: 'FUTA applies only to the first $7,000 of wages.' },
        { text: '$0', feedback: 'The credit is at most 5.4%, leaving 0.6%.' }
      ]
    }
  ],
  // Extra exam-style questions (Dec 28, 2026), written for 2026 law. Used by the weekly
  // mixed review and the practice exam, not the lesson. taxYear marks a figure that
  // changes by year: recheck those in April against the PSI bulletin and IRS forms.
  bank: [
    {
      id: "ea2-qbi-credits-nol-b1",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "For 2026, a single filer (not married filing jointly) avoids the wage, property and specified-service limits on the QBI deduction if taxable income before the deduction is at or below what amount?",
      correct: "$201,750",
      explanation: "Rev. Proc. 2025-32: the 2026 threshold is $201,750 ($403,500 married filing jointly). Above the threshold, the limits phase in.",
      distractors: [
        { text: "$197,300", feedback: "That was the 2025 threshold." },
        { text: "$191,950", feedback: "That was the 2024 threshold." },
        { text: "$403,500", feedback: "That is the married filing jointly threshold." }
      ]
    },
    {
      id: "ea2-qbi-credits-nol-b2",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "Starting in 2026, over what range above the threshold do the QBI wage limit and specified-service limit phase in?",
      correct: "$75,000 for most filers; $150,000 for married filing jointly",
      explanation: "The 2025 tax law widened the phase-in range from $50,000/$100,000 to $75,000/$150,000 for tax years beginning after 2025.",
      distractors: [
        { text: "$50,000 for most filers; $100,000 for married filing jointly", feedback: "That was the range through 2025." },
        { text: "$100,000 for every filing status", feedback: "The range depends on filing status." },
        { text: "There is no phase-in; the limits apply in full right above the threshold", feedback: "There is a phase-in range." }
      ]
    },
    {
      id: "ea2-qbi-credits-nol-b3",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "In 2026, a taxpayer who materially participates in a business has $1,500 of QBI from it. Taxable income is well above $1,500, and there are no other QBI items. What is the QBI deduction?",
      correct: "$400",
      explanation: "The 2025 tax law added a minimum deduction for tax years beginning after 2025: $400 for a taxpayer with at least $1,000 of QBI from active businesses they materially participate in (indexed after 2026). 20% x $1,500 = $300, so the $400 minimum applies. Confirm the 2026 Form 8995 instructions.",
      distractors: [
        { text: "$300", feedback: "20% of QBI is lower than the new $400 minimum." },
        { text: "$0", feedback: "The deduction is allowed." },
        { text: "$1,000", feedback: "$1,000 is the QBI amount needed for the minimum to apply, not the deduction." }
      ]
    },
    {
      id: "ea2-qbi-credits-nol-b4",
      prompt: "A married couple filing jointly has taxable income above the phase-in range. Their non-service business has $400,000 of QBI and pays $100,000 of W-2 wages, with no qualified property. What is the QBI deduction?",
      correct: "$50,000",
      explanation: "\u00a7199A(b)(2): above the range, the deduction is the lesser of 20% of QBI ($80,000) or the greater of 50% of W-2 wages ($50,000) or 25% of wages plus 2.5% of property ($25,000).",
      distractors: [
        { text: "$80,000", feedback: "Above the range, the wage limit applies." },
        { text: "$25,000", feedback: "Use the greater of the two wage tests." },
        { text: "$0", feedback: "A non-service business still gets the deduction, subject to the wage limit." }
      ]
    },
    {
      id: "ea2-qbi-credits-nol-b5",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "In 2026, a single consultant (a specified service business) has $300,000 of taxable income, all from the business. What is the QBI deduction?",
      correct: "$0, because income is above the top of the phase-in range ($276,750)",
      explanation: "\u00a7199A(d)(3): a specified service business gets no QBI deduction once taxable income is past the threshold plus the phase-in range. $201,750 + $75,000 = $276,750 for 2026.",
      distractors: [
        { text: "$60,000", feedback: "A specified service business above the range gets nothing." },
        { text: "$40,350", feedback: "That would be 20% of the threshold, which is not a rule." },
        { text: "A partial deduction, because 2026 widened the range", feedback: "Even with the wider range, $300,000 is above the top." }
      ]
    },
    {
      id: "ea2-qbi-credits-nol-b6",
      prompt: "Which of these counts as qualified business income?",
      correct: "An S corporation's ordinary business income on the owner's K-1",
      explanation: "\u00a7199A(c): QBI leaves out reasonable pay from an S corporation, guaranteed payments, investment items like capital gains, and most interest income.",
      distractors: [
        { text: "W-2 wages the S corporation pays the owner", feedback: "Reasonable pay is not QBI." },
        { text: "A partner's guaranteed payments for services", feedback: "Guaranteed payments are not QBI." },
        { text: "Long-term capital gain from selling stock", feedback: "Capital gains are not QBI." }
      ]
    },
    {
      id: "ea2-qbi-credits-nol-b7",
      prompt: "A client has a $100,000 NOL carryforward from 2023. 2026 taxable income before the NOL deduction is $90,000. How much NOL can be used in 2026?",
      correct: "$72,000, with $28,000 carried forward",
      explanation: "\u00a7172(a)(2): NOLs from years after 2020 can offset only 80% of taxable income (figured without the NOL deduction). 80% x $90,000 = $72,000. The rest carries forward with no time limit.",
      distractors: [
        { text: "$90,000", feedback: "The 80% limit applies to NOLs arising after 2017." },
        { text: "$100,000", feedback: "The deduction can't be more than 80% of taxable income." },
        { text: "$72,000, and the rest expires", feedback: "Post-2017 NOLs carry forward with no time limit." }
      ]
    },
    {
      id: "ea2-qbi-credits-nol-b8",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "In 2026, a single taxpayer has a $300,000 net loss from businesses and $400,000 of wages and interest. How much of the business loss can offset other income this year?",
      correct: "$256,000; the extra $44,000 becomes an NOL carryforward",
      explanation: "\u00a7461(l), made permanent in 2025: for 2026, the excess business loss limit is $256,000 ($512,000 married filing jointly). The disallowed amount is treated as an NOL carryforward.",
      distractors: [
        { text: "$300,000", feedback: "Losses over the excess business loss limit are not allowed this year." },
        { text: "$313,000, so all of it", feedback: "$313,000 was the 2025 limit; the 2026 amount is $256,000." },
        { text: "$3,000", feedback: "$3,000 is the limit for net capital losses, not business losses." }
      ]
    },
    {
      id: "ea2-qbi-credits-nol-b9",
      prompt: "How long may unused general business credits be carried?",
      correct: "Back 1 year and forward 20 years",
      explanation: "\u00a739(a): unused general business credits carry back 1 year and forward 20 years (Form 3800).",
      distractors: [
        { text: "Back 2 years and forward 5 years", feedback: "Those are not the credit carryover periods." },
        { text: "Forward with no time limit only", feedback: "There is a 1-year carryback and a 20-year carryforward." },
        { text: "Back 3 years and forward 15 years", feedback: "Those are not the credit carryover periods." }
      ]
    },
    {
      id: "ea2-qbi-credits-nol-b10",
      prompt: "To claim the work opportunity credit for a new hire, what must the employer do?",
      correct: "File Form 8850 with the state workforce agency within 28 days after the employee starts work",
      explanation: "Form 8850 instructions: certification must be requested within 28 days of the start date. The credit is then claimed on Form 5884.",
      distractors: [
        { text: "Attach Form 8850 to the employer's income tax return", feedback: "Form 8850 goes to the state agency, not the IRS." },
        { text: "File Form 8850 within one year after hiring", feedback: "The deadline is 28 days." },
        { text: "Nothing; the credit is automatic for qualifying hires", feedback: "Certification is required." }
      ]
    },
    {
      id: "ea2-qbi-credits-nol-b11",
      prompt: "Which is a requirement for the small employer health insurance credit (Form 8941)?",
      correct: "The employer pays at least 50% of the premium for employee-only coverage, and the coverage is bought through the SHOP Marketplace",
      explanation: "\u00a745R: also fewer than 25 full-time equivalent employees and average annual wages under an inflation-adjusted limit. The credit is available for 2 consecutive years.",
      distractors: [
        { text: "The employer has fewer than 50 full-time employees", feedback: "The limit is fewer than 25 full-time equivalents." },
        { text: "The employer pays 100% of premiums", feedback: "At least 50% is required." },
        { text: "Coverage can be any group plan", feedback: "Coverage generally must be bought through SHOP." }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
