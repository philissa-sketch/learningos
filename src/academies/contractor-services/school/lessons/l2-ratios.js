// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://orsurety.com/blog/financial-statements-what-to-expect-in-the-underwriting-process
//     (Old Republic Surety: working capital = current assets minus current liabilities; analyzed with
//      equity; equity = assets minus liabilities; sureties like equity rising year to year; underwriters
//      discount old receivables, goodwill, some inventory; no numeric targets given)
//   https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf
//     (NASBP: factors include financial capacity, net worth, cash flow; contractors need cash and working
//      capital to carry insurance, bonding, labor, materials and overhead for 60 to 90 days until the
//      first payment; bank lines of credit help in a slow-collection month)
//   https://www.sba.gov/funding-programs/loans/7a-loans
//     (SBA: lenders on working-capital lines expect timely, accurate financial statements and AR/AP agings)
// No authoritative source checked gives a universal "target" current ratio, debt-to-equity or
// working-capital multiple. The lesson explains direction only and says each surety/lender sets its own.

// Level 2, lesson 5.
export const lesson = {
  id: 'l2-ratios',
  title: 'The numbers sureties and lenders watch',
  subject: 'bonds',
  part: 'l2',
  stage: 'file',
  order: 5,
  summary:
    'Working capital, current ratio, debt-to-equity, net worth, profitability and cash flow — how each is computed, which way is better, and how owner distributions and year-end choices move them.',
  terms: ['working-capital', 'current-ratio', 'debt-to-equity-ratio', 'net-worth', 'shareholder-distribution'],
  sections: [
    {
      heading: 'Why a few numbers carry so much weight',
      text:
        "An underwriter or loan officer reads many contractors' statements. They go straight to a few measures that answer two questions: can this company pay its bills while it waits to be paid, and does it have enough of its own money in the business to absorb a bad job?\n\nEach surety and bank sets its own standards. You will hear rules of thumb; treat them as one company's policy, not a law. What is universal is the direction: more liquidity, more equity, steadier profit is better."
    },
    {
      heading: 'Liquidity: working capital and current ratio',
      text:
        "• Working capital = current assets − current liabilities. Current assets: cash, contract receivables, retainage expected within the operating cycle, underbillings. Current liabilities: payables, accrued payroll and taxes, overbillings, the current part of loans, line-of-credit balance.\n• Current ratio = current assets ÷ current liabilities. Above 1.0 means current assets cover current debts.\n\nA contractor pays labor, materials, insurance and bond premiums for weeks before the first payment arrives. The surety associations describe needing enough cash and working capital to carry 60 to 90 days of costs. Working capital is often the number that sets how much work a surety will support."
    },
    {
      heading: 'Leverage: net worth and debt-to-equity',
      text:
        "• Net worth (equity) = total assets − total liabilities. Sureties like to see it grow year after year.\n• Debt-to-equity = total liabilities ÷ equity. Lower means the owner, not creditors, is funding more of the business.\n\nUnderwriters adjust before computing: they may discount old receivables, remove goodwill and other intangibles, and set aside amounts owed by the shareholder. The adjusted figures are sometimes called \"working capital\" and \"net worth\" as the surety sees them, and they can be noticeably lower than the book figures."
    },
    {
      heading: 'Profitability and cash flow',
      text:
        "Profit is what rebuilds working capital and equity. Underwriters look at gross profit and net profit across several years, and at whether gross profit by job holds steady (see the WIP lesson).\n\nCash flow is a separate question. A profitable contractor can still run out of cash if receivables are slow, retainage piles up, or equipment is bought with operating cash instead of financing. The cash flow statement and the AR aging show this."
    },
    {
      heading: 'How owner distributions erode the numbers (made-up figures)',
      text:
        "Start: current assets $300,000, current liabilities $150,000, total liabilities $200,000, equity $250,000.\n• Working capital $150,000; current ratio 2.0; debt-to-equity 0.8.\n\nThe owner takes $100,000 of distributions in December, from cash.\n• Current assets $200,000 → working capital $50,000; current ratio 1.33; equity $150,000; debt-to-equity 1.33.\n\nOne decision cut working capital by two-thirds the day before year end. In an S corporation, distributions to cover the owner's personal tax on company profit are common — but timing and size matter, and some sureties ask owners to leave profit in the company. Shareholder loans have a similar effect: money owed by the owner is usually not counted. Raise timing with the owner and CPA before year end; do not decide it yourself."
    },
    {
      heading: 'What the bookkeeper controls',
      text:
        "• Correct classification: current vs. long-term portion of loans, line-of-credit balance as current, retainage separated, overbillings recorded.\n• A clean cut-off, so profit is neither inflated nor understated.\n• Distributions recorded as distributions, never hidden as expenses, and shareholder loans kept to a minimum and documented.\n• Monthly interim statements, so the owner sees the ratios before the surety does."
    }
  ],
  caseLink:
    'For the live case, compute working capital, current ratio, debt-to-equity and net worth from the most recent balance sheet you trust. Then total the owner\'s draws and distributions for the year and recompute as if half had stayed in the company. Write one paragraph you could show the owner — no advice on what to take, just the effect.',
  resources: [
    {
      label: 'Old Republic Surety — Financial statements: what to expect in underwriting',
      url: 'https://orsurety.com/blog/financial-statements-what-to-expect-in-the-underwriting-process'
    },
    { label: 'NASBP — 32 Questions Owners Ask About Contract Bonding (PDF)', url: 'https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf' },
    { label: 'SBA — 7(a) loans', url: 'https://www.sba.gov/funding-programs/loans/7a-loans' }
  ],
  practice: [
    {
      id: 'l2-ratios-p1',
      prompt: 'Current assets $180,000; current liabilities $120,000. What is working capital?',
      correct: '$60,000',
      explanation: 'Working capital is current assets minus current liabilities: 180,000 − 120,000.',
      distractors: [
        { text: '1.5', feedback: 'That is the current ratio (180,000 ÷ 120,000), not working capital.' },
        { text: '$300,000', feedback: 'That adds the two. Working capital subtracts liabilities from assets.' }
      ]
    },
    {
      id: 'l2-ratios-p2',
      prompt: 'Total liabilities $90,000; equity $60,000. What is debt-to-equity?',
      correct: '1.5',
      explanation: '90,000 ÷ 60,000 = 1.5. Creditors are funding more of the business than the owner.',
      distractors: [
        { text: '0.67', feedback: 'That is equity ÷ liabilities, upside down.' },
        { text: '$30,000', feedback: 'That is a difference, not a ratio.' }
      ]
    },
    {
      id: 'l2-ratios-p3',
      prompt: 'Where does an overbilling go when computing working capital?',
      correct: 'Current liabilities',
      explanation: 'Overbillings are work owed for money already billed — a current liability that reduces working capital.',
      distractors: [
        { text: 'Current assets', feedback: 'Underbillings are current assets. Overbillings are the opposite.' },
        { text: 'It is left out', feedback: 'Underwriters include it; leaving it out would overstate working capital.' }
      ]
    },
    {
      id: 'l2-ratios-p4',
      prompt: 'A $40,000 loan to the shareholder sits in current assets. How will an underwriter likely treat it?',
      correct: 'Exclude it, lowering adjusted working capital and net worth',
      explanation: 'Amounts owed by the owner are usually not considered collectible current assets for underwriting.',
      distractors: [
        { text: 'Count it as cash', feedback: 'It is not cash and may never be repaid in practice.' },
        { text: 'Count it as retainage', feedback: 'Retainage is owed by the GC under a contract, not by the owner.' }
      ]
    }
  ],
  check: [
    {
      id: 'l2-ratios-c1',
      prompt: 'Which direction do sureties and lenders generally prefer?',
      correct: 'Higher working capital, rising equity, lower debt-to-equity',
      explanation: 'More liquidity and more owner money in the business mean more room to absorb a bad job.',
      distractors: [
        { text: 'Lower equity, because profit was distributed to the owner', feedback: 'Distributing profit reduces equity and the cushion underwriters rely on.' },
        { text: 'Higher debt-to-equity, because it shows the bank trusts the company', feedback: 'More debt relative to equity means more risk, not more trust.' }
      ]
    },
    {
      id: 'l2-ratios-c2',
      prompt: 'Current assets $250,000, current liabilities $200,000. The owner takes a $50,000 distribution from cash. Working capital is now…',
      correct: '$0',
      explanation: '(250,000 − 50,000) − 200,000 = 0. The current ratio falls from 1.25 to 1.0.',
      distractors: [
        { text: '$50,000', feedback: 'That was working capital before the distribution.' },
        { text: '$100,000', feedback: 'A distribution lowers working capital; it cannot raise it.' }
      ]
    },
    {
      id: 'l2-ratios-c3',
      prompt: 'What does NASBP say a contractor needs enough cash and working capital to carry?',
      correct: 'Insurance, bonding, labor, materials and overhead for about 60 to 90 days until the first payment',
      explanation: 'Contractors pay out well before they are paid; working capital funds that gap.',
      distractors: [
        { text: 'A full year of payroll in the bank', feedback: 'No such rule appears in the NASBP guidance.' },
        { text: 'Nothing, since the GC pays in advance', feedback: 'Subs normally bill after the work and wait for payment.' }
      ]
    },
    {
      id: 'l2-ratios-c4',
      prompt: 'The owner asks what current ratio the surety requires. Best answer?',
      correct: 'Each surety sets its own standards — ask the surety agent; higher is generally better',
      explanation: 'No universal figure applies. Quoting a rule of thumb as a requirement can mislead the owner.',
      distractors: [
        { text: 'Exactly 2.0, by federal rule', feedback: 'There is no federal rule setting a contractor\'s current ratio.' },
        { text: 'Any ratio is fine once the CPA reviews the statements', feedback: 'A review does not change the ratios; the surety still judges them.' }
      ]
    },
    {
      id: 'l2-ratios-c5',
      type: 'written',
      prompt: 'Write a short note to the owner showing how a planned December distribution changes the numbers the surety reads, and what you suggest he discuss before taking it.',
      scenario:
        'Made-up figures: current assets $220,000, current liabilities $140,000, total liabilities $170,000, equity $160,000. Owner plans a $60,000 distribution on December 28. He is applying for a first bond program in the spring.',
      modelAnswer:
        "Before the distribution: working capital $80,000, current ratio about 1.57, debt-to-equity about 1.06, equity $160,000. If $60,000 goes out on December 28: working capital drops to $20,000, current ratio to about 1.14, equity to $100,000 and debt-to-equity rises to 1.70. These year-end figures are what the surety will read in the spring. I'm not advising on the amount — but please talk with the CPA about your tax needs and with the surety agent about how much working capital and equity they want to see before you take it.",
      keyPoints: [
        'Computes working capital before and after ($80,000 → $20,000)',
        'Shows current ratio and debt-to-equity moving the wrong way',
        'Notes equity drops by the distribution',
        'Ties year-end figures to what the surety will read',
        'Refers the decision to the CPA and surety agent instead of advising'
      ]
    }
  ]
};

