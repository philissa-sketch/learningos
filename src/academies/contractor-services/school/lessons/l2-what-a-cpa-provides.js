// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://www.aicpa-cima.com/professional-insights/video/what-is-the-difference-among-a-compilation-review-and-audit
//     (AICPA & CIMA: compilation = no assurance, independence not required but must be disclosed;
//      review = limited assurance, inquiry and analytical procedures, independence required;
//      audit = high but not absolute assurance, adds internal-control understanding and verification)
//   https://www.journalofaccountancy.com/issues/2014/dec/ssars-21-compilations-engagements/
//     (SSARS 21: AR-C 70 preparation, AR-C 80 compilation, AR-C 90 review)
//   https://orsurety.com/blog/financial-statements-what-to-expect-in-the-underwriting-process
//     (Old Republic Surety: internal statements least reliable; review is the most commonly used CPA level;
//      sureties adjust receivables, goodwill, inventory; WIP schedule expected)
//   https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf
//     (NASBP: prequalification reviews balance sheets, WIP schedules and financial statements)
// Not stated anywhere checked: a fixed dollar program size at which a surety switches from compilation
// to review to audit. The lesson keeps that qualitative on purpose.

// Level 2, lesson 1.
export const lesson = {
  id: 'l2-what-a-cpa-provides',
  title: 'What a CPA actually provides: compilation, review, audit',
  subject: 'bonds',
  part: 'l2',
  stage: 'file',
  order: 1,
  summary:
    'CPAs do not "certify the books." They report on financial statements at one of three levels — compilation, review or audit. What each level means, which one a surety or lender tends to ask for as a contractor grows, and what the bookkeeper hands the CPA so the work can start.',
  terms: ['compilation', 'review-engagement', 'financial-statement-audit', 's-corporation',
    'accrual-basis'
  ],
  sections: [
    {
      heading: 'The correction to make first',
      text:
        "Clients often say they need a CPA to \"certify the books.\" No CPA does that. A CPA issues a report on a set of financial statements — a balance sheet, an income statement, a cash flow statement and notes — as of a date. The report says what the CPA did and how much comfort a reader can take from it.\n\nSo the real question for a contractor who wants bonds or a loan is: which level of CPA report will the surety or lender accept, for which year-end, and are the books clean enough for the CPA to produce it? Your job is the last part."
    },
    {
      heading: 'Three levels (plus one below them)',
      text:
        "• Preparation (AR-C 70): the CPA prepares the statements from the client's records. No report, no assurance. Useful internally; usually not what a surety means by \"CPA statements.\"\n• Compilation (AR-C 80): the CPA presents the statements and issues a short report saying no assurance is given. The CPA does not have to be independent, but if not, the report says so.\n• Review (AR-C 90): the CPA performs inquiry and analytical procedures and gives limited assurance — in effect, \"nothing came to our attention\" suggesting material changes are needed. The CPA must be independent.\n• Audit: the CPA also obtains an understanding of internal control (testing controls only when it plans to rely on them) and verifies balances with outside evidence (confirmations, document testing) and gives an opinion with high, but not absolute, assurance. Independence required.\n\nEach step up takes more CPA time and costs noticeably more. Get actual quotes; fees vary widely by firm and by how clean the books are."
    },
    {
      heading: 'What a surety tends to want',
      text:
        "Surety companies differ, and the bond agent will tell you what this surety needs. The general pattern described by sureties and contractor CPAs:\n\n• Internal (owner-prepared) statements carry the least weight.\n• A compilation is often accepted for a small, new bond program, but gives the underwriter little comfort, so it tends to limit how much the surety will write.\n• A review is the level sureties use most often, and is commonly asked for as the program grows.\n• An audit is what the largest programs, and some owners, require.\n\nNo single dollar cut-off applies everywhere. Ask the surety agent which level they need, for which year, and by when after year end."
    },
    {
      heading: 'Why year-end, accrual-basis statements matter',
      text:
        "Sureties and lenders read a balance sheet at fiscal year end, prepared on the accrual basis under GAAP, with revenue on open jobs recognized as work progresses. Cash-basis numbers or a tax return alone do not show what the company is owed, what it owes, or whether jobs in progress are making money.\n\nFor a contractor that means receivables, payables, accrued payroll and taxes, retainage, and over- or underbillings on open jobs must all be right at December 31 (or whatever the fiscal year end is). A tax return prepared on the cash basis can still be filed — the CPA reconciles the two — but the surety reads the accrual statements."
    },
    {
      heading: 'What the bookkeeper prepares for the CPA',
      text:
        "• A closed year in QuickBooks: every bank, card and loan account reconciled to the statement at year end, with the reconciliation reports.\n• Accounts receivable and accounts payable aging as of year end that tie to the balance sheet.\n• A list of jobs open at year end with contract value, costs to date and billings to date (the start of a WIP schedule).\n• Fixed asset and loan detail: purchases, loan statements, payoff balances.\n• Payroll reports for the year, including the quarterly filings, and a schedule of owner wages and distributions.\n• A short memo of open questions you did not decide yourself.\n\nThe cleaner this package, the less the CPA bills to fix the books before the engagement can even start."
    },
    {
      heading: 'Catch-up years and the three-year request',
      text:
        "When a lender asks for three years and no books were kept, the CPA cannot report on statements that do not exist. Rebuilding prior years from bank statements is bookkeeping work that comes first. Whether a CPA can then compile or review those years, and whether the surety or lender will accept a mix of levels across the years, is a conversation among the owner, the CPA and the surety agent or lender — raise it early, do not promise an outcome."
    }
  ],
  caseLink:
    'In the live case, write down which level of CPA report the surety agent and the lender have actually asked for, for which year-ends, and by what date. If nobody has said, draft the question you will ask the owner to send them. Then list what is still missing from the year-end package above.',
  resources: [
    {
      label: 'AICPA & CIMA — What is the difference among a compilation, review and audit?',
      url: 'https://www.aicpa-cima.com/professional-insights/video/what-is-the-difference-among-a-compilation-review-and-audit'
    },
    {
      label: 'Journal of Accountancy — SSARS 21 and the AR-C sections',
      url: 'https://www.journalofaccountancy.com/issues/2014/dec/ssars-21-compilations-engagements/'
    },
    {
      label: 'Old Republic Surety — Financial statements: what to expect in underwriting',
      url: 'https://orsurety.com/blog/financial-statements-what-to-expect-in-the-underwriting-process'
    }
  ],
  practice: [
    {
      id: 'l2-cpa-p1',
      prompt: 'The owner says, "We need a CPA to certify our books." What is the accurate way to restate the goal?',
      correct: 'We need a CPA report — compilation, review or audit — on year-end financial statements',
      explanation:
        'CPAs report on financial statements at a defined level of service. Naming the level is what the surety or lender actually needs.',
      distractors: [
        {
          text: 'We need a CPA to sign off on the QuickBooks file',
          feedback: 'A CPA does not sign off on a software file. The report covers a set of financial statements as of a date.'
        },
        {
          text: 'We need a CPA to notarize the financial statements',
          feedback: 'Notarizing verifies a signer, not the numbers. It gives no assurance about the statements at all.'
        },
        {
          text: 'We need the tax return prepared by a CPA',
          feedback: 'A tax return is not a CPA report on financial statements, and a surety reads accrual statements, not the return alone.'
        }
      ]
    },
    {
      id: 'l2-cpa-p2',
      prompt: 'Which level gives limited assurance, based mainly on inquiry and analytical procedures?',
      correct: 'Review',
      explanation: 'A review gives limited assurance. The CPA asks questions and compares numbers for things that look off, but does not verify balances the way an audit does.',
      distractors: [
        { text: 'Compilation', feedback: 'A compilation gives no assurance at all.' },
        { text: 'Audit', feedback: 'An audit gives high (reasonable) assurance and adds testing and outside verification.' },
        { text: 'Preparation', feedback: 'A preparation engagement gives no assurance and no report.' }
      ]
    },
    {
      id: 'l2-cpa-p3',
      prompt: 'Which level does NOT require the CPA to be independent of the company?',
      correct: 'Compilation — though the report must disclose it if the CPA is not independent',
      explanation: 'Independence is required for reviews and audits. A compilation can be done without it, with the lack of independence stated in the report.',
      distractors: [
        { text: 'Review', feedback: 'A review is an assurance engagement and requires independence.' },
        { text: 'Audit', feedback: 'Audits always require independence.' }
      ]
    },
    {
      id: 'l2-cpa-p4',
      prompt: 'Why does a surety want accrual-basis statements rather than cash-basis numbers?',
      correct: 'Accrual statements show what the company is owed and owes, and how open jobs stand, at year end',
      explanation: 'Cash basis hides receivables, payables, retainage and the position of jobs in progress — the things an underwriter reads first.',
      distractors: [
        {
          text: 'Because cash-basis statements are not allowed for tax returns',
          feedback: 'Many small businesses file on the cash basis. The point is what the surety needs to see, not what the IRS allows.'
        },
        {
          text: 'Because accrual statements always show more profit',
          feedback: 'Accrual can show more or less profit than cash. It shows the true position, which is what matters.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l2-cpa-c1',
      prompt: 'A compiled financial statement tells the reader…',
      correct: '…that the CPA presented the statements but gives no assurance on them',
      explanation: 'A compilation is a presentation service with a short report. The CPA does not obtain evidence that the numbers are right.',
      distractors: [
        { text: '…that the CPA found nothing wrong after testing', feedback: 'That is closer to a review conclusion, and even a review does not test the way an audit does.' },
        { text: '…that the books are certified accurate', feedback: 'No level of CPA service "certifies" books. A compilation gives no assurance at all.' }
      ]
    },
    {
      id: 'l2-cpa-c2',
      prompt: 'Which level of CPA statement do sureties generally say they use most often?',
      correct: 'Review',
      explanation: 'Surety sources describe the review as the most common level, with audits for larger programs and compilations for small or starting ones. Each surety sets its own requirement.',
      distractors: [
        { text: 'Audit, for every bonded contractor', feedback: 'Audits are typical for larger programs, not for every contractor.' },
        { text: 'Internal statements from QuickBooks', feedback: 'Internal statements carry the least weight with an underwriter.' }
      ]
    },
    {
      id: 'l2-cpa-c3',
      prompt: 'Who should tell you which level of CPA report the client needs for bonding?',
      correct: 'The surety agent or surety, confirmed with the CPA and owner',
      explanation: 'Requirements vary by surety and program size. Ask; do not guess.',
      distractors: [
        { text: 'The bookkeeper, based on revenue', feedback: 'There is no universal revenue cut-off, and the choice is not the bookkeeper\'s.' },
        { text: 'The general contractor on the next job', feedback: 'The GC may require bonds, but the surety decides what financial reporting it needs to write them.' }
      ]
    },
    {
      id: 'l2-cpa-c4',
      prompt: 'Which item belongs in the year-end package you hand the CPA?',
      correct: 'Bank and loan reconciliations at year end, AR/AP agings that tie, and a list of open jobs with costs and billings',
      explanation: 'Those let the CPA start from a closed, supportable year instead of cleaning up the books first.',
      distractors: [
        { text: 'Only the bank statements, so the CPA can build the books', feedback: 'Building the books is bookkeeping work, billed at CPA rates if left to the CPA. Hand over a closed year.' },
        { text: 'A draft audit opinion for the CPA to sign', feedback: 'The opinion or report is the CPA\'s alone to write.' }
      ]
    },
    {
      id: 'l2-cpa-c5',
      type: 'written',
      prompt:
        'Write the short note you would send the owner explaining what "get a CPA to certify the books" really means and what you need from the surety agent.',
      scenario:
        'One-shareholder S corporation, first-tier subcontractor, short jobs. No books were kept this year; you are catching up in QuickBooks Online. The owner wants performance and payment bonds and a bank loan.',
      modelAnswer:
        "Quick clarification on the CPA piece: a CPA doesn't certify books. They issue a report on year-end financial statements at one of three levels — a compilation (no assurance), a review (limited assurance) or an audit (highest assurance). Each level costs more and takes longer. Sureties often start small programs on a compilation and ask for a review as the program grows. Could you ask the surety agent which level they need, for which year-end, and how soon after year end they need it? Please ask the bank the same. Meanwhile I'm closing the year on the accrual basis: reconciliations, receivables and payables, and a list of open jobs, so the CPA can start from clean books.",
      keyPoints: [
        'Says plainly that CPAs report on financial statements rather than certify books',
        'Names the three levels and the assurance each gives',
        'Asks the surety agent (and lender) which level, which year-end, and the deadline',
        'Does not promise a particular level will be accepted',
        'Says what the bookkeeper is preparing: closed accrual-basis year with supporting schedules'
      ]
    }
  ]
};

export const terms = [
  {
    id: 'compilation',
    term: 'Compilation',
    aka: ['compiled financial statements', 'compilation engagement', 'AR-C 80'],
    meaning:
      'A CPA service in which the accountant presents financial statements from the client\'s records and issues a short report saying no assurance is given. The CPA does not need to be independent, but the report must say so if not.',
    inSoftware:
      'Nothing in QuickBooks marks a compilation. The CPA works from the closed year — trial balance, reconciliations and schedules — and issues the statements and report outside the software.',
    whyItMatters:
      'Often the entry level for a small bond program. It gives an underwriter little comfort, so it can limit how much the surety will write.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['file'],
    seeAlso: ['review-engagement', 'financial-statement-audit']
  },
  {
    id: 'review-engagement',
    term: 'Review (CPA-reviewed statements)',
    aka: ['reviewed financial statements', 'review', 'AR-C 90'],
    meaning:
      'A CPA engagement giving limited assurance that the financial statements need no material changes, based mainly on inquiry and analytical procedures. The CPA must be independent.',
    inSoftware:
      'The CPA will ask for reports that explain swings — job profitability, aging, reconciliations — and may send adjusting entries to post in QuickBooks.',
    whyItMatters:
      'The level surety companies say they use most often. Moving from a compilation to a review is a common step as a bond program grows.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['file'],
    seeAlso: ['compilation', 'financial-statement-audit']
  },
  {
    id: 'financial-statement-audit',
    term: 'Audit (of financial statements)',
    aka: ['audited financial statements', 'CPA audit'],
    meaning:
      'The highest level of CPA service on financial statements: the CPA obtains an understanding of internal control and verifies balances with outside evidence and gives an opinion with high, but not absolute, assurance. Independence required. Not the same as an IRS audit.',
    inSoftware:
      'Expect requests for confirmations of receivables and payables, supporting documents for sampled transactions, and access to the QuickBooks audit log.',
    whyItMatters:
      'Required by many larger bond programs and some owners and lenders. It costs the most and takes the longest, so it is planned well before it is needed.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['file'],
    seeAlso: ['compilation', 'review-engagement']
  }
];
// 'accrual-basis' is used in the text but defined by l1-cash-vs-accrual.js; add it to `terms`
// above once both files are registered in ../lessons.js.
