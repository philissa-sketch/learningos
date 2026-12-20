// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
// - IRC 460 (long-term contracts must use percentage of completion; 460(e)(1) exceptions for
//   residential construction contracts and for other construction contracts estimated to be
//   completed within 2 years by a taxpayer meeting the 448(c) gross receipts test for the year
//   the contract is entered into; P.L. 119-21 (July 4, 2025) broadened the residential
//   exception for contracts entered into in tax years beginning after July 4, 2025):
//   https://www.law.cornell.edu/uscode/text/26/460
// - Rev. Proc. 2025-32, section 4.30 — for tax years beginning in 2026, the 448(c) gross
//   receipts test is met if average annual gross receipts for the 3 prior tax years do not
//   exceed $32,000,000 (read in the IRS PDF): https://www.irs.gov/pub/irs-drop/rp-25-32.pdf
// - IRS Publication 538 (rev. 01/2022) — points to IRC 460 for long-term contract methods:
//   https://www.irs.gov/publications/p538
// - IRS, About Form 3115 (change in accounting method): https://www.irs.gov/forms-pubs/about-form-3115
// - Georgia DOR Contractor FAQs (contractor is the consumer of materials; all contractors
//   must register for sales and use tax; government jobs not exempt; nonresident contractor
//   bond of at least 10% on contracts of $10,000 or more; 2% withholding on contracts of
//   $250,000 or more unless the bond is confirmed): https://dor.georgia.gov/node/57416
// Not verified and therefore stated generally: individual states' nexus thresholds,
// withholding rules for nonresident employees, and other states' contractor tax rules.

