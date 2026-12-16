// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf
//     (NASBP "32 Questions": bonds obtained through a surety bond producer; prequalification reviews balance
//      sheets, WIP schedules, financial statements; factors listed incl. net worth, cash flow, credit score,
//      WIP, work history, banking relationship, character; "more like obtaining bank credit than purchasing
//      insurance"; GIA usually signed by the company, its owners, their spouses and often affiliates;
//      surety expects to be repaid; bonding capacity depends on financials and liquidity)
//   https://surety.org/surety-fidelity/what-is-surety/  (SFAA: surety, principal, obligee definitions)
//   https://www.sba.gov/funding-programs/surety-bonds
//     (SBA Surety Bond Guarantee: contracts up to $9 million non-federal, up to $14 million federal prime;
//      surety's credit/capacity/character requirements still apply; fees 0.6% manufacturing / 0.729% other
//      of contract price for performance and payment bond guarantees; no fee for bid bond guarantees)
//   https://www.ecfr.gov/current/title-13/chapter-I/part-115  (13 CFR 115, the program rules)
// Not verified: current guarantee percentages (eCFR shows an amendment dated 2026-11-16 whose effect
// I could not confirm), so the lesson does not state them.

// Level 2, lesson 2.
export const lesson = {
  id: 'l2-how-a-surety-underwrites',
  title: 'How a surety decides: underwriting, indemnity and bonding capacity',
  subject: 'bonds',
  part: 'l2',
  stage: 'bid',
  order: 2,
  summary:
    'A surety bond is closer to a line of credit than to insurance. What the underwriter looks at, why the owner and spouse sign an indemnity agreement, what "bonding capacity" means, the role of the surety agent, and how the SBA Surety Bond Guarantee program helps a first-time contractor.',
  terms: [
    'surety',
    'indemnity-agreement',
    'bonding-capacity',
    'personal-financial-statement',
    'bond-producer',
    'sba-surety-bond-guarantee',
    's-corporation'
  ],
  sections: [
    {
      heading: 'Credit, not insurance',
      text:
        "A contract bond has three parties: the principal (the contractor, your client), the obligee (the owner or the general contractor who is protected), and the surety (the company that guarantees the principal will perform and pay).\n\nInsurance expects losses and prices them in. A surety expects no losses: if it has to pay a claim, it expects the contractor and the people who signed the indemnity agreement to pay it back. That is why the industry calls bonding \"surety credit\" and underwrites it the way a bank underwrites a loan."
    },
    {
      heading: 'What the underwriter looks at',
      text:
        "The industry shorthand is the three Cs — character, capacity, and capital (some say credit):\n\n• Character: reputation, references from owners, GCs and suppliers, the owner's credit history, how problems were handled in the past.\n• Capacity: experience doing this kind and size of work, the people who run jobs, equipment, and the current work in progress.\n• Capital: the company's financial strength — net worth, working capital, cash flow, bank relationship and lines of credit — read from CPA financial statements and the work-in-progress schedule.\n\nThe NASBP guide lists the same factors in longer form: financial capacity, net worth, cash flow, assets, credit score, work in progress, work history, banking relationship, the nature of the project, and character."
    },
    {
      heading: 'The indemnity agreement',
      text:
        "Before writing any bond the surety requires a general agreement of indemnity (GIA). The company signs it, and so — almost always — do the owners personally and their spouses, and often related companies.\n\nThe GIA says the signers will repay the surety for any loss or expense from bonds it writes for the company. One GIA covers every bond the surety ever issues for that principal. The S corporation's liability shield does not protect the owner here: by signing, he has agreed to stand behind the bonds personally.\n\nThe bookkeeper does not advise on signing. If the owner asks what it means, point them to their attorney."
    },
    {
      heading: 'Bonding capacity: single job and aggregate',
      text:
        "Sureties set two limits for a contractor:\n\n• Single-job limit: the largest one contract they will bond.\n• Aggregate limit: the total uncompleted work (bonded and usually unbonded backlog) they will allow at one time.\n\nHow a surety sets those limits varies by company and is not a fixed formula you can apply. What raises capacity, according to the surety associations: strong, timely, CPA-prepared financial statements, adequate working capital and cash, a track record on similar work, good collections, and bank credit available for a slow-pay month."
    },
    {
      heading: 'The surety agent (bond producer)',
      text:
        "Contractors get bonds through a surety bond producer — an agent or broker who specializes in surety. The producer packages the submission, matches the contractor to a surety that writes that size and type of work, and explains what the underwriter needs.\n\nA typical first submission: contractor questionnaire, three years of business financial statements (or what exists), interim statements, WIP schedule, AR/AP agings, bank reference, résumés of key people, a list of completed jobs, and the owner's personal financial statement. Your clean books are most of that package."
    },
    {
      heading: 'First bonds and the SBA Surety Bond Guarantee program',
      text:
        "A new contractor without a long history may not qualify with a standard surety program. The SBA Surety Bond Guarantee program guarantees part of a participating surety's loss, which lets the surety write bonds it otherwise might not.\n\nAs of December 2026 the SBA lists: contracts up to $9 million (non-federal) and up to $14 million for federal prime contracts; bid, performance and payment bonds; the business must be small under SBA size standards and still meet the surety's credit, capacity and character requirements. The SBA charges a guarantee fee on performance and payment bonds (0.6% of the contract price for manufacturing, 0.729% for other projects) and none on bid bonds. Check sba.gov for current figures before quoting them."
    }
  ],
  caseLink:
    'For the live case, list what a surety agent would ask for that already exists, and what does not yet exist (CPA statements, WIP schedule, personal financial statement, completed-jobs list). Note which items depend on your catch-up work and the date each could be ready.',
  resources: [
    { label: 'NASBP — 32 Questions Owners Ask About Contract Bonding (PDF)', url: 'https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf' },
    { label: 'SFAA — What is a surety bond?', url: 'https://surety.org/surety-fidelity/what-is-surety/' },
    { label: 'SBA — Surety bonds (Surety Bond Guarantee program)', url: 'https://www.sba.gov/funding-programs/surety-bonds' },
    { label: 'eCFR — 13 CFR Part 115, Surety Bond Guarantee', url: 'https://www.ecfr.gov/current/title-13/chapter-I/part-115' }
  ],
  practice: [
    {
      id: 'l2-surety-p1',
      prompt: 'On a subcontract performance bond, who is the obligee?',
      correct: 'The general contractor the sub is working for',
      explanation: 'The obligee is the party protected by the bond. On a subcontract bond that is the GC who hired the sub.',
      distractors: [
        { text: 'The subcontractor', feedback: 'The sub is the principal — the party whose performance is guaranteed.' },
        { text: 'The surety company', feedback: 'The surety makes the guarantee; it is not the protected party.' },
        { text: 'The surety agent', feedback: 'The agent places the bond. It is not a party to it.' }
      ]
    },
    {
      id: 'l2-surety-p2',
      prompt: 'If a surety pays a claim on a bond, what does it expect next?',
      correct: 'To be repaid by the contractor and the indemnitors who signed the GIA',
      explanation: 'Surety is built on the expectation of no loss. The GIA makes the company and the personal signers liable to repay it.',
      distractors: [
        { text: 'Nothing — that is what the premium paid for', feedback: 'That is how insurance works. The premium pays for the surety\'s credit and service, not for absorbing the loss.' },
        { text: 'To raise the premium on future bonds only', feedback: 'It may well do that, but first it will seek repayment under the indemnity agreement.' }
      ]
    },
    {
      id: 'l2-surety-p3',
      prompt: 'Which pair best describes the two limits a surety sets?',
      correct: 'A single-job limit and an aggregate limit on total uncompleted work',
      explanation: 'Capacity is expressed as the largest one job and the total program the surety will support at once.',
      distractors: [
        { text: 'A premium limit and a deductible', feedback: 'Bonds do not have deductibles; those are insurance terms.' },
        { text: 'A monthly and an annual billing limit', feedback: 'Limits are on contract size and backlog, not on billings.' }
      ]
    },
    {
      id: 'l2-surety-p4',
      prompt: 'Who usually signs the general agreement of indemnity for a small S corporation contractor?',
      correct: 'The company, the owner personally, and usually the owner\'s spouse',
      explanation: 'Surety associations say the principal, its owners, their spouses and often affiliated companies sign.',
      distractors: [
        { text: 'Only the company, because it is a corporation', feedback: 'Sureties almost always require personal indemnity from the owners, so the corporate shield does not protect them here.' },
        { text: 'The bookkeeper, who prepared the statements', feedback: 'The bookkeeper is not an indemnitor and should never sign.' }
      ]
    }
  ],
  check: [
    {
      id: 'l2-surety-c1',
      prompt: 'Why is a surety bond described as "more like bank credit than insurance"?',
      correct: 'The surety prequalifies the contractor and expects to be repaid for any loss',
      explanation: 'Underwriting is a credit decision and the indemnity agreement puts the loss back on the contractor and its owners.',
      distractors: [
        { text: 'Because the bank issues the bond', feedback: 'A surety company issues the bond, not the bank.' },
        { text: 'Because bonds charge interest', feedback: 'Bonds carry a premium, not interest. The comparison is about underwriting and repayment.' }
      ]
    },
    {
      id: 'l2-surety-c2',
      prompt: 'Which of these is part of "capital" in the three Cs?',
      correct: 'Net worth, working capital and cash flow shown on the financial statements',
      explanation: 'Capital is the financial strength the underwriter reads from the statements and WIP schedule.',
      distractors: [
        { text: 'References from owners and suppliers', feedback: 'References speak to character.' },
        { text: 'Experience with similar jobs', feedback: 'Experience is part of capacity.' }
      ]
    },
    {
      id: 'l2-surety-c3',
      prompt: 'According to SBA as of December 2026, what is the largest federal prime contract the Surety Bond Guarantee program can cover?',
      correct: 'Up to $14 million',
      explanation: 'SBA lists up to $9 million for non-federal contracts and up to $14 million for federal prime contracts. Recheck sba.gov before quoting.',
      distractors: [
        { text: 'Up to $150,000', feedback: 'That figure is the federal Miller Act bond threshold, not the SBA guarantee limit.' },
        { text: 'Up to $5 million', feedback: 'That is the standard 7(a) loan maximum, a different SBA program.' },
        { text: 'There is no limit', feedback: 'The program has contract-size limits set by SBA.' }
      ]
    },
    {
      id: 'l2-surety-c4',
      prompt: 'The owner asks you whether he should sign the indemnity agreement. What do you say?',
      correct: 'That it makes him personally liable to repay the surety, and he should review it with his attorney',
      explanation: 'Explain what it is in plain terms, then send the legal decision to an attorney.',
      distractors: [
        { text: 'Sign it — everyone does', feedback: 'It is common, but advising on a personal legal obligation is outside the bookkeeper\'s role.' },
        { text: 'Don\'t sign — the S corporation protects him', feedback: 'Signing the GIA is exactly what removes that protection for bond losses, and the decision is his and his attorney\'s.' }
      ]
    },
    {
      id: 'l2-surety-c5',
      type: 'written',
      prompt:
        'Write a short checklist message to the owner listing what the surety agent will likely ask for and which items you are preparing.',
      scenario:
        'One-shareholder S corporation, first-tier subcontractor on government work, short jobs. Books being caught up in QuickBooks Online; no CPA statements yet. Owner wants a first bond program.',
      modelAnswer:
        "Here's what a surety agent typically asks for on a first bond program. I'm preparing: year-end financial statements on the accrual basis for the CPA, an interim balance sheet and P&L, a work-in-progress schedule, and AR/AP aging reports. From you: the agent's questionnaire, your personal financial statement, résumés for you and anyone running jobs, a list of completed jobs with contract amounts and contacts, and your bank contact. Expect the surety to ask you and your spouse to sign a personal indemnity agreement — please read it with your attorney. Ask the agent which level of CPA statement they need, and whether an SBA-guaranteed bond makes sense for a first program.",
      keyPoints: [
        'Lists financial items: CPA year-end statements, interim statements, WIP schedule, agings',
        'Lists owner items: questionnaire, personal financial statement, résumés, completed-jobs list, bank reference',
        'Mentions the personal indemnity agreement and refers the owner to an attorney',
        'Asks the agent which CPA level is required',
        'Mentions the SBA Surety Bond Guarantee program as a question for the agent, not a promise'
      ]
    }
  ]
};

