// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://rsmus.com/content/dam/rsm/insights/financial-reporting/1pdf/revenue-recognition-considerations-for-the-construction-industry.pdf
//     (RSM, ASC 606 for construction: over-time recognition, cost-to-cost input method, uninstalled
//      materials, loss provisions, presentation of contract assets/liabilities and retentions)
//   https://orsurety.com/blog/financial-statements-what-to-expect-in-the-underwriting-process
//     (Old Republic Surety: overbillings are a liability, underbillings an asset; underwriters discount
//      receivables over 90 days unless undisputed retainage, remove goodwill, may discount inventory)
//   https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf
//     (prequalification reviews balance sheets, WIP schedules and financial statements)
// Presentation choices under ASC 606 (one net contract asset/liability line vs. separate under/over-
// billing lines; where retainage sits) vary by firm — the lesson leaves them to the CPA.

// Level 2, lesson 3.
export const lesson = {
  id: 'l2-contractor-financial-statements',
  title: "Reading a contractor's balance sheet and income statement",
  subject: 'bookkeeping',
  part: 'l2',
  stage: 'file',
  order: 3,
  summary:
    'The lines that make a contractor\'s statements different from any other small business: contract receivables and retainage, underbillings and overbillings, contract revenue and cost, gross profit by job, overhead, and the notes a surety reads.',
  terms: ['underbilling', 'overbilling', 'job-gross-profit', 'general-and-administrative-expense', 'year-end-cut-off'],
  sections: [
    {
      heading: 'Why contractor statements look different',
      text:
        "Most businesses earn revenue when they deliver a product or finish a service. A contractor earns it over the life of a job, while billing on a schedule that rarely matches the work. Under ASC 606, construction revenue is generally recognized over time as the work is done, commonly measured by cost-to-cost (costs incurred ÷ total estimated costs).\n\nThe gap between what has been earned and what has been billed shows up on the balance sheet. That gap is what sureties study most closely."
    },
    {
      heading: 'Balance sheet: the contractor lines',
      text:
        "• Contract receivables: billed and not yet collected. A surety will often look past receivables more than 90 days old, except undisputed retainage.\n• Retainage receivable: the part of each billing the GC holds back until a milestone or completion. Collectible, but later.\n• Costs and estimated earnings in excess of billings (underbillings): earned but not yet billed. An asset.\n• Billings in excess of costs and estimated earnings (overbillings): billed ahead of the work. A liability — the company owes work for money it already has.\n• Retainage payable: amounts the company is holding back from its own subcontractors.\n• Accrued job costs: work done by subs and suppliers at year end that has not been billed to you yet.\n\nUnder ASC 606 a CPA may show underbillings and overbillings as \"contract assets\" and \"contract liabilities,\" and may group retainage with them. Which presentation to use is the CPA's decision."
    },
    {
      heading: 'Income statement: contract revenue and cost',
      text:
        "A contractor's P&L is split into:\n\n• Contract revenue — earned revenue on jobs (not simply invoices issued).\n• Contract costs (cost of revenue) — direct labor and burden, materials, subcontractors, equipment and other job costs.\n• Gross profit — revenue minus contract costs. Sureties look at it in total and by job.\n• General and administrative expense — overhead that is not charged to jobs: office, officer wages (unless the CPA allocates part to jobs), insurance not tied to jobs, accounting, vehicles not assigned to jobs.\n• Net income.\n\nA second income stream, such as project-management fees billed to other companies, should be its own revenue line so it does not blur job margins."
    },
    {
      heading: 'Gross profit by job',
      text:
        "A surety reads gross profit by job to answer one question: does this contractor estimate and run jobs well? Large swings between bid margin and actual margin, or jobs that lose money, raise more concern than a thin but steady margin.\n\nIn QuickBooks Online Plus, this comes from Projects: every invoice, bill, timesheet and expense must carry the project (customer:job). The Project Profitability report is only as good as that coding."
    },
    {
      heading: 'The notes',
      text:
        "CPA statements include notes. For a contractor they usually describe: the revenue recognition method, contract balances (receivables, retainage, contract assets and liabilities), backlog, line of credit and debt terms, related-party transactions (for example, equipment rented from the owner), and concentration — a large share of revenue from one GC.\n\nThe bookkeeper supplies the facts behind those notes: debt agreements and balances, any owner-related transactions, and customer totals for the year."
    },
    {
      heading: 'What the underwriter adjusts',
      text:
        "Underwriters don't take the balance sheet at face value. Common adjustments: discount old receivables, remove intangible assets such as goodwill, discount inventory that may not be used, and question loans to the owner. Money the company is owed by its shareholder is often treated as worthless for underwriting.\n\nSo the fastest way to improve how the company looks is not cosmetic: collect receivables, keep amounts the owner owes the company to a minimum (recorded and documented, never hidden), and get the year-end cut-off right."
    }
  ],
  caseLink:
    'For the live case, list the year-end balance sheet lines that are not in QuickBooks yet: retainage receivable, accrued job costs, underbillings or overbillings on jobs open at year end, any amount owed by or to the shareholder. Note which you can compute from records and which need the CPA.',
  resources: [
    {
      label: 'RSM — Revenue recognition considerations for the construction industry (PDF)',
      url: 'https://rsmus.com/content/dam/rsm/insights/financial-reporting/1pdf/revenue-recognition-considerations-for-the-construction-industry.pdf'
    },
    {
      label: 'Old Republic Surety — Financial statements: what to expect in underwriting',
      url: 'https://orsurety.com/blog/financial-statements-what-to-expect-in-the-underwriting-process'
    },
    { label: 'NASBP — 32 Questions Owners Ask About Contract Bonding (PDF)', url: 'https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf' }
  ],
  practice: [
    {
      id: 'l2-stmts-p1',
      prompt: 'A job has earned $40,000 of revenue (by cost-to-cost) but only $30,000 has been billed. What appears on the balance sheet?',
      correct: 'A $10,000 underbilling — an asset',
      explanation: 'Earned more than billed means costs and estimated earnings in excess of billings: an asset, to be billed later.',
      distractors: [
        { text: 'A $10,000 overbilling — a liability', feedback: 'Overbilling is the reverse: billed more than earned.' },
        { text: 'Nothing until the $10,000 is invoiced', feedback: 'On the accrual, over-time basis, earned revenue is recognized whether or not invoiced; the difference sits on the balance sheet.' }
      ]
    },
    {
      id: 'l2-stmts-p2',
      prompt: 'Why is an overbilling a liability?',
      correct: 'The company has been paid or billed for work it still owes',
      explanation: 'Billing ahead of the work creates an obligation to perform it. Large overbillings can mean cash is being used before it is earned.',
      distractors: [
        { text: 'Because the customer will refuse to pay it', feedback: 'It is usually fully collectible; it is a liability because the work is still owed.' },
        { text: 'Because it is a loan from the bank', feedback: 'It has nothing to do with the bank. It is owed in work to the customer.' }
      ]
    },
    {
      id: 'l2-stmts-p3',
      prompt: 'Where should a subcontractor\'s retainage withheld by the GC be recorded?',
      correct: 'As retainage receivable, separate from regular receivables (presentation confirmed with the CPA)',
      explanation: 'Retainage is owed but collectible later, on conditions. Keeping it separate lets the surety see it and lets you age it properly.',
      distractors: [
        { text: 'As a bad-debt expense', feedback: 'Retainage is normally collected at completion. Writing it off would understate assets.' },
        { text: 'Nowhere until it is collected', feedback: 'On the accrual basis the full billing is revenue earned and the retained part is still owed to you.' }
      ]
    },
    {
      id: 'l2-stmts-p4',
      prompt: 'The company also earns project-management fees from other companies. How should that appear on the P&L?',
      correct: 'As its own revenue line, separate from contract revenue',
      explanation: 'Mixing fee income into contract revenue distorts job gross margins that the surety reads.',
      distractors: [
        { text: 'As a reduction of job costs', feedback: 'Netting income against costs hides both. Record revenue as revenue.' },
        { text: 'As other income below net income', feedback: 'Fees from the company\'s regular business are operating revenue, not a non-operating item. Confirm the line with the CPA.' }
      ]
    }
  ],
  check: [
    {
      id: 'l2-stmts-c1',
      prompt: '"Costs and estimated earnings in excess of billings" is another name for…',
      correct: 'Underbillings',
      explanation: 'The phrase describes earned revenue that has not been billed yet — an underbilling.',
      distractors: [
        { text: 'Overbillings', feedback: 'Overbillings are "billings in excess of costs and estimated earnings."' },
        { text: 'Retainage payable', feedback: 'Retainage payable is what the company holds back from its own subs.' }
      ]
    },
    {
      id: 'l2-stmts-c2',
      prompt: 'Which report in QuickBooks Online Plus gives gross profit by job — if transactions are coded to projects?',
      correct: 'Project profitability (Projects)',
      explanation: 'Projects collect income and costs for each job; the report is only as good as the project coding on every transaction.',
      distractors: [
        { text: 'Balance Sheet', feedback: 'The balance sheet shows totals at a date, not profit by job.' },
        { text: 'Bank reconciliation report', feedback: 'That proves the bank balance, not job profitability.' }
      ]
    },
    {
      id: 'l2-stmts-c3',
      prompt: 'An underwriter adjusting a balance sheet will most likely discount…',
      correct: 'Receivables over 90 days old and amounts owed by the shareholder',
      explanation: 'Old receivables may not be collected and shareholder loans are rarely counted as real assets.',
      distractors: [
        { text: 'Cash in the operating account', feedback: 'Cash is the asset underwriters trust most.' },
        { text: 'Undisputed retainage', feedback: 'Surety sources specifically note undisputed retainage is usually not discounted for age.' }
      ]
    },
    {
      id: 'l2-stmts-c4',
      prompt: 'Which belongs in general and administrative expense rather than contract cost?',
      correct: 'Office rent and the bookkeeping fee',
      explanation: 'G&A is overhead that is not charged to particular jobs.',
      distractors: [
        { text: 'Materials delivered to a job site', feedback: 'Materials for a job are direct contract costs.' },
        { text: 'A subcontractor invoice for one job', feedback: 'Subcontractor costs on a job are contract costs.' }
      ]
    },
    {
      id: 'l2-stmts-c5',
      type: 'written',
      prompt: 'Explain to the owner, in a few sentences, why his year-end balance sheet will show lines he has never seen, and what you need from him to get them right.',
      scenario:
        'First-tier subcontractor, short jobs, two jobs open at year end. Books previously kept on bank activity only. The GC holds 10% retainage on every pay request (made-up figure).',
      modelAnswer:
        "Because bonding companies read your statements on the accrual basis, the year-end balance sheet will show a few contractor-specific lines. Retainage receivable is the 10% the GC is holding — it's still yours, just paid later. For the two jobs open at December 31, we compare what's been earned (based on costs so far against your estimated total cost) with what's been billed; the difference shows as an underbilling (asset) or an overbilling (liability). I'll also record bills from subs and suppliers for December work that arrive in January. From you I need the current total cost estimate for each open job, any subcontractor or supplier invoices for December work, and the GC's retainage statements. The CPA will decide final presentation.",
      keyPoints: [
        'Explains retainage receivable in plain terms',
        'Explains underbilling (asset) and overbilling (liability) for open jobs',
        'Mentions accruing year-end job costs billed after year end',
        'Asks the owner for estimated total cost on open jobs and late invoices',
        'Leaves final presentation to the CPA'
      ]
    }
  ]
};

