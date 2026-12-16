// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://orsurety.com/blog/financial-statements-what-to-expect-in-the-underwriting-process
//     (Old Republic Surety: WIP fields — contract value incl. change orders, estimated cost, percent
//      complete, billed to date; "total cost to date divided by the total estimated cost equals the
//      percent complete"; overbillings a liability, underbillings an asset)
//   https://rsmus.com/content/dam/rsm/insights/financial-reporting/1pdf/revenue-recognition-considerations-for-the-construction-industry.pdf
//     (RSM, ASC 606: cost-to-cost input method; costs that don't reflect progress — e.g. some uninstalled
//      materials, significant wasted costs — are removed from the measure; loss provisions on contracts)
//   https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf
//     (surety prequalification reviews work-in-progress schedules)
// The worked example uses made-up numbers. No rule of thumb about acceptable fade or over/under
// billing levels is stated, because none was found in an authoritative source.

// Level 2, lesson 4.
export const lesson = {
  id: 'l2-wip-schedule',
  title: 'The work-in-progress schedule, line by line',
  subject: 'bookkeeping',
  part: 'l2',
  stage: 'invoice',
  order: 4,
  summary:
    'The one report sureties ask for with every set of statements. How to compute percent complete by cost-to-cost, earned revenue, over- and underbillings and gross profit fade, worked through with made-up numbers — and what it looks like for a company whose jobs last a few days.',
  terms: ['work-in-progress-schedule', 'percentage-of-completion', 'gross-profit-fade', 'estimated-cost-to-complete'],
  sections: [
    {
      heading: 'What the WIP schedule is',
      text:
        "A work-in-progress (WIP) schedule lists every contract open at a date — month end, quarter end, year end — and shows, for each one, how far along it is, what has been earned, what has been billed, and what profit is now expected.\n\nIt is the bridge between QuickBooks and the contractor lines on the balance sheet. Sureties ask for it with year-end CPA statements and often with interim statements, because it shows whether jobs are making the money they were bid to make."
    },
    {
      heading: 'The columns',
      text:
        "1. Contract value — original contract plus approved change orders.\n2. Estimated total cost — cost to date plus the current estimate of cost to complete (from the owner or project manager, not from QuickBooks).\n3. Estimated gross profit — 1 minus 2.\n4. Cost to date — from the job's costs in QuickBooks.\n5. Percent complete — 4 ÷ 2 (cost-to-cost).\n6. Earned revenue to date — 1 × 5.\n7. Billed to date — gross billings, including any retainage withheld.\n8. Over/(under) billing — 7 minus 6. Positive is an overbilling (liability); negative is an underbilling (asset).\n9. Gross profit to date — 6 minus 4.\n\nMany schedules also show the gross profit originally bid, so the change can be seen."
    },
    {
      heading: 'Worked example (made-up numbers)',
      text:
        "Job A: contract $120,000. Bid with estimated cost $91,200 (24% margin). Now estimated total cost $96,000. Cost to date $72,000. Billed to date $100,000.\n• Percent complete: 72,000 ÷ 96,000 = 75%\n• Earned revenue: 120,000 × 75% = $90,000\n• Billed 100,000 − earned 90,000 = $10,000 overbilled (liability)\n• Gross profit to date: 90,000 − 72,000 = $18,000\n• Estimated gross profit now $24,000 (20%), down from $28,800 (24%) at bid — a fade of 4 points.\n\nJob B: contract $50,000. Estimated total cost $42,000. Cost to date $10,500. Billed $8,000.\n• Percent complete: 25%. Earned revenue: $12,500.\n• Billed 8,000 − earned 12,500 = $4,500 underbilled (asset).\n\nThe year-end entry posts the net position for each job; the CPA will confirm the accounts and whether to reverse it next period."
    },
    {
      heading: 'Fade, gain and loss jobs',
      text:
        "Gross profit fade means the expected profit on a job has dropped since it was bid (or since the last WIP); gain means it has risen. A surety reads fade as a warning about estimating or job control, especially when it repeats across jobs.\n\nIf the estimated total cost exceeds the contract value, the job is a loss job. The whole expected loss is generally recognized at once, not spread over the remaining work. Flag any loss job to the CPA right away.\n\nThe weakest part of any WIP is the estimated cost to complete. An estimate that is too low makes the job look further along and more profitable than it is: a smaller estimated total cost raises percent complete and earned revenue. Ask the owner for honest estimates and keep his notes."
    },
    {
      heading: 'When jobs last days, not months',
      text:
        "A sub whose jobs run a few days to two weeks will have only a handful of jobs — sometimes none — open at month end. The WIP schedule is short, and over/under billings are small. That is normal, and still worth showing: it proves the cut-off is right.\n\nFor this kind of company the surety also leans on a completed-jobs schedule for the year: each job's contract value, final cost and final gross profit, compared with the bid. Build it from the same project reports. Cost-to-cost also has limits: if large materials sit on site uninstalled, they may not reflect progress, and the CPA may adjust the measure."
    },
    {
      heading: 'Building it from QuickBooks Online Plus',
      text:
        "• Set up every job as a Project and tag every invoice, bill, expense and timesheet to it.\n• Contract value: the signed contract or accepted estimate, plus approved change orders. Keep a change-order log.\n• Cost to date: the project's cost total (Project Profitability, or a P&L by customer filtered to the job) as of the WIP date — after year-end cut-off entries.\n• Billed to date: total invoiced on the project, gross of retainage.\n• Estimated cost to complete: from the owner, in writing, each period.\n• Put the columns in a spreadsheet that ties back to QuickBooks totals, and keep each period's version."
    }
  ],
  caseLink:
    'For the live case, list the jobs that were open at the last year end (or the most recent month end). For each, which of the WIP columns can you fill from QuickBooks now, and which require an estimate from the owner? Also start a completed-jobs list for the year with contract value and final cost.',
  resources: [
    {
      label: 'Old Republic Surety — Financial statements: what to expect in underwriting (WIP fields)',
      url: 'https://orsurety.com/blog/financial-statements-what-to-expect-in-the-underwriting-process'
    },
    {
      label: 'RSM — Revenue recognition considerations for the construction industry (PDF)',
      url: 'https://rsmus.com/content/dam/rsm/insights/financial-reporting/1pdf/revenue-recognition-considerations-for-the-construction-industry.pdf'
    },
    { label: 'NASBP — 32 Questions Owners Ask About Contract Bonding (PDF)', url: 'https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf' }
  ],
  practice: [
    {
      id: 'l2-wip-p1',
      prompt: 'Contract $80,000. Estimated total cost $64,000. Cost to date $16,000. What is percent complete by cost-to-cost?',
      correct: '25%',
      explanation: '16,000 ÷ 64,000 = 25%. Cost-to-cost divides cost to date by estimated total cost — not by contract value.',
      distractors: [
        { text: '20%', feedback: 'That divides cost to date by the contract value (16,000 ÷ 80,000). Use estimated total cost.' },
        { text: '80%', feedback: 'That is estimated total cost as a share of contract value — the cost ratio, not progress.' }
      ]
    },
    {
      id: 'l2-wip-p2',
      prompt: 'Same job: 25% complete, contract $80,000, billed to date $26,000. Over- or underbilled, and by how much?',
      correct: 'Overbilled by $6,000',
      explanation: 'Earned revenue is 80,000 × 25% = 20,000. Billed 26,000 − earned 20,000 = 6,000 overbilled, a liability.',
      distractors: [
        { text: 'Underbilled by $6,000', feedback: 'Billings exceed earned revenue here, so it is an overbilling.' },
        { text: 'Overbilled by $10,000', feedback: 'That compares billings with cost to date (26,000 − 16,000). Compare with earned revenue instead.' }
      ]
    },
    {
      id: 'l2-wip-p3',
      prompt: 'What should "billed to date" include when the GC withholds retainage?',
      correct: 'The gross amount billed, including the retainage withheld',
      explanation: 'Retainage is part of what was billed and earned; it is just collected later. Leaving it out understates billings and creates a false underbilling.',
      distractors: [
        { text: 'Only the cash received', feedback: 'Billed to date is billings, not collections.' },
        { text: 'Billings net of retainage', feedback: 'Netting retainage out makes the job look underbilled when it is not.' }
      ]
    },
    {
      id: 'l2-wip-p4',
      prompt: 'Where does the estimated cost to complete come from?',
      correct: 'The owner or project manager\'s current estimate, documented each period',
      explanation: 'QuickBooks knows what has been spent, not what is left. The estimate comes from the people running the job.',
      distractors: [
        { text: 'Contract value minus cost to date', feedback: 'That assumes zero profit and is not an estimate of remaining cost.' },
        { text: 'The original bid, never updated', feedback: 'A stale estimate hides fade. The WIP needs the current estimate.' }
      ]
    }
  ],
  check: [
    {
      id: 'l2-wip-c1',
      prompt: 'Contract $200,000; estimated total cost $160,000; cost to date $120,000; billed $140,000. What is earned revenue to date?',
      correct: '$150,000',
      explanation: '120,000 ÷ 160,000 = 75% complete; 200,000 × 75% = 150,000. (So the job is $10,000 underbilled.)',
      distractors: [
        { text: '$140,000', feedback: 'That is billed to date, not earned revenue.' },
        { text: '$120,000', feedback: 'That is cost to date. Earned revenue is contract value × percent complete.' }
      ]
    },
    {
      id: 'l2-wip-c2',
      prompt: 'A job bid at 22% gross margin now shows 15% on the WIP. This is called…',
      correct: 'Gross profit fade',
      explanation: 'Fade is a drop in expected profit since the bid or last report. Sureties watch for it repeating.',
      distractors: [
        { text: 'An overbilling', feedback: 'Overbilling compares billed with earned revenue, not expected margin over time.' },
        { text: 'A loss job', feedback: 'It is still profitable. A loss job is one where estimated cost exceeds contract value.' }
      ]
    },
    {
      id: 'l2-wip-c3',
      prompt: 'Estimated total cost on a job now exceeds its contract value. What is the usual accounting?',
      correct: 'Recognize the whole expected loss now, and tell the CPA',
      explanation: 'Expected losses on contracts are generally recognized in full when they become evident, not spread out.',
      distractors: [
        { text: 'Spread the loss over the remaining work', feedback: 'Losses are not deferred that way; the full expected loss is recognized.' },
        { text: 'Wait until the job is finished', feedback: 'Waiting would overstate profit on the statements the surety reads now.' }
      ]
    },
    {
      id: 'l2-wip-c4',
      prompt: 'A sub\'s jobs last a few days. At year end only one small job is open. What does the surety most likely also want?',
      correct: 'A completed-jobs schedule comparing bid and final gross profit for the year',
      explanation: 'With few open jobs, the completed-jobs history shows how well the company estimates and performs.',
      distractors: [
        { text: 'Nothing — a WIP is pointless for short jobs', feedback: 'The short WIP still proves the cut-off, and the completed-jobs history carries the weight.' },
        { text: 'Daily WIP schedules for every day of the year', feedback: 'No one asks for that. Period-end WIP plus completed jobs is the usual set.' }
      ]
    },
    {
      id: 'l2-wip-c5',
      type: 'written',
      prompt: 'Complete a WIP line for this made-up job and explain the result in one or two sentences for the owner.',
      scenario:
        'Contract $60,000 plus one approved change order of $5,000. Estimated total cost $52,000. Cost to date $39,000. Billed to date (gross of 10% retainage) $45,000. Original bid cost estimate was $46,800 on the $60,000 contract.',
      modelAnswer:
        "Contract value $65,000; estimated total cost $52,000; estimated gross profit $13,000 (20%). Cost to date $39,000, so 75% complete. Earned revenue $48,750. Billed $45,000, so underbilled $3,750 (an asset). Gross profit to date $9,750. At bid the margin was 22% ($13,200 on $60,000), so it has faded about 2 points even with the change order. For the owner: we've done more work than we've billed — about $3,750 is ready to bill — and the job is still profitable, but the expected margin has slipped a little since the bid.",
      keyPoints: [
        'Includes the approved change order in contract value ($65,000)',
        'Percent complete 75% by cost-to-cost and earned revenue $48,750',
        'Identifies $3,750 underbilled as an asset (using gross billings)',
        'Notes the margin fade from about 22% to 20%',
        'Explains the meaning in plain words for the owner'
      ]
    }
  ]
};