export const terms = [
  {
    id: 'working-capital',
    term: 'Working capital',
    aka: ['net working capital', 'WC'],
    meaning: 'Current assets minus current liabilities — the cushion available to carry jobs until payments arrive.',
    inSoftware:
      'QuickBooks shows the inputs on the Balance Sheet; the subtraction is yours. It is only right if loans are split between current and long-term portions.',
    whyItMatters: 'Often the figure that most drives how much work a surety will support. Underwriters compute it after their own adjustments.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['file', 'bid'],
    seeAlso: ['current-ratio', 'net-worth']
  },
  {
    id: 'current-ratio',
    term: 'Current ratio',
    aka: ['liquidity ratio'],
    meaning: 'Current assets divided by current liabilities. Above 1.0 means current assets exceed current debts.',
    inSoftware: 'Computed from the Balance Sheet; QuickBooks does not show it as a line.',
    whyItMatters: 'A quick read of liquidity for sureties and lenders. Each sets its own expectations.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['file'],
    seeAlso: ['working-capital']
  },
  {
    id: 'debt-to-equity-ratio',
    term: 'Debt-to-equity ratio',
    aka: ['leverage ratio', 'D/E'],
    meaning: 'Total liabilities divided by equity. Lower means more of the business is funded by the owner than by creditors.',
    inSoftware: 'Computed from the Balance Sheet totals.',
    whyItMatters: 'High leverage leaves less cushion for a bad job. Distributions and losses push it up.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['file'],
    seeAlso: ['net-worth']
  },
  {
    id: 'net-worth',
    term: 'Net worth (equity)',
    aka: ["stockholders' equity", 'equity', 'book value'],
    meaning: 'Total assets minus total liabilities. For an S corporation: stock, retained earnings and the current year\'s profit, less distributions.',
    inSoftware: 'The equity section of the QuickBooks Balance Sheet. Distributions must be recorded in equity for it to be right.',
    whyItMatters: 'Sureties like to see it rise year to year. They often compute an adjusted figure that excludes intangibles and amounts owed by the owner.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['file'],
    seeAlso: ['working-capital', 'debt-to-equity-ratio', 'shareholder-distribution']
  }
];
