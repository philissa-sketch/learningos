// Sources checked (2026-12-16):
//   https://www.dol.gov/agencies/whd/forms/wh347  ("use of Form WH-347 itself is optional"
//     but weekly payroll information is required; OMB Control No. 1235-0008, expires
//     01/31/2028; online fillable version at /agencies/whd/forms/wh347-web)
//   https://www.law.cornell.edu/cfr/text/29/5.5  (29 CFR 5.5(a)(3): records kept 3 years after
//     all work on the prime contract is completed; weekly certified payrolls to the
//     contracting agency or the entity that maintains records; prime responsible for
//     submitting subs' payrolls; last four SSN digits on weekly submissions, full information
//     kept and provided on request; Statement of Compliance contents; handwritten or legally
//     valid electronic signature; falsification under 18 U.S.C. 1001 and 31 U.S.C. 3729.
//     5.5(a)(4) apprentices registered with DOL Office of Apprenticeship or a recognized State
//     Apprenticeship Agency, ratio limits, unregistered paid full rate. 5.5(a)(2) withholding.
//     5.5(a)(7) debarment. 5.5(b) CWHSSA: over $100,000, 1.5x basic rate over 40 hours in a
//     workweek, liquidated damages per worker per day)
//   https://www.dol.gov/agencies/whd/fact-sheets/66-dbra  (weekly pay; weekly certified
//     payrolls; common issues; debarment for three years)
//   https://www.dol.gov/agencies/whd/fact-sheets/66E-DBRA-compliance-fringe-benefit-requirements
//     (cash in lieu of fringe excluded from the overtime premium)
//   https://quickbooks.intuit.com/learn-support/en-us/help-article/special-payroll/set-certified-payroll-reports-quickbooks-online/L3GPr0AJj_US_en_US
//   https://quickbooks.intuit.com/learn-support/en-us/help-article/payroll-reports/create-review-certified-payroll-report-quickbooks/L5mWL9ujT_US_en_US
//     (QBO Payroll Premium and Elite: WH-347 generated as a spreadsheet; needs a Project,
//     weekly timesheets, a weekly pay schedule, standard and overtime pay types per
//     classification; project ID, wage determination number, payroll number, worker entry
//     number, cash-in-lieu-of-fringe and apprentice details entered by hand; no state forms)
//   Note: DOL revised Form WH-347 in 2025 (OMB approval reported January 2025, with DOL
//     resources released December 2025); confirm the version the prime and agency accept.
//
// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.

