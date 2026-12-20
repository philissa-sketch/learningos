// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://www.sba.gov/funding-programs/loans/7a-loans
//     (SBA: standard 7(a) up to $5 million; uses incl. working capital, equipment, real estate, refinancing;
//      Working Capital Pilot up to $5 million as a monitored line of credit; documents vary by lender and
//      loan size; WCP borrowers should produce timely, accurate financial statements and AR/AP agings)
//   https://www.sba.gov/partners/lenders/7a-loan-program/types-7a-loans
//     (SBA lender page: Standard 7(a) $350,001–$5 million, 75% max guarantee; 7(a) Small up to $350,000;
//      SBA Express up to $500,000, 50% guarantee; CAPLines — Seasonal, Contract, Builders, Working —
//      generally up to 10 years, Builders 60 months plus construction time; WCP up to $5,000,000)
//   https://www.sba.gov/funding-programs/loans/504-loans
//     (504: through Certified Development Companies; real estate and long-life equipment; not for working
//      capital or inventory. The page states two different maximums, so the lesson gives none.)
//   https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf
//     (bank lines of credit support bonding capacity in a slow-collection month)
// Not verified: CAPLines maximum amount and guarantee share (SBA pages checked do not state them);
// personal-guarantee thresholds. The lesson does not state them.

