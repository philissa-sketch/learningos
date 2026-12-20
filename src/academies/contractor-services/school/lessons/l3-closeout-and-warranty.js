// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
// - FAR 52.246-21, Warranty of Construction (1 year from final acceptance; from the date
//   of possession for parts the Government takes over early; written notice; Government
//   may repair at contractor's expense): https://www.acquisition.gov/far/52.246-21
// - FAR 46.710(e) (the contracting officer MAY insert 52.246-21 in a fixed-price
//   construction contract when a warranty clause is approved under agency procedures —
//   it is not in every contract): https://www.acquisition.gov/far/46.710
// - FAR 4.703 (contractor records: generally 3 years after final payment, longer if a
//   clause says so; page showed FAC 2026-01): https://www.acquisition.gov/far/4.703
// - IRS, How long should I keep records (3 / 6 / 7 years; employment tax records at
//   least 4 years): https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records
// - Georgia SB 315 (2020), final waiver form under O.C.G.A. 44-14-366:
//   https://gov.georgia.gov/document/2020-signed-legislation/sb-315/download
// Not verified here and therefore stated only generally: tax timing of warranty reserves
// (left to the CPA), state construction-defect limitation and repose periods (left to counsel).

// Level 3, lesson 7.
export const lesson = {
  id: 'l3-closeout-and-warranty',
  title: 'Closeout and warranty: finishing the job on paper',
  subject: 'bonds',
  part: 'l3',
  stage: 'close-out',
  order: 7,
  summary:
    'What has to happen between "the work is done" and "the job is closed": punch list, substantial and final completion, the closeout package, getting retainage released, the warranty period that follows, a reserve for call-backs, and which records to keep and for how long.',
  terms: ['punch-list', 'substantial-completion', 'closeout-package', 'warranty-reserve'],
  sections: [
    {
      heading: 'Done in the field is not done on paper',
      text:
        "On a bigger public job, the last 5% of the money often takes the longest. The crew has moved on, but the job still owes a punch list, a stack of closeout documents and a final payment that includes retainage.\n\nFor the books this matters because:\n• Retainage can sit on the balance sheet for months after the work is finished.\n• Final job cost is not final until the last bills, call-backs and back-charges are in.\n• A surety reads a job that never closes as a job that might still lose money."
    },
    {
      heading: 'Punch list, substantial completion, final completion',
      text:
        "• Punch list — the list of small items still to fix or finish, made on a walk-through near the end. Each trade gets its own items.\n• Substantial completion — the point where the work is complete enough for the owner to use it for its purpose, with only punch-list items left. Contracts often tie the start of warranties, the release of some retainage, and the end of delay damages to this date.\n• Final completion / final acceptance — every punch item done and every closeout document delivered. On federal work, the Government's final acceptance is the date that matters for the warranty and for final payment.\n\nThe exact definitions and what each one triggers are in the prime contract and flow down into the subcontract. Read the subcontract for your client's dates — they can be later than the prime's."
    },
    {
      heading: 'The closeout package',
      text:
        "What the prime usually needs from a sub before it will release final payment and retainage (the subcontract lists the exact items):\n• As-built drawings or marked-up plans showing what was actually installed.\n• Operation and maintenance (O&M) manuals and product data for equipment installed.\n• Manufacturer and installer warranties, with start dates.\n• Training sign-offs, test reports and inspection certificates, where required.\n• Final lien waivers or payment releases — from the client, and from the client's own subs and suppliers.\n• On prevailing-wage jobs, confirmation that all certified payroll reports are in.\n• A final invoice or pay application for the remaining balance and retainage.\n\nYour part is the money side: the final billing, the final waivers collected from lower-tier subs, and a check that every sub bill on the job is paid or accounted for."
    },
    {
      heading: 'The warranty period',
      text:
        "After acceptance, the client usually owes a period of call-backs — fixing defects in its work at its own cost.\n\nFederal work: when a fixed-price construction contract includes FAR 52.246-21, Warranty of Construction, the warranty runs for one year from the date of final acceptance. If the Government takes possession of part of the work early, the year for that part starts on the possession date. The contracting officer gives written notice of defects; if the contractor does not fix them in a reasonable time, the Government may have them fixed at the contractor's expense. That clause is optional — the contracting officer may include it when it is approved — so check the actual contract.\n\nThe prime flows this down. A sub's warranty in the subcontract may run as long as the prime's, or longer. Separate manufacturer warranties pass through to the owner. And state laws on construction defects can reach back far longer than any warranty — how long is a question for counsel."
    },
    {
      heading: 'Setting aside a warranty reserve',
      text:
        "Call-backs cost labor and material after the revenue is already booked. Without a reserve, the job looks more profitable than it is, and a later year carries the cost.\n\nOne way to book it (made-up figures): a job billed at $400,000; past call-backs ran about 0.5% of revenue, so the estimate is $2,000.\n• At completion: debit Warranty expense (a job cost on that job), credit Accrued warranty liability — $2,000.\n• When the crew goes back to fix a leak: debit Accrued warranty liability, credit cash or payables for the actual cost.\n• At the end of the warranty period: release whatever is left, with a note.\n\nTag the warranty work to the original job in QuickBooks so it shows up in that job's final cost. For tax, a warranty reserve is generally not deductible when it is booked; the deduction waits until the warranty work is actually done. So when you prepare the return, add back the change in the reserve as a book-tax difference (Schedule M-1 on the 1120-S, when it is required), and deduct warranty costs in the year they are paid or incurred."
    },
    {
      heading: 'Records after closeout',
      text:
        "Closing the job is not the end of its file.\n• Federal contracts with an audit-and-records clause: FAR 4.703 generally requires records to be available for 3 years after final payment — longer if a clause says so.\n• Prevailing-wage payroll records have their own retention rule under the contract and the Department of Labor's regulations.\n• IRS: generally 3 years after filing, 6 years if income was understated by more than 25%, and employment tax records at least 4 years.\n• Insurance audits, bonding reviews and defect claims can ask for job records years later.\n\nA practical rule: keep each job's contract, change orders, pay applications, waivers, certified payrolls, closeout package and warranty log together, and keep the whole file for the longest period that applies — ask counsel and the CPA what that is for this client."
    }
  ],
  caseLink:
    "In the live case, pick the most recently finished job. Is there any retainage still open on it? Which closeout documents did the prime ask for, and were they sent? Were final waivers collected from the subs? Has any call-back work been done since, and where was it booked? Write down what is missing.",
  resources: [
    { label: 'FAR 52.246-21 — Warranty of Construction', url: 'https://www.acquisition.gov/far/52.246-21' },
    { label: 'FAR 46.710 — when the construction warranty clause is used', url: 'https://www.acquisition.gov/far/46.710' },
    { label: 'FAR 4.703 — contractor records retention', url: 'https://www.acquisition.gov/far/4.703' },
    { label: 'IRS — How long should I keep records?', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records' }
  ],
  practice: [
    {
      id: 'l3-closeout-p1',
      prompt: 'A federal fixed-price construction contract includes FAR 52.246-21. When does the one-year warranty start for work the Government did not take over early?',
      correct: 'On the date of final acceptance of the work',
      explanation: 'The clause runs the warranty for one year from final acceptance; for parts the Government takes possession of early, it runs from the possession date.',
      distractors: [
        {
          text: 'On the date the sub finished its own work',
          feedback: "The clause measures from the Government's final acceptance. The subcontract may set its own date, but that is not what the FAR clause says."
        },
        {
          text: 'On the date of the contract award',
          feedback: 'A warranty covers finished work, so it starts at acceptance, not award.'
        },
        {
          text: 'On the date of final payment',
          feedback: 'Payment and warranty are separate. The clause starts the year at final acceptance.'
        }
      ]
    },
    {
      id: 'l3-closeout-p2',
      prompt: 'Which item is usually part of a sub\'s closeout package?',
      correct: 'As-built drawings, O&M manuals, warranties and final lien waivers',
      explanation: 'These are the documents a prime needs before it can close out with the owner and release final payment and retainage.',
      distractors: [
        {
          text: "The sub's year-end financial statements",
          feedback: 'Statements go to the surety or lender, not into a job closeout package.'
        },
        {
          text: 'The original bid estimate',
          feedback: 'The estimate is the client\'s own working paper. The prime needs proof of what was built and that everyone was paid.'
        }
      ]
    },
    {
      id: 'l3-closeout-p3',
      prompt:
        'A job just reached final acceptance. Revenue was $250,000 (made up) and call-backs typically run 1% of revenue. How do you book the reserve?',
      correct: 'Debit Warranty expense $2,500 on that job; credit Accrued warranty liability $2,500',
      explanation: 'The expense lands on the job that caused it, in the period the revenue was earned. Actual call-back costs later reduce the liability.',
      distractors: [
        {
          text: 'Wait and book call-back costs when they happen',
          feedback: 'That is the cash view. The job looks more profitable than it is, and a later period carries its cost.'
        },
        {
          text: 'Debit Retainage receivable; credit Warranty income',
          feedback: 'Retainage is money owed to the client. A warranty reserve is an expected cost, not income.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l3-closeout-c1',
      prompt: 'What is substantial completion?',
      correct: 'The point where the owner can use the work for its purpose, with only punch-list items left',
      explanation: 'Contracts often tie retainage release, warranty start and the end of delay damages to it. The exact definition is in the contract.',
      distractors: [
        {
          text: 'The day the last punch-list item is done and all documents are delivered',
          feedback: 'That is final completion. Substantial completion comes earlier, with the punch list still open.'
        },
        {
          text: 'When 50% of the contract has been billed',
          feedback: 'Completion is about the work being usable, not about how much has been billed.'
        }
      ]
    },
    {
      id: 'l3-closeout-c2',
      prompt: 'Does every federal construction contract include the FAR 52.246-21 one-year warranty?',
      correct: 'No — the contracting officer may include it when a warranty clause is approved; read the contract',
      explanation: 'FAR 46.710(e) makes the clause permissive. When it is there, it is one year from final acceptance; the subcontract may set a different period.',
      distractors: [
        {
          text: 'Yes, it is mandatory in every federal construction contract',
          feedback: 'FAR 46.710(e) says the contracting officer "may" insert it, when approved under agency procedures.'
        },
        {
          text: 'No, federal construction contracts never carry warranties',
          feedback: 'Many do, through 52.246-21 or other terms. You have to read the contract.'
        }
      ]
    },
    {
      id: 'l3-closeout-c3',
      prompt: 'The crew goes back to fix a leak under warranty. Where does the cost go?',
      correct: 'Against the accrued warranty liability, tagged to the original job',
      explanation: 'The reserve was set up for exactly this. Tagging the original job keeps its final cost honest.',
      distractors: [
        {
          text: 'To overhead, since the job is closed',
          feedback: 'That hides the true cost of the job. Warranty work belongs to the job that caused it.'
        },
        {
          text: 'To a new job, so the old one stays closed',
          feedback: 'A new job would make the old job look more profitable than it really was.'
        }
      ]
    },
    {
      id: 'l3-closeout-c4',
      prompt: 'For a federal contract with an audit-and-records clause, how long does FAR 4.703 generally require records to be available?',
      correct: '3 years after final payment, unless a clause or other rule requires longer',
      explanation: 'FAR 4.703 sets 3 years after final payment as the general rule. Other rules (IRS, payroll, state law) may need longer, so keep the longest that applies.',
      distractors: [
        {
          text: '1 year after final acceptance',
          feedback: 'That is the warranty period under 52.246-21, not the records rule.'
        },
        {
          text: 'Until the job is closed out',
          feedback: 'Records rules run well past closeout. Audits often come later.'
        }
      ]
    },
    {
      id: 'l3-closeout-c5',
      type: 'written',
      prompt: 'Write a closeout checklist for the money side of a finished federal subcontract.',
      scenario:
        'The client finished its work on a federal job three weeks ago. The prime holds retainage, has sent a list of closeout documents, and the subcontract carries a one-year warranty from final acceptance. Two of the client\'s subs have not sent final waivers.',
      modelAnswer:
        "1. Confirm the punch list is done and get the date of final acceptance in writing — the warranty year runs from it. 2. Send the closeout documents the prime listed (as-builts, O&M manuals, warranties), keeping copies. 3. Collect final waivers/releases from both subs before paying their final bills; confirm their suppliers are paid. 4. Confirm all certified payroll reports were submitted. 5. Prepare the final invoice or pay application for the remaining balance and retainage, with the client's own final release — signed only when the final payment clears. 6. Track the retainage receivable until it is paid. 7. Book a warranty reserve on this job, note it as a book-tax difference for the return, and tag any call-back work to this job. 8. Put the whole job file together and keep it at least 3 years after final payment, longer if the contract or counsel says so.",
      keyPoints: [
        'Gets the final acceptance date, since the warranty runs from it',
        'Sends the closeout documents the prime listed',
        "Collects final waivers from the client's subs before paying them",
        'Bills the final balance and retainage, and signs the final release only after payment clears',
        'Sets up a warranty reserve on the job and notes it as a book-tax difference',
        'Keeps the job file for the required retention period'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'punch-list',
    term: 'Punch list',
    aka: ['punchlist', 'snag list'],
    meaning:
      'The list of small items still to fix or finish near the end of a job, made on a walk-through with the owner or prime. Finishing it is usually a condition of final completion and final payment.',
    inSoftware: 'Not a transaction. Labor and material spent on punch items are job costs on that job.',
    whyItMatters: 'An open punch list holds up final payment and retainage — often the last profit on the job.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['close-out'],
    seeAlso: ['substantial-completion', 'closeout-package']
  },
  {
    id: 'substantial-completion',
    term: 'Substantial completion',
    aka: ['substantially complete', 'beneficial occupancy'],
    meaning:
      'The point at which the work is complete enough for the owner to use it for its intended purpose, with only punch-list items left. Final completion (or, on federal work, final acceptance) comes after every punch item and closeout document is done. The contract defines both.',
    inSoftware: 'Nothing switches on. Note the date on the job; contracts often tie retainage release and warranty start to it.',
    whyItMatters: 'Dates for retainage, warranties and delay damages often hang on it, and a sub\'s dates may differ from the prime\'s.',
    subjects: ['bonds'],
    stages: ['close-out'],
    seeAlso: ['punch-list', 'closeout-package']
  },
  {
    id: 'closeout-package',
    term: 'Closeout package',
    aka: ['closeout documents', 'closeout submittals'],
    meaning:
      'The documents a contractor must deliver to finish a job: typically as-built drawings, operation and maintenance manuals, warranties, test and inspection reports, final lien waivers or payment releases, and a final invoice or pay application. The contract lists the exact items.',
    inSoftware: 'Attach copies to the job (customer/project) record; the final invoice is the only transaction.',
    whyItMatters: 'Primes usually hold final payment and retainage until the package is complete.',
    subjects: ['bonds'],
    stages: ['close-out'],
    seeAlso: ['punch-list', 'warranty-reserve']
  },
  {
    id: 'warranty-reserve',
    term: 'Warranty reserve',
    aka: ['accrued warranty liability', 'warranty accrual', 'call-back reserve'],
    meaning:
      'An estimate of what call-back and warranty work on completed jobs will cost, booked as an expense on the job and a liability when the job is finished, then reduced as warranty work is actually done.',
    inSoftware:
      'A journal entry: debit a warranty expense (job cost) account tagged to the job, credit an Accrued warranty liability account. Later warranty costs are coded against the liability, tagged to the original job.',
    whyItMatters:
      'Without it, finished jobs look more profitable than they are and later periods carry their cost. For tax, the reserve generally is not deductible until the warranty work is done, so it is a book-tax difference on the return.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['close-out'],
    seeAlso: ['closeout-package']
  }
];
