// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://www.acquisition.gov/far/32.103  (Progress payments under construction contracts: retainage
//     "should not be used as a substitute for good contract management"; CO "should not withhold funds
//     without cause"; not to exceed 10 percent of the approved estimated amount; paid promptly on completion)
//   https://www.acquisition.gov/far/52.232-5  (May 2014, para. (e): if satisfactory progress has not been made,
//     CO may retain a maximum of 10 percent until satisfactory progress is achieved; (g) bond premium
//     reimbursement not subject to retainage)
//   https://www.acquisition.gov/far/52.232-27 (Jan 2017: prime may withhold from a sub without interest
//     penalty only with prior written notice meeting para. (g), copy to the CO)
// State and local retainage rules (caps, release deadlines, interest, escrow) vary by state; none is stated here.
// The QuickBooks Online setup described is a common practice, not an Intuit feature.

export const lesson = {
  id: 'l3-retainage',
  title: 'Retainage: billing it, tracking it and getting it back',
  subject: 'bookkeeping',
  part: 'l3',
  stage: 'get-paid',
  order: 4,
  summary:
    'What retainage is, how federal practice differs from the subcontract the client actually signs, how to record retainage receivable (and retainage payable to the client\'s own subs) in QuickBooks Online, how to collect it at close-out, and how it appears on the balance sheet a surety reads.',
  terms: ['retainage', 'retainage-receivable', 'retainage-payable'],
  sections: [
    {
      heading: 'What retainage is',
      text:
        "Retainage is part of each progress payment held back until the work — or a defined part of it — is finished and accepted. It protects the payer against unfinished or defective work. It is not a discount and not a fee: the money is earned and billed, just paid later.\n\nMade-up example: this month's pay app shows $50,000 of work completed. With 10% retainage, $5,000 is held and $45,000 is due now. Over a $500,000 job, $50,000 could be waiting at the end — often most of the job's profit."
    },
    {
      heading: 'On federal jobs, and in the subcontract',
      text:
        "Federal practice limits retainage at the prime level. FAR 32.103 says retainage should not be a substitute for good contract management and the contracting officer should not withhold funds without cause; it may not exceed 10% of the approved estimated amount, and retained amounts are to be paid promptly once the contract requirements are complete. The fixed-price construction payment clause (FAR 52.232-5, May 2014) lets the contracting officer retain up to 10% when satisfactory progress has not been made, until it is.\n\nBut the sub's terms come from its subcontract, not directly from the FAR. Primes often hold retainage from subs as a matter of course, even when the government holds none from the prime. Read the subcontract for: the percent, whether it drops (for example at 50% complete), and what triggers release — the sub's own completion, the prime's final acceptance, or the prime's receipt of its own retainage.\n\nOn state and local public work, many states have statutes on retainage — caps, release deadlines, interest or escrow. They vary, so check the state's rules for each job rather than assuming."
    },
    {
      heading: 'Recording it in QuickBooks Online',
      text:
        "QuickBooks Online has no built-in retainage field, so a common setup is:\n1. Create an Other Current Asset account, \"Retainage Receivable.\"\n2. Create a service item, \"Retainage withheld,\" mapped to that account.\n3. On each progress invoice, bill the full work completed, then add a line with \"Retainage withheld\" as a negative amount.\n\nMade-up example: invoice lines total $50,000; retainage line −$5,000. The invoice total — accounts receivable — is $45,000, revenue is $50,000, and Retainage Receivable rises by $5,000.\n\nWhen retainage becomes due, create an invoice with an item \"Retainage billed\" mapped to the same Retainage Receivable account, as a positive amount. That moves it from Retainage Receivable into accounts receivable, and it is collected like any invoice. Revenue is not recorded twice. Use the project on every line so retainage reports by job."
    },
    {
      heading: 'Retainage payable to the client\'s own subs',
      text:
        "If the client holds back part of what it owes its own subs or suppliers, mirror the setup on the payable side: an Other Current Liability account, \"Retainage Payable,\" and bills that record the full cost with a negative line to that account. The vendor balance shows what is due now; Retainage Payable shows what is held.\n\nTwo cautions:\n• On federal work the flowed-down prompt-payment clause lets a prime (or a sub, toward its own subs) withhold without interest only after a written notice that states the amount, the reasons and what must be done, with a copy to the contracting officer. Holding back money \"just because the prime holds ours\" needs a basis in the subcontract and the right notice — a question for counsel if in doubt.\n• Release the client's subs' retainage when the client's terms say so; a sub's unpaid retainage can become a payment-bond claim against the prime's bond."
    },
    {
      heading: 'Collecting it at close-out',
      text:
        "Retainage is often the last and slowest money on a job. Start the release package as soon as the work is substantially complete:\n• A punch list completed and signed off.\n• Close-out documents the prime needs: warranties, as-builts, manuals, final certified payrolls, final lien or bond waivers.\n• A final pay app or a separate retainage invoice, as the subcontract requires.\n\nKeep a retainage schedule by job: amount held, date the work was completed, date the release was requested, follow-ups, and date received. Age it like receivables. Retainage that sits for a long time is a cash problem, and it can also be the evidence that a claim deadline is approaching (next lesson)."
    },
    {
      heading: 'How it shows on the balance sheet',
      text:
        "Show Retainage Receivable as its own line, not buried in accounts receivable, and Retainage Payable as its own liability. Retainage expected within the operating cycle is generally a current item; amounts not expected to be collected for a long time may be presented differently — that is the CPA's call when statements are compiled or reviewed.\n\nWhy it matters: a surety reading the statements looks at working capital and at how much of it is tied up in retainage, and compares retainage with the WIP schedule. Retainage that is old, disputed or on a troubled job may be questioned. Clean, job-by-job retainage records are part of what lets a growing sub get bonded."
    }
  ],
  caseLink:
    "In the live case, do the client's subcontracts provide for retainage — what percent, and what triggers release? Is any retainage being held right now, and where is it in the books? Sketch the accounts and items you would set up, and list the jobs with retainage outstanding in made-up figures.",
  resources: [
    { label: 'FAR 32.103 — Progress payments under construction contracts', url: 'https://www.acquisition.gov/far/32.103' },
    { label: 'FAR 52.232-5 — Payments under Fixed-Price Construction Contracts', url: 'https://www.acquisition.gov/far/52.232-5' },
    { label: 'FAR 52.232-27 — Prompt Payment for Construction Contracts', url: 'https://www.acquisition.gov/far/52.232-27' }
  ],
  practice: [
    {
      id: 'l3-ret-p1',
      prompt: 'A pay app shows $80,000 of work this period with 10% retainage (made-up). What is the invoice total due now, and where does the rest go?',
      correct: '$72,000 to accounts receivable; $8,000 to Retainage Receivable',
      explanation: 'Revenue is the full $80,000 earned. $8,000 is held, so it sits in Retainage Receivable until billed for release.',
      distractors: [
        { text: '$72,000 due; the $8,000 is not recorded until it is paid', feedback: 'The $8,000 is earned and billed now; leaving it out understates revenue and assets.' },
        { text: '$80,000 due; retainage is taken out when the payment arrives', feedback: 'That leaves $8,000 sitting in A/R as if it were overdue. Record retainage on the invoice.' },
        { text: '$72,000 due; the $8,000 is booked as a discount', feedback: 'Retainage is not a discount. It is earned and will be paid later.' }
      ]
    },
    {
      id: 'l3-ret-p2',
      prompt: 'Under FAR 52.232-5, when may the contracting officer retain up to 10% of a progress payment?',
      correct: 'When satisfactory progress has not been made, until it is',
      explanation: 'Retainage at the prime level is tied to unsatisfactory progress, and FAR 32.103 says funds should not be withheld without cause.',
      distractors: [
        { text: 'On every progress payment as a matter of course', feedback: 'Federal guidance is the opposite: not without cause, and not as a substitute for contract management.' },
        { text: 'Only on the final payment', feedback: 'The clause concerns progress payments while progress is unsatisfactory.' }
      ]
    },
    {
      id: 'l3-ret-p3',
      prompt: 'The government holds no retainage from the prime. Can the prime still hold retainage from the sub?',
      correct: 'Yes, if the subcontract provides for it',
      explanation: 'The sub\'s terms come from the subcontract. Read the percent and the release trigger there.',
      distractors: [
        { text: 'No, the FAR forbids retainage on subs', feedback: 'The FAR provisions discussed govern the government\'s retainage from the prime; the subcontract sets the sub\'s.' },
        { text: 'Only with the contracting officer\'s approval', feedback: 'Retainage under the subcontract is a matter between prime and sub.' }
      ]
    },
    {
      id: 'l3-ret-p4',
      prompt: 'Retainage held on the client\'s own subs belongs in…',
      correct: 'A Retainage Payable liability account',
      explanation: 'The cost is incurred and owed; part of it is simply paid later. It is a liability until released.',
      distractors: [
        { text: 'Retainage Receivable, netted against what the client is owed', feedback: 'Netting hides both numbers. Show what is owed to the client and what the client owes separately.' },
        { text: 'Nowhere until it is paid', feedback: 'Leaving it out understates job cost and liabilities.' }
      ]
    }
  ],
  check: [
    {
      id: 'l3-ret-c1',
      prompt: 'When the release of retainage is billed, how should the invoice be recorded?',
      correct: 'With an item mapped to Retainage Receivable, moving the amount into accounts receivable',
      explanation: 'Revenue was recorded when the work was billed. The release invoice only moves the balance from Retainage Receivable to A/R.',
      distractors: [
        { text: 'As new revenue', feedback: 'That would count the same revenue twice.' },
        { text: 'As a deposit when the check arrives, with no invoice', feedback: 'Then Retainage Receivable would never clear and income would be overstated.' }
      ]
    },
    {
      id: 'l3-ret-c2',
      prompt: 'What does FAR 32.103 say retainage should not be used as?',
      correct: 'A substitute for good contract management',
      explanation: 'It also says funds should not be withheld without cause and caps retainage at 10% of the approved estimated amount.',
      distractors: [
        { text: 'A source of interest income for the government', feedback: 'That is not what the section addresses.' },
        { text: 'A reason to delay final acceptance', feedback: 'The section says retained amounts are paid promptly once contract requirements are complete.' }
      ]
    },
    {
      id: 'l3-ret-c3',
      prompt: 'A state public job is starting. Where do you look for the retainage cap and release deadline?',
      correct: 'The subcontract and that state\'s public-works rules, which vary',
      explanation: 'State rules on caps, release timing, interest or escrow differ, and the subcontract adds its own terms.',
      distractors: [
        { text: 'FAR 32.103', feedback: 'The FAR governs federal contracts, not state or local ones.' },
        { text: 'It is always 10% everywhere', feedback: 'There is no single national figure for state and local work.' }
      ]
    },
    {
      id: 'l3-ret-c4',
      prompt: 'Why should Retainage Receivable be its own line on the balance sheet?',
      correct: 'So a surety, lender or CPA can see how much working capital is tied up in it and how old it is',
      explanation: 'Underwriters look at retainage separately and compare it with the WIP schedule.',
      distractors: [
        { text: 'Because it is a long-term asset in every case', feedback: 'It is generally current when expected within the operating cycle; classification is the CPA\'s call.' },
        { text: 'Because QuickBooks will not post it otherwise', feedback: 'It is a presentation choice for the reader, not a software rule.' }
      ]
    },
    {
      id: 'l3-ret-c5',
      type: 'written',
      prompt: 'A client has finished a job and $36,000 of retainage (made-up) has been held for four months. Write your plan to get it collected and keep the books right.',
      scenario:
        'The subcontract says retainage is released "upon final acceptance of the subcontractor\'s work." The punch list is done but not signed off. Final waivers and warranty letters have not been sent.',
      modelAnswer:
        "First, confirm in the books that $36,000 sits in Retainage Receivable for this job and nowhere else. Then build the release package the subcontract calls for: get the punch list signed off as accepted, send the warranty letters and other close-out documents, the final certified payrolls if required, and a final waiver for the amount actually being paid. Bill the release with an invoice using the retainage item mapped to Retainage Receivable, which moves it to A/R without new revenue. Log the date each item was sent and follow up on a schedule. Keep the retainage schedule aged by job so the owner can see it. If it still is not paid, flag the dates to the owner, since payment-bond claim deadlines may apply and counsel should be consulted before they run.",
      keyPoints: [
        'Confirms the amount sits in Retainage Receivable by job',
        'Assembles the release package the subcontract requires (acceptance, close-out documents, waivers)',
        'Bills the release without recording revenue twice',
        'Logs dates sent and follows up; ages retainage',
        'Watches claim deadlines and involves counsel if unpaid'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'retainage',
    term: 'Retainage',
    aka: ['retention', 'holdback', 'retained amount'],
    meaning:
      'Part of each progress payment held back until the work, or a defined part of it, is complete and accepted. Earned and billed, but paid later. On federal prime contracts it is limited (FAR 32.103: not without cause, not over 10%); in subcontracts the percent and release trigger come from the subcontract, and state public-works rules vary.',
    inSoftware:
      'QuickBooks Online has no retainage field. Common setup: a negative "Retainage withheld" line on each progress invoice mapped to a Retainage Receivable asset account; a "Retainage billed" item to the same account at release.',
    whyItMatters: 'It can hold most of a job\'s profit until the end, ties up working capital, and is read closely by sureties.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['invoice', 'get-paid', 'close-out'],
    seeAlso: ['retainage-receivable', 'retainage-payable']
  },
  {
    id: 'retainage-receivable',
    term: 'Retainage receivable',
    aka: ['retention receivable', 'contract retentions receivable'],
    meaning: 'The asset for retainage held by the customer (usually the prime) on work already billed.',
    inSoftware: 'An Other Current Asset account in QBO, fed by the negative retainage line on progress invoices and cleared by the release invoice.',
    whyItMatters: 'Shown on its own line so readers can see how much cash is tied up and how old it is.',
    subjects: ['bookkeeping'],
    stages: ['get-paid', 'close-out'],
    seeAlso: ['retainage', 'retainage-payable']
  },
  {
    id: 'retainage-payable',
    term: 'Retainage payable',
    aka: ['retention payable'],
    meaning: "The liability for amounts the client holds back from its own subcontractors or suppliers until release.",
    inSoftware: 'An Other Current Liability account in QBO, fed by a negative line on vendor bills.',
    whyItMatters: 'Keeps job cost complete and shows what the client still owes. Unpaid sub retainage can turn into a payment-bond claim.',
    subjects: ['bookkeeping'],
    stages: ['get-paid', 'close-out'],
    seeAlso: ['retainage', 'retainage-receivable']
  }
];