export const terms = [
  {
    id: 'work-in-progress-schedule',
    term: 'Work-in-progress (WIP) schedule',
    aka: ['WIP', 'WIP report', 'schedule of contracts in progress'],
    meaning:
      'A schedule of every open contract at a date showing contract value, estimated total cost, cost to date, percent complete, earned revenue, billings, over/under billing and expected gross profit.',
    inSoftware:
      'Not a built-in QuickBooks Online report. Built in a spreadsheet from project-level costs and invoices, plus the owner\'s estimates of cost to complete.',
    whyItMatters:
      'Sureties ask for it with year-end and often interim statements. It drives the over/under billing entry and shows whether jobs earn what they were bid to earn.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['invoice', 'file'],
    seeAlso: ['percentage-of-completion', 'gross-profit-fade', 'estimated-cost-to-complete']
  },
  {
    id: 'percentage-of-completion',
    term: 'Percentage of completion (cost-to-cost)',
    aka: ['POC', 'cost-to-cost', 'percent complete', 'input method'],
    meaning:
      'Measuring how far along a job is by dividing cost to date by estimated total cost, then recognizing that share of the contract value as earned revenue. Under ASC 606 this is a common input method for revenue recognized over time.',
    inSoftware: 'QuickBooks supplies cost to date by project; the division and the revenue figure live on the WIP schedule.',
    whyItMatters:
      'Sureties expect statements on this basis. Costs that do not reflect progress — some uninstalled materials, significant waste — may be excluded, a CPA judgment.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['invoice', 'file'],
    seeAlso: ['work-in-progress-schedule']
  },
  {
    id: 'gross-profit-fade',
    term: 'Gross profit fade (and gain)',
    aka: ['margin fade', 'profit fade', 'fade'],
    meaning:
      'A drop in a job\'s expected gross profit since it was bid or last reported. The opposite is a gain.',
    inSoftware: 'Seen by comparing successive WIP schedules or the bid estimate with the current one.',
    whyItMatters: 'Repeated fade tells an underwriter estimates or job control are weak, and can reduce bonding capacity.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['invoice', 'close-out'],
    seeAlso: ['work-in-progress-schedule']
  },
  {
    id: 'estimated-cost-to-complete',
    term: 'Estimated cost to complete',
    aka: ['cost to complete', 'ETC'],
    meaning: 'The current estimate of the remaining cost to finish a job. Cost to date plus this equals estimated total cost.',
    inSoftware: 'Not in QuickBooks. Get it in writing from the owner or project manager each period and keep it with the WIP.',
    whyItMatters:
      'The least certain number on the WIP. Too low an estimate raises percent complete and earned revenue, overstating profit.',
    subjects: ['bookkeeping'],
    stages: ['invoice'],
    seeAlso: ['work-in-progress-schedule', 'percentage-of-completion']
  }
];