// Level 2, lesson 6.
export const lesson = {
  id: 'l2-loans',
  title: 'Bank financing for contractors: lines, loans and the lender package',
  subject: 'bookkeeping',
  part: 'l2',
  stage: 'bid',
  order: 6,
  summary:
    'What a line of credit is for and what term and equipment loans are for, the SBA programs a small contractor may hear about (7(a), CAPLines, the Working Capital Pilot, 504), what a lender package typically contains, and why the books decide how fast it moves.',
  terms: ['line-of-credit', 'term-loan', 'sba-7a-loan', 'caplines', 'debt-schedule', 'personal-guarantee'],
  sections: [
    {
      heading: 'Match the loan to the need',
      text:
        "• Line of credit: a revolving limit to cover timing gaps — payroll and materials before a GC pays, retainage held for months. Draw, repay as receivables collect, draw again. Usually renewed yearly, often secured by receivables.\n• Term loan: a fixed amount repaid over years, for something that lasts — a vehicle, equipment, a building, or to replace expensive short-term debt.\n• Equipment loan or lease: a term loan secured by the equipment itself.\n\nThe classic mistake is buying long-lived equipment with operating cash or with the line of credit. Cash and working capital fall, and the surety sees it. Matching long-term assets with long-term financing protects working capital."
    },
    {
      heading: 'SBA-guaranteed options (verify before quoting)',
      text:
        "SBA does not lend directly in these programs; it guarantees part of a bank's loan, which lets a bank lend to a business it might otherwise decline. As listed by SBA in December 2026:\n\n• Standard 7(a): up to $5 million for working capital, equipment, real estate, refinancing and more.\n• 7(a) Small (up to $350,000) and SBA Express (up to $500,000): smaller loans with simpler processing.\n• CAPLines: 7(a) lines of credit for short-term and cyclical needs — Seasonal, Contract, Builders and Working CAPLines. The Contract CAPLine finances the costs of specific contracts.\n• 7(a) Working Capital Pilot: a monitored line of credit up to $5 million.\n• 504: long-term, fixed-asset financing through a Certified Development Company — real estate and long-life equipment, not working capital.\n\nTerms change; confirm on sba.gov or with the lender before telling a client anything specific."
    },
    {
      heading: 'What a lender package typically contains',
      text:
        "Exact lists vary by lender and loan size, but a contractor should expect:\n\n• Three years of business tax returns and year-end financial statements (CPA-prepared if available).\n• Interim financial statements — balance sheet and P&L year to date, recent month end.\n• Accounts receivable and accounts payable aging reports that tie to the interim balance sheet.\n• A debt schedule: each loan and lease, lender, original amount, balance, payment, rate, maturity, collateral.\n• Personal financial statements and personal tax returns for owners who will guarantee.\n• For contractors: a WIP schedule, backlog, and sometimes the bonding line.\n• Formation documents, licenses, insurance."
    },
    {
      heading: 'When the history is missing',
      text:
        "A lender asking for three years from a company that kept no books will wait while the years are rebuilt. Bank statements, deposit records and invoices are the raw material; the result is reconstructed financial statements that should agree with the tax returns as filed (or explain the differences).\n\nIf a year's return was filed with numbers the rebuilt books do not support, do not quietly change the books to match, and do not promise the lender a date you cannot keep. When you are the tax preparer, decide with the owner: write down each difference and its cause. If the filed return understated income or overstated deductions, the fix is an amended return (Form 1120-S with the amended box checked, or 1040-X for a Schedule C year) while the year is still open; small differences from timing or classification can be explained in a reconciliation for the lender instead. If another preparer filed that year, raise it with them and the owner."
    },
    {
      heading: 'Why clean books speed everything up',
      text:
        "A loan officer checks that the pieces agree: the balance sheet to the AR and AP agings, the debt schedule to the loan statements, the interim P&L to the bank deposits, the tax returns to the financial statements. Every mismatch becomes a question and a delay.\n\nLenders also set covenants — conditions such as delivering statements within a set time after year end or keeping certain ratios. Monthly closes and reconciled accounts make covenants easy to meet; catch-up bookkeeping makes them hard."
    },
    {
      heading: 'The surety and the bank talk',
      text:
        "Sureties look at the bank relationship and available credit. A line of credit that is unused or lightly used supports bonding capacity; a line that is always maxed out signals tight cash.\n\nSo financing choices affect bonding, and both rest on the same statements. When the owner is choosing between paying cash and financing, he should talk with the lender, CPA and surety agent; your part is showing the effect on the numbers."
    }
  ],
  caseLink:
    'For the live case, draft the lender package checklist and mark each item: exists, in progress, or missing. Start a debt schedule from the loan and card statements you have. Note which of the three years requested has books, which has only a tax return, and which has neither.',
  resources: [
    { label: 'SBA — 7(a) loans', url: 'https://www.sba.gov/funding-programs/loans/7a-loans' },
    { label: 'SBA — Types of 7(a) loans (lender page, incl. CAPLines)', url: 'https://www.sba.gov/partners/lenders/7a-loan-program/types-7a-loans' },
    { label: 'SBA — 504 loans', url: 'https://www.sba.gov/funding-programs/loans/504-loans' },
    { label: 'NASBP — 32 Questions Owners Ask About Contract Bonding (PDF)', url: 'https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf' }
  ],
  practice: [
    {
      id: 'l2-loans-p1',
      prompt: 'The company needs to cover payroll and materials for three weeks until a GC pays. Which financing fits?',
      correct: 'A line of credit, repaid when the receivable collects',
      explanation: 'Lines of credit are built for short timing gaps that revolve.',
      distractors: [
        { text: 'A 10-year real estate loan', feedback: 'Long-term debt for a three-week gap ties up borrowing for years.' },
        { text: 'An SBA 504 loan', feedback: '504 loans finance real estate and long-life equipment, not working capital.' }
      ]
    },
    {
      id: 'l2-loans-p2',
      prompt: 'Why is paying cash for a $70,000 truck (made-up) a concern for a contractor seeking bonds?',
      correct: 'It cuts cash and working capital, which the surety reads, while the truck is a long-term asset',
      explanation: 'Financing long-lived assets over their life keeps working capital available for jobs.',
      distractors: [
        { text: 'Trucks cannot be put on the balance sheet', feedback: 'They can — as fixed assets. The issue is the drop in current assets.' },
        { text: 'Sureties prohibit buying equipment', feedback: 'They don\'t. They care how it affects liquidity.' }
      ]
    },
    {
      id: 'l2-loans-p3',
      prompt: 'Which SBA 7(a) product is described by SBA as covering the costs of specific contracts?',
      correct: 'Contract CAPLine',
      explanation: 'CAPLines are 7(a) lines for short-term and cyclical needs; the Contract CAPLine finances costs of specific contracts.',
      distractors: [
        { text: 'SBA 504', feedback: '504 finances fixed assets through a Certified Development Company.' },
        { text: 'SBA Surety Bond Guarantee', feedback: 'That program guarantees bonds, not loans.' }
      ]
    },
    {
      id: 'l2-loans-p4',
      prompt: 'Which item is NOT usually in a lender package?',
      correct: 'The bookkeeper\'s login credentials to QuickBooks',
      explanation: 'Lenders get reports and documents, not system logins.',
      distractors: [
        { text: 'A debt schedule', feedback: 'Lenders typically ask for a schedule of existing debt.' },
        { text: 'AR and AP aging reports', feedback: 'Agings are a standard part of the package, especially for lines of credit.' },
        { text: 'Owner personal financial statement', feedback: 'Owners who guarantee usually provide one.' }
      ]
    }
  ],
  check: [
    {
      id: 'l2-loans-c1',
      prompt: 'According to SBA\'s 7(a) page (December 2026), the maximum standard 7(a) loan is…',
      correct: '$5 million',
      explanation: 'SBA lists standard 7(a) loans up to $5 million. Confirm on sba.gov before quoting a client.',
      distractors: [
        { text: '$500,000', feedback: 'That is the SBA Express limit.' },
        { text: '$14 million', feedback: 'That is the SBA bond guarantee limit for federal prime contracts, a different program.' }
      ]
    },
    {
      id: 'l2-loans-c2',
      prompt: 'What does a debt schedule list for each loan?',
      correct: 'Lender, original amount, current balance, payment, rate, maturity and collateral',
      explanation: 'Each figure should tie to the loan statement and to the balance sheet.',
      distractors: [
        { text: 'Only the monthly payment', feedback: 'Lenders need balances, terms and collateral too.' },
        { text: 'Customer names and amounts owed', feedback: 'That is the AR aging, not the debt schedule.' }
      ]
    },
    {
      id: 'l2-loans-c3',
      prompt: 'The rebuilt books for a prior year show different profit than the tax return already filed. What do you do?',
      correct: "Document each difference and its cause, then decide with the owner whether to amend or explain",
      explanation: "Whether to amend or explain is a tax decision, made by the preparer with the owner — you, if you prepare the returns. A filed return that understated income is corrected by amending; small timing differences can be explained in a reconciliation.",
      distractors: [
        { text: 'Adjust the books to match the return', feedback: 'Forcing books to match hides the real numbers a lender relies on.' },
        { text: 'Send the lender both and let them pick', feedback: 'Unexplained conflicting numbers raise serious questions. Resolve the differences first.' }
      ]
    },
    {
      id: 'l2-loans-c4',
      prompt: 'Why does an unused line of credit help a bonding application?',
      correct: 'It shows backup liquidity if collections are slow',
      explanation: 'Surety guidance lists bank lines of credit as support for slow-collection periods.',
      distractors: [
        { text: 'The unused amount counts as cash on the balance sheet', feedback: 'Available credit is not an asset; it is not on the balance sheet.' },
        { text: 'It replaces the need for an indemnity agreement', feedback: 'Bank credit does not replace the surety\'s indemnity requirement.' }
      ]
    },
    {
      id: 'l2-loans-c5',
      type: 'written',
      prompt: 'Write a status note to the owner on the lender\'s request for three years of history.',
      scenario:
        'S corporation, recently elected; no books kept this year (catch-up under way in QuickBooks Online Plus). Lender wants three years of financial statements and tax returns, interim statements, agings, a debt schedule and a personal financial statement.',
      modelAnswer:
        "Status on the bank request. Current year: I'm rebuilding the books from bank and card statements; target date for a closed year is [date]; then year-end statements can be prepared. Prior years: I need copies of the returns as filed and the bank statements for each year so I can tell you which can be reconstructed and whether they'll agree with the returns. If they don't, I'll list each difference and we'll decide together whether a return needs amending; I won't change the books to match. I'll prepare interim statements, AR and AP agings that tie to them, and a debt schedule from your loan statements. You'll need to complete a personal financial statement. Please ask the lender whether reconstructed or CPA-compiled statements are acceptable for the earlier years and what their deadline is.",
      keyPoints: [
        'Gives honest status by year, without promising the lender a date the work can\'t meet',
        'Asks for prior returns and bank statements to reconstruct earlier years',
        'Lists differences between rebuilt books and filed returns, to decide on amending with the owner',
        'Lists what the bookkeeper will prepare: interims, agings that tie, debt schedule',
        'Asks the lender what it will accept for earlier years and by when'
      ]
    }
  ]
};