// Certified payroll, lesson 2 — see PLANNING.md.
export const lesson = {
  id: 'cp-running-certified-payroll',
  title: 'Running certified payroll, week by week',
  subject: 'bookkeeping',
  part: 'cp',
  stage: 'get-paid',
  order: 2,
  summary:
    'What a weekly certified payroll report and its Statement of Compliance contain, how a sub submits it through the prime, what records to keep and for how long, apprentices and federal overtime, the common errors and what they cost, and what QuickBooks Online Payroll does — and does not — do for it.',
  terms: [
    'certified-payroll',
    'form-wh-347',
    'statement-of-compliance',
    'contract-work-hours-and-safety-standards-act',
    'registered-apprentice',
    'debarment'
  ],
  sections: [
    {
      heading: 'The weekly report',
      text:
        "On a Davis-Bacon job, every contractor and sub with laborers or mechanics on site must submit a certified payroll for each week covered work was performed. It shows, for each worker:\n\n• An identifying number (the last four digits of the Social Security number on weekly submissions — full SSN, address, phone and email are kept in the company's records, not sent each week)\n• Classification for each block of hours — and, for an apprentice, that status\n• Hours worked each day and for the week, straight time and overtime\n• Basic hourly rate, fringe paid in cash or to plans, gross pay for the job and for all work that week\n• Each deduction and the net pay\n\nThe workers themselves must be paid weekly on covered work — the payroll and the report follow that weekly rhythm. Covered workers need a weekly pay schedule in the payroll system, even if the company's other employees are paid every two weeks."
    },
    {
      heading: 'WH-347 and the Statement of Compliance',
      text:
        "DOL's Form WH-347 is the standard format. Using it is optional — a payroll in another form with the same information is acceptable — but submitting the payroll information is not. DOL revised WH-347 in 2025 and offers an online fillable version; check which version the prime and the agency accept. State prevailing-wage programs often use their own forms or online systems.\n\nEach week's payroll is \"certified\" by a signed Statement of Compliance. The signer — the owner, or an agent who pays or supervises payment — certifies that:\n\n• The payroll and records are correct and complete\n• Each worker was paid the full weekly wages earned, with no rebates and only permitted deductions\n• Each worker was paid at least the wage and fringe rates for the work actually performed\n\nThe signature must be handwritten or a legally valid electronic signature. Falsifying it can bring civil or criminal prosecution under federal law. The bookkeeper prepares it; the person who signs should be someone who can truly vouch for it."
    },
    {
      heading: 'Who it goes to, and what to keep',
      text:
        "A subcontractor sends its certified payrolls up the chain — to the contractor above it, which sends them, with its own, to the prime. The prime submits all of them to the contracting agency (or, on federally assisted work, to the owner or sponsor who keeps them for the agency). The prime is responsible for its subs' payrolls, so expect it to check yours and hold payment when one is missing or wrong.\n\nKeep the full payroll records — names, full SSNs, addresses, classifications, rates, daily and weekly hours, deductions, wages paid, fringe plan records and apprentice registrations — for at least three years after all the work on the prime contract is completed. That date belongs to the prime, not to when your part ended, so file it by job and ask the prime when the contract closed."
    },
    {
      heading: 'Apprentices and overtime',
      text:
        "Apprentices: a worker can be paid an apprentice rate only if individually registered in an apprenticeship program registered with DOL's Office of Apprenticeship or a recognized state apprenticeship agency — and only within the program's ratio of apprentices to journeyworkers on the site. A \"helper\" or trainee who is not registered must be paid the full rate for the work done. Keep each apprentice's registration in the file.\n\nOvertime: on covered contracts over $100,000, the Contract Work Hours and Safety Standards Act requires time and a half of the basic rate for hours over 40 in a workweek. The Fair Labor Standards Act also generally applies. Two details catch payroll systems:\n\n• Overtime is figured on the basic rate. Fringe paid as cash in lieu of benefits is owed for every hour, but it is not multiplied by one and a half.\n• The 40 hours are counted by workweek — a fixed seven-day period — not by pay period. When a worker splits the week between covered and other jobs, ask the CPA or a prevailing-wage specialist how the hours are counted before the first such week.\n\nOvertime violations under that law also carry liquidated damages for each worker for each day of violation."
    },
    {
      heading: 'Where it goes wrong — and what it costs',
      text:
        "The errors that come up again and again:\n\n• Paying the wrong classification, or not splitting hours between classifications\n• Fringe paid on straight hours only, or plan credit taken without annualizing\n• An \"apprentice\" who is not registered, or too many apprentices for the ratio\n• Overtime computed on the wrong rate, or not at all for covered hours\n• Late or missing weekly reports, including weeks a sub worked\n\nThe consequences are concrete. The agency can withhold contract payments — from this contract and others the prime holds — to cover unpaid wages and liquidated damages; the prime will pass that withholding down to the sub at fault. Back wages have to be paid. Violations showing disregard of obligations to workers or subcontractors can lead to contract termination and debarment from government contracts, generally for three years. For a company trying to get bonded, any of these is a red flag to a surety."
    },
    {
      heading: 'Running it in QuickBooks Online Payroll',
      text:
        "Intuit's current help says QuickBooks Online Payroll Premium and Elite can produce a WH-347 certified payroll report. The setup it requires:\n\n• A Project for the covered job, with time entered on it through weekly timesheets\n• The covered employees on a weekly pay schedule\n• A standard-time and an overtime pay type for each classification on the job (with the wage-determination rate)\n• Optionally, retirement and health benefits set up so company-paid fringe appears on the report\n\nWhat it leaves to you: the report comes out as a spreadsheet, and you enter the project ID, wage-determination number, payroll number and worker entries by hand, along with cash in lieu of fringe and apprentice details. Intuit's articles cover the federal WH-347 only — not state forms or portals — and do not submit anything for you. Check the current plan features before telling a client what their plan does.\n\nMany contractors with steady prevailing-wage work use dedicated certified payroll software or a payroll provider that handles it, especially when several states or agency portals are involved. Whatever the tool, review each week's report against the wage determination before it is signed."
    }
  ],
  caseLink:
    'If the live case turns out to have prevailing-wage work: does the company have its own employees on covered sites, or only subs? Which QBO Payroll plan, or other provider, runs its payroll now — and could it produce a WH-347? Do any of its regular subs have employees on site, and will they be able to send certified payrolls up to the company each week? List what you would need to set up before the first covered week.',
  resources: [
    { label: 'DOL — Form WH-347, Payroll (for contractors\' optional use)', url: 'https://www.dol.gov/agencies/whd/forms/wh347' },
    { label: 'eCFR mirror — 29 CFR 5.5, contract provisions (records, certified payrolls, apprentices, overtime)', url: 'https://www.law.cornell.edu/cfr/text/29/5.5' },
    { label: 'DOL Fact Sheet #66 — The Davis-Bacon and Related Acts', url: 'https://www.dol.gov/agencies/whd/fact-sheets/66-dbra' },
    {
      label: 'Intuit — Set up certified payroll reports in QuickBooks Online Payroll',
      url: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/special-payroll/set-certified-payroll-reports-quickbooks-online/L3GPr0AJj_US_en_US'
    },
    {
      label: 'Intuit — Create and review your certified payroll report in QuickBooks Online Payroll',
      url: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/payroll-reports/create-review-certified-payroll-report-quickbooks/L5mWL9ujT_US_en_US'
    }
  ],
  practice: [
    {
      id: 'cp-certified-p1',
      prompt: 'Is a covered contractor required to use Form WH-347?',
      correct: 'No — the form is optional, but the weekly payroll information is required',
      explanation:
        'DOL accepts the same information in another format. What is not optional is submitting a certified payroll for each week of covered work.',
      distractors: [
        {
          text: 'Yes — only the WH-347 is accepted',
          feedback: 'DOL says use of the form itself is optional. Primes or agencies may prefer it, but the rule is about the information.'
        },
        {
          text: 'No — certified payroll is only needed if DOL asks for it',
          feedback: 'Certified payrolls are submitted every week covered work is performed, without being asked.'
        }
      ]
    },
    {
      id: 'cp-certified-p2',
      prompt: 'The company is a first-tier sub on a covered federal job. Where do its weekly certified payrolls go?',
      correct: 'To the prime contractor, which submits them to the contracting agency',
      explanation:
        'The prime is responsible for submitting all certified payrolls, including its subs\'. Subs send theirs up the chain.',
      distractors: [
        {
          text: 'Directly to DOL\'s Wage and Hour Division',
          feedback: 'Payrolls go to the contracting agency (or the owner or sponsor on assisted work), through the prime — not to WHD each week.'
        },
        {
          text: 'Nowhere — they are kept in the company\'s files',
          feedback: 'Records are kept too, but the weekly certified payroll is submitted.'
        }
      ]
    },
    {
      id: 'cp-certified-p3',
      prompt:
        'Made-up figures: an electrician\'s determination is $36.00 basic plus $12.00 fringe, and the company pays the fringe in cash. On a contract over $100,000, what is owed per overtime hour?',
      correct: '$66.00 — $54.00 (1.5 x $36.00) plus $12.00 fringe',
      explanation:
        'Overtime is time and a half of the basic rate. Cash paid in lieu of fringe is owed for every hour but is not multiplied.',
      distractors: [
        {
          text: '$72.00 — 1.5 x $48.00',
          feedback: 'That multiplies the cash fringe too. The premium is figured on the basic rate only.'
        },
        {
          text: '$54.00 — fringe is not owed on overtime hours',
          feedback: 'Fringe is owed for all hours worked, overtime included.'
        }
      ]
    },
    {
      id: 'cp-certified-p4',
      prompt: 'A new hire calls himself an apprentice but is not registered in any program. What rate is he owed on a covered job?',
      correct: 'The full rate for the classification of the work he performs',
      explanation:
        'Only workers individually registered in a registered program, within its ratio, may be paid apprentice rates.',
      distractors: [
        {
          text: 'The apprentice rate, since he is learning',
          feedback: 'The apprentice rate needs registration in a program registered with DOL or a recognized state agency.'
        },
        {
          text: 'The lowest laborer rate on the determination',
          feedback: 'Rate follows the work actually done. If he does electrician work, he is owed the electrician rate.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'cp-certified-c1',
      prompt: 'What does the Statement of Compliance certify?',
      correct: 'That the payroll is correct and complete, workers got full wages with only permitted deductions, and at least the required rates for the work done',
      explanation:
        'Those three points are what the signer vouches for each week — which is why a false certification carries civil and criminal exposure.',
      distractors: [
        {
          text: 'That federal income tax was withheld correctly',
          feedback: 'Tax withholding is regular payroll. The statement is about wages, deductions and prevailing rates.'
        },
        {
          text: 'That the company carries workers\' comp insurance',
          feedback: 'Insurance is a separate contract requirement, not part of the Statement of Compliance.'
        }
      ]
    },
    {
      id: 'cp-certified-c2',
      prompt: 'How long must the full payroll records for a covered job be kept?',
      correct: 'At least three years after all work on the prime contract is completed',
      explanation:
        'The clock runs from the prime contract\'s completion, not from when the sub\'s part ended — so file by job and find out when the prime contract closed.',
      distractors: [
        {
          text: 'Three years after the sub\'s last day on the job',
          feedback: 'The period runs from completion of all work on the prime contract, which can be much later.'
        },
        {
          text: 'One year after the last certified payroll',
          feedback: 'The requirement is at least three years after the prime contract is complete.'
        }
      ]
    },
    {
      id: 'cp-certified-c3',
      prompt: 'A sub underpaid its workers on a federal job. What can the contracting agency do first that the sub will feel quickly?',
      correct: 'Withhold contract payments to cover the back wages, which the prime passes down to the sub',
      explanation:
        'Withholding is the first tool and can reach the prime\'s other contracts. Termination and debarment are possible for violations showing disregard of obligations to workers or subcontractors.',
      distractors: [
        {
          text: 'Nothing until DOL finishes a court case',
          feedback: 'Payments can be withheld on the agency\'s own action or at DOL\'s request, without waiting for a court.'
        },
        {
          text: 'Charge the sub a fee on its next tax return',
          feedback: 'Prevailing-wage enforcement works through the contract — withholding, back wages, debarment — not the tax return.'
        }
      ]
    },
    {
      id: 'cp-certified-c4',
      prompt: 'Per Intuit\'s current help, what must be set up in QBO Payroll before it can produce a WH-347?',
      correct: 'A Project with weekly timesheet hours, a weekly pay schedule, and standard and overtime pay types for each classification',
      explanation:
        'Those pieces let QBO Payroll Premium or Elite build the report. Fields like the wage-determination number are still entered by hand on the spreadsheet.',
      distractors: [
        {
          text: 'Nothing — QBO detects government jobs automatically',
          feedback: 'QBO knows nothing about coverage. Everything comes from the setup you build from the contract.'
        },
        {
          text: 'A state prevailing-wage registration in QBO',
          feedback: 'Intuit\'s articles cover the federal WH-347 only; state forms are handled outside it.'
        }
      ]
    },
    {
      id: 'cp-certified-c5',
      type: 'written',
      prompt: 'Write your weekly certified-payroll checklist for a covered job, from timesheets to signature.',
      scenario:
        'The company has two employees on a covered federal job over $100,000: one works as a laborer and part of some days as an equipment operator; the other is a registered apprentice. Fringe is paid partly in cash and partly to a health plan. The prime wants the WH-347 by each Tuesday for the prior week. Payroll runs in QBO Payroll Premium.',
      modelAnswer:
        "1. Collect the week's timesheets on the Project, with hours split by classification each day (laborer vs. operator). 2. Run the weekly payroll with each classification's standard and overtime pay types at the wage-determination rates; overtime at 1.5 x basic only for hours over 40 in the workweek; cash fringe on every hour, not multiplied. 3. Check the apprentice's registration is on file, the rate matches the program's step, and the ratio on site is within the program's limit. 4. Confirm the health-plan credit used is the annualized hourly amount. 5. Generate the WH-347 spreadsheet; enter the project ID, wage-determination number, payroll number, worker entries, cash in lieu of fringe and apprentice details. 6. Compare every rate to the determination. 7. Have the owner sign the Statement of Compliance. 8. Send it to the prime by Tuesday and file a copy with the full records for at least three years after the prime contract is completed.",
      keyPoints: [
        'Records hours by classification each day and pays each at its own rate',
        'Computes overtime on the basic rate only, over 40 hours in the workweek, with fringe on all hours',
        'Checks the apprentice\'s registration and the ratio',
        'Uses the annualized plan credit for the fringe paid to the health plan',
        'Completes the hand-entered fields and checks rates against the determination before signing',
        'Gets the Statement of Compliance signed, sends it to the prime on time, and keeps the records'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'certified-payroll',
    term: 'Certified payroll',
    aka: ['certified payroll report', 'CPR', 'weekly certified payroll'],
    meaning:
      'The weekly payroll report a contractor or sub on a prevailing-wage job submits — for Davis-Bacon work, up through the prime to the contracting agency — showing each covered worker\'s classification, hours, rates, fringe, deductions and pay, with a signed Statement of Compliance.',
    inSoftware:
      'QuickBooks Online Payroll Premium and Elite can generate the federal WH-347 as a spreadsheet once the Project, weekly pay schedule and classification pay types are set up; some fields are entered by hand. Many contractors use dedicated software.',
    whyItMatters:
      'It is the proof, week by week, that the prevailing wage was paid. Missing or wrong reports hold up payment and can lead to withholding and debarment.',
    subjects: ['bookkeeping'],
    stages: ['get-paid'],
    seeAlso: ['form-wh-347', 'statement-of-compliance']
  },
  {
    id: 'form-wh-347',
    term: 'Form WH-347',
    aka: ['WH-347', 'WH347', 'DOL payroll form'],
    meaning:
      'DOL\'s standard form for weekly certified payrolls on Davis-Bacon work. Its use is optional — the same information in another format is acceptable — but the weekly payroll information is required. DOL revised it in 2025 and offers an online fillable version.',
    inSoftware:
      'QuickBooks Online Payroll Premium and Elite produce it as a spreadsheet; the project ID, wage-determination number, payroll number and some worker details are added by hand.',
    whyItMatters:
      'Primes and agencies often ask for it by name. Check which version they accept, and whether a state job needs a different form or portal.',
    subjects: ['bookkeeping'],
    stages: ['get-paid'],
    seeAlso: ['certified-payroll', 'statement-of-compliance']
  },
  {
    id: 'statement-of-compliance',
    term: 'Statement of Compliance',
    aka: ['certification', 'payroll certification', 'WH-347 page 2'],
    meaning:
      'The signed certification on each weekly certified payroll that the payroll is correct and complete, that workers got their full weekly wages with only permitted deductions, and that each was paid at least the required rates for the work performed.',
    inSoftware:
      'Not produced finished by the software — reviewed and signed (by hand or with a legally valid electronic signature) by the owner or an agent who pays or supervises pay.',
    whyItMatters:
      'A false statement can bring civil or criminal prosecution under federal law. The person signing must be able to stand behind every line.',
    subjects: ['bookkeeping'],
    stages: ['get-paid'],
    seeAlso: ['certified-payroll']
  },
  {
    id: 'contract-work-hours-and-safety-standards-act',
    term: 'Contract Work Hours and Safety Standards Act',
    aka: ['CWHSSA', 'Contract Work Hours Act'],
    meaning:
      'The federal law that, on covered contracts over $100,000, requires laborers and mechanics to be paid one and a half times their basic rate for hours over 40 in a workweek, with liquidated damages for each worker for each day of violation.',
    inSoftware:
      'An overtime pay type for each classification at 1.5 x the basic rate. Cash in lieu of fringe is added straight, not multiplied.',
    whyItMatters:
      'Overtime figured on the total package, or missed on covered hours, is one of the most common certified-payroll errors.',
    subjects: ['bookkeeping'],
    stages: ['get-paid'],
    seeAlso: ['certified-payroll']
  },
  {
    id: 'registered-apprentice',
    term: 'Registered apprentice',
    aka: ['apprentice', 'apprentice rate'],
    meaning:
      'A worker individually registered in an apprenticeship program registered with DOL\'s Office of Apprenticeship or a recognized state apprenticeship agency. Only such workers, within the program\'s ratio, may be paid below the full prevailing rate on a covered job.',
    inSoftware:
      'A separate pay type at the program\'s step rate; apprentice details are entered on the certified payroll. Keep the registration with the payroll records.',
    whyItMatters:
      'An unregistered "apprentice," or one over the ratio, is owed the full rate for the work performed — an easy back-wage finding.',
    subjects: ['bookkeeping'],
    stages: ['mobilize', 'get-paid'],
    seeAlso: ['certified-payroll']
  },
  {
    id: 'debarment',
    term: 'Debarment',
    aka: ['debarred', 'excluded from government contracts'],
    meaning:
      'Being barred from receiving government contracts (and subcontracts) for a period — for Davis-Bacon violations, generally three years. Debarred firms and individuals are listed in SAM.gov.',
    inSoftware: 'Not in QuickBooks.',
    whyItMatters:
      'For a contractor building a public-work business it is close to the end of that business, and any prevailing-wage finding is a red flag to a surety.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['get-paid'],
    seeAlso: ['certified-payroll']
  }
];