// Level 3, lesson 9.
export const lesson = {
  id: 'l3-taxes-at-scale',
  title: 'Taxes as the contractor grows: long-term contracts, other states and materials tax',
  subject: 'tax',
  part: 'l3',
  stage: 'file',
  order: 9,
  summary:
    'How IRC 460 decides when a contractor must report income on long-term contracts by percentage of completion, the small-contractor exception and the 2026 gross receipts figure, what changes when the client works in other states, how sales and use tax applies to construction materials, and where the bookkeeper stops and the CPA starts.',
  terms: ['long-term-contract', 'small-construction-contract-exception', 'gross-receipts-test', 'completed-contract-method', 'state-tax-nexus'],
  sections: [
    {
      heading: 'Long-term contracts and IRC 460',
      text:
        "A long-term contract, for tax, is generally one to build or install something that is not finished in the same tax year it starts. A construction job begun in October and finished in March is one.\n\nIRC 460(a) says income from a long-term contract is figured under the percentage-of-completion method: each year, the contractor reports the share of the contract price that matches the share of estimated total cost incurred so far.\n\nMade-up example: a $600,000 subcontract with $480,000 of estimated cost. By December 31, $120,000 of cost is in — 25%. Under percentage of completion, 25% of the price ($150,000) is reported that year, whatever was billed or collected.\n\nThat is why accurate job costs and estimates-to-complete matter for tax, not only for the surety."
    },
    {
      heading: 'The small-contractor exception and the gross receipts test',
      text:
        "IRC 460(e)(1)(B) lets a construction contract out of the percentage-of-completion requirement if, when the contract is entered into, both are true:\n• the contractor estimates it will be completed within 2 years of starting; and\n• the contractor meets the gross receipts test of IRC 448(c) for that tax year.\n\nThe test: average annual gross receipts for the 3 prior tax years do not exceed an inflation-adjusted figure. For tax years beginning in 2026, that figure is $32,000,000 (Rev. Proc. 2025-32, section 4.30). It changes every year — check it each year rather than remembering it. Gross receipts of related businesses can be combined; the CPA decides who counts.\n\nContracts that qualify may use another permitted method — for example the completed-contract method (report the whole profit in the year the job is finished), or the contractor's overall cash or accrual method. Choosing among them is a tax decision for the CPA.\n\nSeparately, residential construction contracts have their own exception, broadened by a 2025 law for contracts entered into in tax years beginning after July 4, 2025. That is not government subcontracting, so it is just a note here."
    },
    {
      heading: 'When a growing contractor loses the exception',
      text:
        "Two things take a contract out of the exception:\n• Size — the 3-year average of gross receipts goes over the year's limit. Because the test looks back three years, a jump in one year may not trip it right away, and dropping back does not fix it right away either.\n• Length — a single job expected to take more than 2 years, which is common on bigger public work.\n\nThe test is applied when each contract is entered into. Jobs signed in an exempt year generally keep their treatment; new contracts signed after the client fails the test fall under percentage of completion. Any change in accounting method may also need Form 3115 — how and when is the CPA's call.\n\nYour job: keep a list of open contracts with the date signed, the expected length, price, estimated cost and cost to date; and track gross receipts by year. Raise it with the CPA before the year the client is likely to cross the line, not after."
    },
    {
      heading: 'Working in other states',
      text:
        "Bigger public work often means jobs across state lines. Each new state can bring:\n• Registration — qualifying the company to do business there with the secretary of state, and contractor licensing where required.\n• Income or franchise tax — physically working in a state usually creates nexus; the company may owe tax there, and an S corporation's owner may need to file a nonresident return or be included in a composite or withholding arrangement.\n• Payroll — employees working in another state may create withholding and unemployment obligations there. Rules on who is taxed where differ by state.\n• Sales and use tax — registration and use tax on materials brought into the state.\n\nGeorgia (for out-of-state contractors working in Georgia): the Department of Revenue requires a nonresident contractor bond of at least 10% of the contract price on contracts of $10,000 or more, and on contracts of $250,000 or more 2% is withheld unless the bond is confirmed. Other states have their own versions.\n\nThe bookkeeper's part: track revenue, payroll and property by state from the first job there — that is the data the CPA needs to apportion income and decide filings."
    },
    {
      heading: 'Sales and use tax on construction materials',
      text:
        "This is state law, and states split roughly two ways:\n• Contractor as consumer — the contractor pays tax when it buys materials (or owes use tax if the vendor did not charge it), and does not charge sales tax on its construction contract.\n• Contractor as retailer — in some states or some contract types, the contractor buys materials for resale and charges tax to its customer.\nMany states also treat lump-sum and time-and-materials contracts, or federal jobs, differently.\n\nGeorgia (worked example): the Department of Revenue treats the contractor as the consumer of all tangible personal property used in performing a contract. Tax is paid at purchase; if materials that become part of real property were bought without tax, the contractor accrues use tax. All contractors must register, and contractors cannot buy materials tax-free even when the work is for a government agency.\n\nIn QuickBooks, keep tax paid on materials in job cost with the materials, and set up a use tax payable account for tax accrued when vendors did not charge it."
    },
    {
      heading: "Your part as bookkeeper, and as tax preparer",
      text:
        "Your bookkeeping part:\n• Job costing that is accurate and current, with estimates-to-complete updated monthly.\n• A contract list with date signed, expected length, price and status.\n• Gross receipts by year, and by related company if there is one.\n• Revenue, payroll and property by state.\n• Use tax accrued monthly; sales tax registration kept current.\n\nYour part as the tax preparer, with the owner:\n• Each new contract: does it fit the small-contract exception when signed (expected to finish within 2 years, and gross receipts under the year's limit)? Write the answer on the contract list.\n• Method: qualifying contracts can use the company's normal method (or completed-contract); contracts that don't qualify use percentage of completion for tax, with the look-back calculation (Form 8697) when they finish.\n• Changes: if a method change is needed, file Form 3115 with the return for the year of change.\n• States: register and withhold before work starts in a new state, then file there and apportion income as that state requires, including nonresident filings for the owner.\n\nAt this size these calls carry real money. Make them in the fall, not in March, and getting a second opinion before a method change is good practice."
    }
  ],
  caseLink:
    "In the live case, list the jobs that were open at year end: the date each was signed, expected length, price, estimated cost and cost to date. What were gross receipts in each of the last three years? Has the client worked, or bid, outside Georgia? How are materials coded — is there any sign of purchases with no sales tax charged? Write the questions for the CPA.",
  resources: [
    { label: 'IRC 460 — Special rules for long-term contracts', url: 'https://www.law.cornell.edu/uscode/text/26/460' },
    { label: 'Rev. Proc. 2025-32 (2026 inflation adjustments; see section 4.30)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
    { label: 'IRS — About Form 3115, Application for Change in Accounting Method', url: 'https://www.irs.gov/forms-pubs/about-form-3115' },
    { label: 'Georgia Department of Revenue — Contractor FAQs', url: 'https://dor.georgia.gov/node/57416' }
  ],
  practice: [
    {
      id: 'l3-tax460-p1',
      prompt:
        'A $900,000 subcontract (made up) has $720,000 of estimated cost. At year end $360,000 of cost is in. Under percentage of completion, how much revenue is reported this year?',
      correct: '$450,000 — half the cost is in, so half the price is reported',
      explanation: '$360,000 ÷ $720,000 = 50%; 50% of $900,000 = $450,000, regardless of what was billed or collected.',
      distractors: [
        {
          text: '$360,000 — the cost incurred',
          feedback: 'Percentage of completion reports a share of the contract price, not the cost.'
        },
        {
          text: 'Whatever was billed this year',
          feedback: 'Billing can run ahead of or behind the work. The method uses cost incurred over estimated total cost.'
        },
        {
          text: 'Nothing until the job is finished',
          feedback: 'That is the completed-contract method, which a contract may use only if it qualifies for an exception.'
        }
      ]
    },
    {
      id: 'l3-tax460-p2',
      prompt: 'For tax years beginning in 2026, what is the IRC 448(c) gross receipts test limit used by the small construction contract exception?',
      correct: 'Average annual gross receipts for the 3 prior years of $32,000,000 or less',
      explanation: 'Rev. Proc. 2025-32, section 4.30, sets $32,000,000 for tax years beginning in 2026. It is adjusted for inflation every year.',
      distractors: [
        {
          text: '$25,000,000 in the current year',
          feedback: '$25 million is the base figure in the statute before inflation adjustment, and the test uses a 3-year average of prior years.'
        },
        {
          text: '$32,000,000 of gross receipts in the current year alone',
          feedback: 'The figure is right but the test looks at the average of the 3 prior tax years.'
        }
      ]
    },
    {
      id: 'l3-tax460-p3',
      prompt: 'Georgia (worked example): the client buys concrete for a job. How does Georgia treat the contractor for sales and use tax?',
      correct: 'As the consumer — it pays tax on the materials, or accrues use tax if none was charged',
      explanation: 'The Georgia DOR treats contractors as the consumer of the materials they use in performing a contract.',
      distractors: [
        {
          text: 'As a reseller — it buys tax-free and charges sales tax to the prime',
          feedback: 'That is how some other states or contract types work, not Georgia for construction materials.'
        },
        {
          text: 'As exempt, if the job is for a government agency',
          feedback: 'Georgia says contractors cannot buy materials tax-free even for government work.'
        }
      ]
    },
    {
      id: 'l3-tax460-p4',
      prompt: 'A contractor well under the gross receipts limit signs a public job expected to take 30 months. Does the small construction contract exception apply?',
      correct: 'No — the contract is not expected to be completed within 2 years',
      explanation: 'Both conditions must be met: expected completion within 2 years, and the gross receipts test. A 30-month job fails the first.',
      distractors: [
        {
          text: 'Yes, because the contractor passes the gross receipts test',
          feedback: 'Passing the size test is not enough; the length test must be met too.'
        },
        {
          text: 'Yes, because government contracts are always exempt',
          feedback: 'IRC 460 has no exception for government contracts.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l3-tax460-c1',
      prompt: 'When is a contract tested for the small construction contract exception?',
      correct: 'When the contract is entered into, using that year\'s gross receipts test and the estimated length',
      explanation: 'IRC 460(e)(1)(B) applies the estimate and the gross receipts test as of the year the contract is entered into.',
      distractors: [
        {
          text: 'At the end of the job, based on how long it actually took',
          feedback: 'The test uses the estimate made when the contract is entered into.'
        },
        {
          text: 'Every year, for every open contract',
          feedback: 'The exception is decided for each contract in the year it is entered into, not retested each year.'
        }
      ]
    },
    {
      id: 'l3-tax460-c2',
      prompt: "Who decides whether the client should change accounting method for its contracts and whether to file Form 3115?",
      correct: "The tax preparer, with the owner, using the contract list and gross receipts history",
      explanation: "Method choice and changes are tax decisions, made by whoever prepares the return — you, when you do — with the owner, from facts gathered early.",
      distractors: [
        {
          text: 'The bookkeeper, by switching the QuickBooks reports to percentage of completion',
          feedback: 'Changing a report does not change a tax method. That is a tax decision, made with the owner and filed on Form 3115 when needed.'
        },
        {
          text: 'The surety',
          feedback: 'The surety looks at the statements; it does not decide the tax method.'
        }
      ]
    },
    {
      id: 'l3-tax460-c3',
      prompt: 'The client sends two employees to a job in another state for four months. What is the bookkeeper\'s most useful first step?',
      correct: "Track revenue, payroll and costs for that state separately, and settle registration and withholding before work starts",
      explanation: "Working in a state usually creates obligations there. Clean by-state data, gathered from day one, lets you decide what that state requires.",
      distractors: [
        {
          text: 'Nothing — only the home state matters for an S corporation',
          feedback: 'Other states can tax income earned there and require payroll withholding and registration.'
        },
        {
          text: 'Move the employees to independent contractor status for that job',
          feedback: 'Worker status depends on the facts of the work, not on where the job is.'
        }
      ]
    },
    {
      id: 'l3-tax460-c4',
      prompt: 'A qualifying short job uses the completed-contract method. When is its profit reported?',
      correct: 'In the tax year the contract is completed',
      explanation: 'Under the completed-contract method, revenue and costs are reported when the job is finished.',
      distractors: [
        {
          text: 'As each pay application is billed',
          feedback: 'That is closer to an accrual billing method, not the completed-contract method.'
        },
        {
          text: 'Spread evenly over the years the job runs',
          feedback: 'Spreading by progress is percentage of completion. Completed-contract reports at the end.'
        }
      ]
    },
    {
      id: 'l3-tax460-c5',
      type: 'written',
      prompt: "As the client's tax preparer, write the note you would send the owner in the fall about growth and contract accounting.",
      scenario:
        'Made-up figures: gross receipts were $3.1 million, $5.8 million and (projected) $9.4 million for the last three years. The client just signed its first job expected to run about 28 months, and has bid on work in a neighboring state. Two supplier invoices this year had no sales tax charged.',
      modelAnswer:
        "Hi — a few items to settle before year end. 1) Contracts: the job you signed this year is expected to run about 28 months. Because it is expected to take more than 2 years, it does not fit the small-contract exception, so for tax it will be reported by percentage of completion as the work progresses, with a look-back calculation when it finishes. Your other jobs still qualify and stay as they are. 2) Gross receipts: $3.1M, $5.8M and about $9.4M projected — still well under the 2026 limit of $32M, but growing fast; I'm tracking it each year. 3) The neighboring state: if you win that bid, we register and set up payroll withholding there before work starts, and I'll track revenue, payroll and costs for that state from day one. 4) Use tax: two supplier invoices had no Georgia sales tax; I've accrued use tax on them, because Georgia treats contractors as the consumer of their materials. Nothing here changes a tax method this year; if that changes, I'll walk you through it first.",
      keyPoints: [
        "Explains that the 28-month job fails the 2-year test and what that means for tax",
        "Gives gross receipts by year compared with the current-year limit",
        "Notes that the other contracts still qualify",
        "Sets up the other-state registration and withholding before work starts, with by-state tracking",
        "Flags the untaxed material purchases and the use tax accrual",
        "Tells the owner before any method change"
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'long-term-contract',
    term: 'Long-term contract (tax)',
    aka: ['IRC 460 contract', 'section 460'],
    meaning:
      'For federal income tax, generally a contract to build, install or manufacture something that is not completed in the tax year it is entered into. Under IRC 460, income on such contracts is figured by percentage of completion unless an exception applies.',
    inSoftware:
      'QuickBooks does not apply IRC 460. The bookkeeper keeps job costs, estimates and a contract list; the tax preparer computes any tax adjustment.',
    whyItMatters: 'Once a contractor loses the exceptions, tax income follows progress on each job, not billing or cash.',
    subjects: ['tax'],
    stages: ['file'],
    seeAlso: ['small-construction-contract-exception', 'completed-contract-method']
  },
  {
    id: 'small-construction-contract-exception',
    term: 'Small construction contract exception',
    aka: ['IRC 460(e) exception', 'small contractor exception', '2-year exception'],
    meaning:
      'IRC 460(e)(1)(B): a construction contract need not use percentage of completion if, when it is entered into, the contractor expects to finish it within 2 years and meets the IRC 448(c) gross receipts test for that year.',
    inSoftware: 'Nothing in the software. Keep each contract\'s signing date and expected length on the contract list.',
    whyItMatters: 'It lets smaller contractors use simpler methods. Growth or one long job can end it for new contracts.',
    subjects: ['tax'],
    stages: ['file', 'award'],
    seeAlso: ['gross-receipts-test', 'long-term-contract']
  },
  {
    id: 'gross-receipts-test',
    term: 'Gross receipts test (IRC 448(c))',
    aka: ['448(c) test', 'small business taxpayer test'],
    meaning:
      'A size test met when average annual gross receipts for the 3 prior tax years do not exceed an inflation-adjusted limit — $32,000,000 for tax years beginning in 2026 (Rev. Proc. 2025-32). Receipts of related businesses can be combined.',
    inSoftware: 'Run a profit and loss by year for the 3 prior years; the tax preparer decides what counts as gross receipts and which related companies are combined.',
    whyItMatters: 'Several small-business tax rules, including the construction contract exception, depend on it.',
    subjects: ['tax'],
    stages: ['file'],
    seeAlso: ['small-construction-contract-exception']
  },
  {
    id: 'completed-contract-method',
    term: 'Completed-contract method',
    aka: ['CCM'],
    meaning:
      'A method of reporting income on a contract in which all revenue and costs are reported in the year the contract is completed. Available for tax only to contracts that qualify for an exception to IRC 460.',
    inSoftware: 'Not a QuickBooks setting. The tax preparer applies it in the tax workpapers from job cost reports.',
    whyItMatters: 'It can defer income on qualifying jobs, but it is a tax method choice, made by the preparer with the owner.',
    subjects: ['tax'],
    stages: ['file'],
    seeAlso: ['long-term-contract']
  },
  {
    id: 'state-tax-nexus',
    term: 'Nexus (state tax)',
    aka: ['state nexus', 'doing business in a state'],
    meaning:
      'Enough connection with a state that the state can require a business to register, collect or pay its taxes, or withhold from wages. Working on a job site in a state usually creates it. Thresholds and rules differ by state and by tax.',
    inSoftware: 'Use a class or location for each state so revenue, payroll and costs can be reported by state.',
    whyItMatters: 'Out-of-state jobs can bring income, payroll, sales and use tax and registration duties that are costly to fix later.',
    subjects: ['tax'],
    stages: ['award', 'file'],
    seeAlso: ['long-term-contract']
  }
];