export const terms = [
  {
    id: 'surety',
    term: 'Surety',
    aka: ['surety company', 'bonding company'],
    meaning:
      'The company that guarantees a contractor (the principal) will perform a contract or pay a debt to the protected party (the obligee). Unlike an insurer, it expects to be repaid for any loss.',
    inSoftware:
      'Bond premiums paid to the surety are a job cost or overhead in QuickBooks, depending on how the CPA wants bonds treated; track them by project when charged to a job.',
    whyItMatters:
      'The surety is the reader the books are being built for. It decides how much work the contractor can bid where bonds are required.',
    subjects: ['bonds'],
    stages: ['bid'],
    seeAlso: ['indemnity-agreement', 'bonding-capacity', 'bond-producer']
  },
  {
    id: 'indemnity-agreement',
    term: 'General agreement of indemnity (GIA)',
    aka: ['GIA', 'indemnity agreement', 'personal indemnity'],
    meaning:
      'The contract in which the company, and usually its owners and their spouses personally, agree to repay the surety for any loss or expense from bonds it issues for the company. One GIA covers all bonds that surety writes for the company.',
    inSoftware: 'Nothing to record when it is signed. A claim paid by the surety that the company must repay becomes a liability.',
    whyItMatters:
      'It is why an owner\'s personal finances matter to bonding, and why a bond claim can reach the owner personally despite the corporation.',
    subjects: ['bonds'],
    stages: ['bid', 'award'],
    seeAlso: ['surety', 'personal-financial-statement']
  },
  {
    id: 'bonding-capacity',
    term: 'Bonding capacity',
    aka: ['bonding line', 'surety credit', 'single and aggregate limits'],
    meaning:
      'How much bonded work a surety will support for a contractor, usually stated as a single-job limit and an aggregate limit on total uncompleted work. Each surety sets it its own way.',
    inSoftware:
      'Not a QuickBooks number. It rests on the balance sheet, profit history and WIP schedule the books produce.',
    whyItMatters:
      'It caps which bids the contractor can submit. Clean, timely CPA statements and strong working capital are what raise it.',
    subjects: ['bonds'],
    stages: ['bid'],
    seeAlso: ['surety']
  },
  {
    id: 'personal-financial-statement',
    term: 'Personal financial statement',
    aka: ['PFS', 'personal balance sheet', 'SBA Form 413'],
    meaning:
      'A signed list of an individual\'s assets, liabilities and income, given to a surety or lender by owners who will personally guarantee or indemnify.',
    inSoftware: 'Prepared outside QuickBooks. Make sure the owner\'s stake in the company matches the company\'s balance sheet.',
    whyItMatters:
      'Sureties and lenders rely on the owners personally, so the PFS is part of nearly every bond and loan package.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['bid'],
    seeAlso: ['indemnity-agreement']
  },
  {
    id: 'bond-producer',
    term: 'Surety bond producer',
    aka: ['surety agent', 'bond agent', 'surety broker'],
    meaning:
      'An agent or broker who specializes in surety bonds, places the contractor with a suitable surety, and guides what the underwriter needs.',
    inSoftware: 'Usually a vendor in QuickBooks only if the bond premium is billed through the agency.',
    whyItMatters:
      'The producer is the person to ask what financial reporting this contractor needs, at what level and by when.',
    subjects: ['bonds'],
    stages: ['bid'],
    seeAlso: ['surety', 'sba-surety-bond-guarantee']
  },
  {
    id: 'sba-surety-bond-guarantee',
    term: 'SBA Surety Bond Guarantee program',
    aka: ['SBG program', 'SBA bond guarantee'],
    meaning:
      'An SBA program that guarantees part of a participating surety\'s loss on bid, performance and payment bonds for small businesses. As of December 2026 SBA lists contracts up to $9 million, or up to $14 million for federal prime contracts.',
    inSoftware: 'The SBA guarantee fee is part of the bond cost; record it with the bond premium.',
    whyItMatters:
      'It helps new or small contractors get first bonds they might not qualify for in a standard surety program. The surety\'s normal underwriting still applies.',
    subjects: ['bonds'],
    stages: ['bid'],
    seeAlso: ['surety', 'bond-producer']
  }
];