export const terms = [
  {
    id: 'line-of-credit',
    term: 'Line of credit',
    aka: ['LOC', 'revolving line', 'revolver', 'working capital line'],
    meaning:
      'A bank limit the company can draw on, repay and draw again, usually renewed yearly and often secured by receivables. For short-term timing gaps.',
    inSoftware:
      'A liability account (current) in QuickBooks; draws and repayments go through it, interest to interest expense. Reconcile it to the bank statement monthly.',
    whyItMatters: 'Funds jobs between paying costs and collecting, and an available line supports bonding capacity.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['bid', 'get-paid'],
    seeAlso: ['term-loan', 'debt-schedule']
  },
  {
    id: 'term-loan',
    term: 'Term loan',
    aka: ['equipment loan', 'installment loan'],
    meaning: 'A fixed amount borrowed and repaid over a set term, usually for long-lived assets or refinancing.',
    inSoftware:
      'A long-term liability account; split the next twelve months of principal as current at year end (or let the CPA do it). Each payment splits between principal and interest.',
    whyItMatters: 'Financing long-lived assets over time protects working capital.',
    subjects: ['bookkeeping'],
    stages: ['bid'],
    seeAlso: ['line-of-credit', 'debt-schedule']
  },
  {
    id: 'sba-7a-loan',
    term: 'SBA 7(a) loan',
    aka: ['7(a)', 'SBA loan'],
    meaning:
      'SBA\'s main loan guarantee program: a bank lends and SBA guarantees part of the loan. As listed by SBA in December 2026, standard 7(a) loans go up to $5 million for working capital, equipment, real estate and more.',
    inSoftware: 'Recorded like any bank loan; SBA guarantee fees are usually built into the loan costs — ask the CPA how to book them.',
    whyItMatters: 'Can open bank credit to a small contractor with a short history, but still needs clean statements.',
    subjects: ['bookkeeping'],
    stages: ['bid'],
    seeAlso: ['caplines', 'term-loan']
  },
  {
    id: 'caplines',
    term: 'SBA CAPLines',
    aka: ['Contract CAPLine', 'Working CAPLine', 'Builders CAPLine', 'Seasonal CAPLine'],
    meaning:
      'SBA 7(a) lines of credit for short-term and cyclical needs, in four types: Seasonal, Contract, Builders and Working. The Contract CAPLine finances costs of specific contracts.',
    inSoftware: 'A current liability like any line of credit; track draws by contract if the lender requires it.',
    whyItMatters: 'One route to working-capital credit for a contractor who doesn\'t qualify for a conventional bank line.',
    subjects: ['bookkeeping'],
    stages: ['bid', 'mobilize'],
    seeAlso: ['sba-7a-loan', 'line-of-credit']
  },
  {
    id: 'debt-schedule',
    term: 'Debt schedule',
    aka: ['schedule of notes payable', 'loan schedule'],
    meaning: 'A list of every loan, line and lease: lender, original amount, balance, payment, rate, maturity and collateral.',
    inSoftware: 'Built in a spreadsheet; each balance should tie to its liability account on the QuickBooks Balance Sheet.',
    whyItMatters: 'Lenders and sureties ask for it; it also feeds the current/long-term split on the balance sheet.',
    subjects: ['bookkeeping'],
    stages: ['bid', 'file'],
    seeAlso: ['line-of-credit', 'term-loan']
  },
  {
    id: 'personal-guarantee',
    term: 'Personal guarantee',
    aka: ['guaranty', 'owner guarantee'],
    meaning:
      'An owner\'s personal promise to repay a business loan if the company does not. Lenders typically require one from the owners of a small company, together with a personal financial statement.',
    inSoftware: 'Nothing to record on the company\'s books; note it for the CPA, who may disclose it.',
    whyItMatters: 'Like the surety\'s indemnity agreement, it puts the owner\'s personal assets behind the company\'s obligations.',
    subjects: ['bookkeeping'],
    stages: ['bid'],
    seeAlso: ['sba-7a-loan']
  }
];