export const terms = [
  {
    id: 'underbilling',
    term: 'Underbilling',
    aka: ['costs and estimated earnings in excess of billings', 'CIEB', 'contract asset (part of)'],
    meaning:
      'Revenue earned on a job (by percent complete) that has not yet been billed. Shown as an asset on the balance sheet.',
    inSoftware:
      'QuickBooks does not compute it. It comes from the WIP schedule and is posted by a year-end (or month-end) journal entry, usually reversed the next period.',
    whyItMatters:
      'Some underbilling is normal. Large or growing underbillings can mean billing is lagging or that costs are running over and the earned figure is overstated — underwriters ask about them.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['invoice', 'file'],
    seeAlso: ['overbilling', 'job-gross-profit']
  },
  {
    id: 'overbilling',
    term: 'Overbilling',
    aka: ['billings in excess of costs and estimated earnings', 'BIEC', 'contract liability (part of)'],
    meaning:
      'Amounts billed on a job beyond the revenue earned to date. Shown as a liability: the company owes work for money it has billed.',
    inSoftware: 'Computed on the WIP schedule and posted by journal entry, like underbillings.',
    whyItMatters:
      'Modest overbilling helps cash flow. Sureties check that the cash from overbillings is still there, not spent on overhead or distributions.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['invoice', 'file'],
    seeAlso: ['underbilling']
  },
  {
    id: 'job-gross-profit',
    term: 'Job gross profit',
    aka: ['gross profit by job', 'job margin', 'project profitability'],
    meaning: 'Contract revenue on a job minus that job\'s direct costs (labor and burden, materials, subs, equipment).',
    inSoftware:
      'QuickBooks Online Plus Projects report it, provided every invoice, bill, timesheet and expense is tagged to the project.',
    whyItMatters: 'Shows whether the contractor estimates and manages jobs well — one of the first things a surety reads.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['close-out', 'file'],
    seeAlso: ['general-and-administrative-expense']
  },
  {
    id: 'general-and-administrative-expense',
    term: 'General and administrative expense',
    aka: ['G&A', 'overhead', 'indirect expense'],
    meaning: 'Costs of running the company that are not charged to a particular job: office, accounting, most officer pay, general insurance.',
    inSoftware: 'Expense accounts with no project tag. Keep job costs in cost of goods sold accounts so the P&L separates the two.',
    whyItMatters: 'Gross profit has to cover G&A before there is net profit. Underwriters compare the two across years.',
    subjects: ['bookkeeping'],
    stages: ['file'],
    seeAlso: ['job-gross-profit']
  },
  {
    id: 'year-end-cut-off',
    term: 'Year-end cut-off (contractor)',
    aka: ['cut-off', 'accrued job costs'],
    meaning:
      'Making sure work performed by year end — by the company, its subs and suppliers — is recorded in that year, even if invoices arrive later.',
    inSoftware: 'Enter bills that arrive in January for December work with a December date, or record an accrual journal entry the CPA approves.',
    whyItMatters: 'Missed year-end costs understate percent complete on open jobs (under cost-to-cost) and overstate profit on finished ones — exactly what a review or audit will test.',
    subjects: ['bookkeeping'],
    stages: ['file'],
    seeAlso: ['underbilling', 'overbilling']
  }
];
