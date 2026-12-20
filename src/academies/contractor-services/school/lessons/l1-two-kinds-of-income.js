// Sources checked (2026-12-16):
// - https://quickbooks.intuit.com/learn-support/en-us/help-article/intuit-subscriptions/learn-usage-limits-quickbooks-online/L6THMltE4_US_en_US
//   (QBO Plus: classes and locations limited to 40 combined)
// - https://quickbooks.intuit.com/learn-support/en-us/manage-stock-and-projects/projects-faqs/00/239679  (Projects in Plus, Advanced, Accountant)
// - https://www.irs.gov/instructions/i1099mec  (payments to corporations, including LLCs taxed as C or S corporations,
//   generally not reported on 1099-NEC; $2,000 threshold for 2026 payments)
// - https://www.irs.gov/forms-pubs/about-form-w-9  (payees give an updated W-9 with their tax classification)
// Every figure is made up. No client names, numbers or documents.

// Level 1, lesson 5 — see PLANNING.md.
export const lesson = {
  id: 'l1-two-kinds-of-income',
  title: 'Two kinds of income in one company',
  subject: 'bookkeeping',
  part: 'l1',
  stage: 'invoice',
  order: 5,
  summary:
    'A company that is paid to run other companies\' projects and also runs its own jobs as a sub has two businesses in one set of books. How to keep them apart in QuickBooks Online Plus — customers, income accounts, classes or locations, and Projects — so each one\'s profit is real, and how to tie any 1099s received back to income.',
  terms: ['class-tracking', 'location-tracking', 's-corporation', 'form-w-9',
    'form-1099-nec',
    'quickbooks-project'
  ],
  sections: [
    {
      heading: 'Two businesses, one set of books',
      text:
        "Stream one: the company is paid, on a regular schedule, to project-manage for other companies. There are no job materials or subs; the cost is mostly the owner's time. Margins are high and steady.\n\nStream two: the company runs its own jobs as a first-tier sub — it buys materials, hires subs, and carries the job's risk. Margins vary job by job.\n\nMixed together, the steady fee income hides how the jobs are really doing. A surety looks hard at contracting results — gross profit on jobs, and how well estimates held. If the fees are blended in, the contracting work looks better than it is, and nobody can tell which side made the money."
    },
    {
      heading: 'First, confirm who is being paid',
      text:
        "Before booking the project-management income, confirm how it is paid:\n\n• Does the paying company pay the S corporation, against the company's invoice, to its EIN? Then it is company income.\n• Or does it pay the owner personally — for example on its own payroll, with a W-2 to the owner? Then it is not the company's income at all, and does not belong in these books.\n\nThe bank deposits show where the money landed, but not on whose behalf. Ask, and get the paperwork (an agreement, invoices, or the payer's 1099 or W-2). If anything is unclear, it goes to the CPA."
    },
    {
      heading: 'Customers and income accounts',
      text:
        "Set up each paying company as its own customer. Then give each stream its own income account:\n\n• Project management fees (or Consulting / Management fee income)\n• Contract revenue (for jobs the company performs)\n\nUse a service item for each — for example \"PM services\" mapped to the fee account and \"Contract work\" mapped to contract revenue — so the item on each invoice drives the income account automatically. Invoice the PM work per the agreement, every two weeks if that is the pay cycle, so each deposit matches an invoice payment.\n\nWith one company paying for both kinds of work, the item on each invoice line keeps the streams apart."
    },
    {
      heading: 'Classes, locations and Projects in QBO Plus',
      text:
        "QBO Plus gives three tools, each for a different question:\n\n• Class — a category you choose that can go on each line of a transaction. Two classes, for example \"PM services\" and \"Contracting\", split every income and cost line by stream, and Profit and Loss by Class shows each stream's results.\n• Location — set once per transaction (on most forms), often used for a division, office or region. It can split by stream too, but it cannot split one transaction across both.\n• Project — one per job. Income, bills, expenses and time assigned to it build that job's profit.\n\nA common setup: classes for the two streams, and Projects for each contracting job. Keep the class list short — in QBO Plus classes and locations together are limited to 40. Turn on \"Warn me when a transaction isn't assigned a class\" so nothing goes untracked."
    },
    {
      heading: '1099s received, and why they may stop',
      text:
        "Payers who used the company for services may send it a Form 1099-NEC. Before the S election, as an LLC, the company may well have received them.\n\nAfter the S election, payers who have an updated W-9 showing the S corporation classification are generally not required to issue a 1099-NEC, because payments to corporations are generally exempt. The exception that matters here: a federal executive agency paying the company directly for services still reports it on a 1099-NEC. Some payers send them anyway; others stop. Either way:\n\n• The books, not the 1099s, are the income record. Every dollar received is income whether a 1099 arrived or not.\n• For each 1099 received, tie its total to that customer's payments in QBO for the year (sales by customer), and note any difference — timing, a payment by card, or an error by the payer.\n• Send each paying company an updated W-9 after the election, so their records show the right name, EIN and classification.\n\nA 1099 that does not match goes on a short list for the CPA, with the reason."
    },
    {
      heading: 'What this gives the client',
      text:
        "Done this way, the year-end reports answer the questions a CPA, a surety and a lender will ask:\n\n• Profit and Loss by Class: how much each stream earned and cost\n• Project profitability: which jobs made money\n• Sales by Customer: who paid the company, matched to any 1099s\n\nAnd for the owner, it shows plainly whether the contracting side is paying its way or living on the project-management fees."
    }
  ],
  resources: [
    { label: 'QuickBooks: Usage limits by plan', url: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/intuit-subscriptions/learn-usage-limits-quickbooks-online/L6THMltE4_US_en_US' },
    { label: 'QuickBooks: Projects FAQs', url: 'https://quickbooks.intuit.com/learn-support/en-us/manage-stock-and-projects/projects-faqs/00/239679' },
    { label: 'IRS: About Form W-9', url: 'https://www.irs.gov/forms-pubs/about-form-w-9' }
  ],
  caseLink:
    'In the live case, list each company that pays for project-management work. Is each one paying the company, against its invoice, or the owner personally? Did any send 1099s, and do they tie to the deposits? Has each been sent a W-9 showing the S corporation? Sketch the classes, income accounts and items you would set up for the two streams.',
  practice: [
    {
      id: 'l1-two-kinds-of-income-p1',
      prompt: 'Which QBO Plus setup best keeps project-management fees apart from contracting income on the profit and loss?',
      correct: 'Separate income accounts and items for each stream, with a class for each stream',
      explanation:
        'Income accounts split the revenue; classes carry the split through costs too, so Profit and Loss by Class shows each stream\'s profit.',
      distractors: [
        {
          text: 'One income account, with the stream written in the memo',
          feedback: 'Memos do not drive reports. Nothing would total by stream.'
        },
        {
          text: 'A separate QBO company for the PM work',
          feedback: 'It is one legal company with one tax return. Two QBO files would split books that must be filed together.'
        }
      ]
    },
    {
      id: 'l1-two-kinds-of-income-p2',
      prompt: 'One supplier invoice covers materials for two different jobs. Which tool can split it?',
      correct: 'Project (and class) assigned on each line of the bill',
      explanation: 'Customer/Project and class can be set line by line, so one bill can be split between jobs.',
      distractors: [
        {
          text: 'Location',
          feedback: 'Location is set once for the whole transaction on most forms, so it cannot split one bill between two jobs.'
        },
        {
          text: 'A memo on the bill',
          feedback: 'A memo explains; it does not assign cost to a job.'
        }
      ]
    },
    {
      id: 'l1-two-kinds-of-income-p3',
      prompt:
        'A company that paid for PM services all year sent no 1099-NEC this year, after the client sent its new W-9 showing the S corporation. Is that a problem?',
      correct: 'Generally no — payments to corporations are generally exempt, and the income is still in the books',
      explanation:
        'With a W-9 showing a corporation, a private payer is generally not required to issue a 1099-NEC (a federal agency paying directly still is). The income is reported because it is in the books, not because a 1099 arrived.',
      distractors: [
        {
          text: 'Yes — the income cannot be reported without a 1099',
          feedback: 'Income is reported whether or not a 1099 is received. The books are the record.'
        },
        {
          text: 'Yes — the payer must be asked to issue one',
          feedback: 'There is generally no requirement for them to issue one to a corporation. No need to chase it.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l1-two-kinds-of-income-c1',
      prompt: 'Why does a surety care whether PM fees and contracting income are kept apart?',
      correct: 'Mixed together, steady fee income hides how the contracting jobs actually performed',
      explanation:
        'Underwriters judge the contracting work — job margins and how well estimates held. Blended income makes that impossible to see.',
      distractors: [
        {
          text: 'Because fee income cannot be shown on financial statements',
          feedback: 'It can; it just needs its own line so it does not disguise the job results.'
        },
        {
          text: 'Because PM fees are not taxable',
          feedback: 'They are taxable income like any other. The issue is visibility, not tax.'
        }
      ]
    },
    {
      id: 'l1-two-kinds-of-income-c2',
      prompt:
        'Deposits arrive every two weeks from a company the owner manages projects for. What should you confirm before booking them as the company\'s income?',
      correct: 'That the payer is paying the S corporation, against its invoice — not paying the owner personally',
      explanation:
        'If the payer runs the owner through its own payroll, the money is the owner\'s wages, not this company\'s income. Paperwork settles it.',
      distractors: [
        {
          text: 'Only that the amounts match the bank statement',
          feedback: 'Matching amounts does not tell you whose income it is.'
        },
        {
          text: 'Whether the deposits should be classed as Contracting',
          feedback: 'Class comes after you know it is company income — and PM fees would go to the PM class anyway.'
        }
      ]
    },
    {
      id: 'l1-two-kinds-of-income-c3',
      prompt: 'A 1099-NEC received from a payer is higher than that customer\'s payments in QBO for the year. What is the right next step?',
      correct: "Find the difference — timing, a misposted deposit, or a payer error — before filing",
      explanation:
        "The 1099 is a check on the books, not the books themselves. Trace the gap. If the books are right, report what the books support, ask the payer for a corrected 1099, and keep the reconciliation in the file in case the IRS asks.",
      distractors: [
        {
          text: 'Book a journal entry to raise income to match the 1099',
          feedback: 'That records income you cannot trace. Find the cause first.'
        },
        {
          text: 'Ignore it, since 1099s no longer apply after the S election',
          feedback: 'A 1099 received still has to be explained, even if the payer did not have to send it.'
        }
      ]
    },
    {
      id: 'l1-two-kinds-of-income-c4',
      prompt: 'In QBO Plus, what is the limit to keep in mind when planning classes and locations?',
      correct: 'Classes and locations together are limited to 40',
      explanation: 'The limit is combined. A short class list — the two streams, maybe a few more — stays well under it; jobs belong in Projects, not classes.',
      distractors: [
        {
          text: 'Only one class per transaction is allowed',
          feedback: 'Class can be assigned per line when that setting is chosen.'
        },
        {
          text: 'Classes are not available in Plus',
          feedback: 'Class and location tracking are part of QBO Plus.'
        },
        {
          text: 'Each Project must have its own class',
          feedback: 'Projects track jobs on their own. Making a class per job wastes the limit and duplicates the Project.'
        }
      ]
    },
    {
      id: 'l1-two-kinds-of-income-c5',
      type: 'written',
      prompt: 'Describe the QBO Plus setup you would use to keep the two income streams apart, and what you would check at year end.',
      scenario:
        'S corporation, formerly an LLC. Paid every two weeks by more than one company to project-manage. Also runs its own short jobs as a first-tier sub with a few regular subs. QuickBooks Online Plus.',
      modelAnswer:
        "Customers: each paying company and each general contractor as its own customer, with each contracting job set up as a Project under the GC. Income accounts: Project management fees and Contract revenue, with a service item mapped to each so invoices post to the right one. Classes: two — PM services and Contracting — on every income and cost line, with the class warning turned on. Costs: subs and materials on bills assigned to the job's Project and the Contracting class. Before booking PM income I'd confirm each payer pays the company against its invoice, not the owner personally. Year end: run Profit and Loss by Class and project profitability; tie any 1099s received to Sales by Customer and trace any differences before filing; confirm every payer has the company's updated W-9 showing the S corporation.",
      keyPoints: [
        'A customer for each payer, and a Project for each contracting job',
        'Separate income accounts driven by items',
        'Classes (or locations) for the two streams, assigned to costs as well as income',
        'Confirms the PM payers pay the company, not the owner personally',
        'Ties any 1099s received to customer payments and traces differences before filing',
        'Sends updated W-9s showing the S corporation'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'class-tracking',
    term: 'Class tracking',
    aka: ['classes', 'class'],
    meaning:
      'A QuickBooks Online feature for tagging transactions with a category you define — such as a line of business — so reports can be run by that category.',
    inSoftware:
      'Turned on in Account and settings → Advanced → Categories. Can be assigned to each line or to the whole transaction. In QBO Plus, classes and locations together are limited to 40. Report: Profit and Loss by Class.',
    whyItMatters:
      'For a contractor with more than one kind of income, classes show each stream\'s real profit instead of one blended number.',
    subjects: ['bookkeeping'],
    stages: ['invoice', 'file'],
    seeAlso: ['location-tracking']
  },
  {
    id: 'location-tracking',
    term: 'Location tracking',
    aka: ['locations', 'departments', 'divisions'],
    meaning:
      'A QuickBooks Online feature for tagging each transaction with a location, department or division, so reports can be run by it. The label can be renamed (for example to Division).',
    inSoftware:
      'Turned on in Account and settings → Advanced → Categories. Set once per transaction on most forms, not per line. Counts toward the same 40 limit as classes in QBO Plus. Report: Profit and Loss by Location.',
    whyItMatters:
      'Useful when a whole transaction belongs to one division. When one invoice or bill must be split, use classes instead.',
    subjects: ['bookkeeping'],
    stages: ['invoice', 'file'],
    seeAlso: ['class-tracking']
  }
];
