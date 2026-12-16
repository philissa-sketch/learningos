// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
// - FAR 52.215-2, Audit and Records—Negotiation (audit rights over cost-reimbursement,
//   incentive, T&M, labor-hour and price-redeterminable contracts, and where certified
//   cost or pricing data was required; flows down to subcontracts above the simplified
//   acquisition threshold of those kinds): https://www.acquisition.gov/far/52.215-2
// - FAR 4.703 (records generally 3 years after final payment): https://www.acquisition.gov/far/4.703
// - DCAA testimony via search: DCAA audits focus on cost-reimbursable and other non-fixed-price
//   contracts (fixed-price work is scrutinized less, not exempt): https://www.dcaa.mil
// - NCCI: premium is set on estimated exposure and trued up by audit after the policy ends;
//   Audit Noncompliance Charge; dispute resolution process:
//   https://www.ncci.com/Articles/Pages/UW_disputeresolutionprocess.aspx
//   https://ncci.com/Articles/Documents/DR_Fundamentals-Unit-Data-Reporting.pdf
//   Treatment of payments to uninsured subs (charged as payroll) is widely described by
//   carriers and state funds; exact rules vary by state and carrier — stated generally.
// - DOL Wage and Hour Division, Davis-Bacon page: https://www.dol.gov/agencies/whd/government-contracts/construction
// - Georgia DOR Contractor FAQs (contractor is the consumer of materials; all contractors
//   must register; government jobs not exempt): https://dor.georgia.gov/node/57416
// - IRS records retention: https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records
// General liability audits are carrier-specific; described in general terms only.

// Level 3, lesson 8.
export const lesson = {
  id: 'l3-audits',
  title: 'The audits a contractor faces, and how a clean close gets ready for all of them',
  subject: 'bookkeeping',
  part: 'l3',
  stage: 'close-out',
  order: 8,
  summary:
    'Workers\' comp and general liability premium audits, payroll audits on prevailing-wage jobs, government contract audits, and sales and use tax audits: what each one looks at, which records it asks for, and how the monthly close already produces most of them.',
  terms: ['premium-audit', 'workers-comp-class-code', 'dcaa-audit', 'form-941'],
  sections: [
    {
      heading: 'Five audits, one set of books',
      text:
        "A contractor running bigger public jobs should expect audits every year. They come from different places and ask different questions:\n• Workers' comp premium audit — the insurance carrier: what was payroll, by class code, and who were the subs?\n• General liability audit — the carrier: what was the premium base (often payroll, sales or subcontracted cost, depending on the policy)?\n• Payroll audits on prevailing-wage jobs — the Department of Labor, the prime or the agency: were workers paid the required rates, and do the certified payrolls match the payroll records?\n• Government contract audits — the contracting agency or its auditors: are costs and pricing supported?\n• Sales and use tax audits — the state: was tax paid on materials and equipment?\n\nEach starts from the same place — the general ledger, payroll and job records. A clean monthly close is the preparation."
    },
    {
      heading: "Workers' comp premium audits",
      text:
        "The premium at the start of the policy is an estimate. After the policy ends, the carrier audits actual exposure — mostly payroll by class code — and bills or refunds the difference. In NCCI states, refusing the audit can bring an audit noncompliance charge.\n\nWhat the auditor asks for: payroll registers and quarterly Form 941s, state unemployment reports, the general ledger, a list of payments to subcontractors and 1099s, and certificates of insurance for every sub.\n\nWhere contractors get hurt:\n• Uninsured subs. Carriers commonly treat payments to a sub that cannot show its own workers' comp certificate for the period as if they were your client's payroll — and charge premium on them. Rules vary by state and carrier.\n• Class codes. Construction class codes carry very different rates. If an employee's pay is split between a clerical code and a field code, the records must show the split; carriers generally will not accept a rough estimate, and an undocumented split can default to the higher rate.\n• Owner pay. How an S corporation officer's wages are counted, and whether officers can be excluded, depends on the state.\n\nMonthly habit: collect a current COI from each sub before paying it, and code field and office time separately in payroll."
    },
    {
      heading: 'General liability audits',
      text:
        "Many contractor GL policies are also auditable. The premium base depends on the policy — payroll, gross sales, or cost of subcontracted work are common. Read the declarations page to see which.\n\nThe same weak spots appear: subs without their own GL insurance (or without naming your client as additional insured, if the subcontract requires it) may be charged to your client's premium. A sub file with a current COI showing both workers' comp and GL is the defense for both audits."
    },
    {
      heading: 'Payroll audits on prevailing-wage jobs',
      text:
        "On federal construction covered by Davis-Bacon, the Department of Labor's Wage and Hour Division enforces the labor standards, and primes and agencies check subs' certified payrolls. A review compares:\n• certified payroll reports to the payroll register and time records;\n• the classification and rate paid to each worker against the wage determination in the contract;\n• fringe benefits paid against what was credited.\n\nUnderpayments can mean back wages, and the prime or agency can withhold payment until they are fixed. The bookkeeper's defense: payroll and certified payroll come from the same source, every month's reports reconcile to the register, and time is recorded by job and classification. (Certified payroll itself is taught in its own part of this school.)"
    },
    {
      heading: 'Government contract audits — mostly for cost-type work',
      text:
        "When people say \"DCAA audit\" they usually mean an audit of costs. The FAR Audit and Records clause (52.215-2) gives the government the right to audit records on cost-reimbursement, incentive, time-and-materials, labor-hour and price-redeterminable contracts, and where certified cost or pricing data was required (including for some modifications). It flows down to subcontracts of those kinds above the simplified acquisition threshold. DCAA's work centers on cost-type and other non-fixed-price contracts.\n\nWhat that means for a fixed-price sub like the live case: day-to-day cost audits are less likely, but not impossible. A large change order priced from cost, a cost-type subcontract, or a contract that requires cost or pricing data can open the books. Records must also be kept available — generally 3 years after final payment under FAR 4.703.\n\nIf a client moves toward cost-type work, its accounting system will need to separate allowable from unallowable costs and track direct and indirect costs by job. That is a bigger project; bring in a government-contracts CPA."
    },
    {
      heading: 'Sales and use tax audits',
      text:
        "Sales and use tax is a state (and local) tax, and states treat contractors differently. Georgia: the Department of Revenue treats a contractor as the consumer of the materials it uses, so tax is paid when materials are bought — and if a supplier did not charge tax on materials that go into real property, the contractor owes use tax. Georgia says all contractors, resident or not, general or sub, must register for a sales and use tax number, and that working for a government agency does not let a contractor buy materials tax-free.\n\nAn auditor samples purchase invoices to see whether tax was charged or use tax was accrued, and looks at equipment bought out of state. The habit: code each material bill so you can tell whether tax was charged, and accrue use tax monthly when it was not."
    },
    {
      heading: 'The close that prepares for all of them',
      text:
        "A short monthly list:\n• Payroll register reconciles to the ledger, the 941s and the state reports; field and office time coded by class.\n• Certified payrolls tie to the register for every prevailing-wage job.\n• Every sub paid this month has a current COI (workers' comp and GL) and a W-9 on file; expiring COIs flagged.\n• Material bills show whether sales tax was charged; use tax accrued where it was not.\n• Job costs coded by job, with change orders tracked separately.\n• An \"audit binder\" per year: payroll summaries by class code, sub list with payments and COIs, and tax returns.\n\nWhen an audit letter arrives, the binder is most of the answer."
    }
  ],
  caseLink:
    "In the live case, ask when the workers' comp and GL policies renew and whether an audit has been done. Pull the list of subs paid this year: does each have a current certificate of insurance on file for the period paid? How are office and field wages coded in payroll? Which audit would hurt most today, and why?",
  resources: [
    { label: 'FAR 52.215-2 — Audit and Records—Negotiation', url: 'https://www.acquisition.gov/far/52.215-2' },
    { label: 'NCCI — Dispute Resolution Process (classification and rating disputes)', url: 'https://www.ncci.com/Articles/Pages/UW_disputeresolutionprocess.aspx' },
    { label: 'U.S. Department of Labor — Davis-Bacon and Related Acts', url: 'https://www.dol.gov/agencies/whd/government-contracts/construction' },
    { label: 'Georgia Department of Revenue — Contractor FAQs', url: 'https://dor.georgia.gov/node/57416' }
  ],
  practice: [
    {
      id: 'l3-audits-p1',
      prompt:
        "At the workers' comp audit, the client paid a drywall sub $40,000 (made up) during the policy year but has no certificate of insurance from it. What is the likely result?",
      correct: "The carrier may treat the $40,000 as the client's payroll and charge premium on it",
      explanation:
        "Carriers commonly charge payments to subs who cannot show their own coverage as the insured's payroll, at the class code for that work. Rules vary by state and carrier.",
      distractors: [
        {
          text: 'Nothing — subs are never part of a workers\' comp audit',
          feedback: 'The sub list and COIs are among the first things the auditor asks for.'
        },
        {
          text: 'The sub will be fined, not the client',
          feedback: "The premium audit is on the client's policy. The cost lands on the client."
        },
        {
          text: 'The carrier will reduce the premium because the client had fewer employees',
          feedback: 'Using an uninsured sub does not lower exposure; it is often added to it.'
        }
      ]
    },
    {
      id: 'l3-audits-p2',
      prompt: 'An employee splits time between the office and the job site. What do the payroll records need to show for the workers\' comp audit?',
      correct: 'Hours and pay split between the office and field class codes, recorded as the work happens',
      explanation: 'Carriers generally require records showing the split. Without them, the whole payroll may be put in the higher-rated field code.',
      distractors: [
        {
          text: 'An estimate at year end, such as "about half and half"',
          feedback: 'A rough percentage is generally not accepted. The split has to be in the records.'
        },
        {
          text: 'Nothing — employees are always classified by their job title',
          feedback: 'Title alone is not the test. The auditor looks at the work done and the records behind it.'
        }
      ]
    },
    {
      id: 'l3-audits-p3',
      prompt: 'Under FAR 52.215-2, which kind of contract most clearly gives the government a right to audit all costs?',
      correct: 'A cost-reimbursement or time-and-materials contract',
      explanation: 'The clause gives a right to examine records sufficient to reflect all costs on cost-reimbursement, incentive, T&M, labor-hour and price-redeterminable contracts.',
      distractors: [
        {
          text: 'Any firm-fixed-price subcontract, regardless of size',
          feedback: 'Fixed-price work draws less cost audit, though cost or pricing data and some modifications can open records.'
        },
        {
          text: 'A private commercial job',
          feedback: 'FAR clauses apply to federal contracts and the subcontracts they flow into.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l3-audits-c1',
      prompt: "Why does a workers' comp policy have an audit at all?",
      correct: 'The premium starts as an estimate and is trued up to actual payroll by class code after the policy ends',
      explanation: 'The carrier bills or refunds the difference between estimated and actual exposure.',
      distractors: [
        {
          text: 'To check whether the client had any injuries',
          feedback: 'Claims affect the experience rating; the premium audit is about exposure — payroll by class.'
        },
        {
          text: 'Only when fraud is suspected',
          feedback: 'Premium audits are routine on auditable policies.'
        }
      ]
    },
    {
      id: 'l3-audits-c2',
      prompt: 'Which single habit protects the client in both the workers\' comp and the general liability audit?',
      correct: 'Getting a current certificate of insurance from every sub before paying it',
      explanation: 'Uninsured subs are a top cause of extra premium in both audits. A current COI on file is the proof.',
      distractors: [
        {
          text: 'Paying subs by check rather than by transfer',
          feedback: 'How the sub is paid does not prove the sub was insured.'
        },
        {
          text: 'Issuing 1099s on time',
          feedback: '1099s show who was paid; they do not show the sub had insurance.'
        }
      ]
    },
    {
      id: 'l3-audits-c3',
      prompt: 'Georgia (worked example): a supplier did not charge sales tax on lumber the client built into a federal building. What is true?',
      correct: 'The client generally owes use tax on it — government work does not make the purchase exempt',
      explanation: 'Georgia treats the contractor as the consumer of materials; materials that go into real property without tax paid require use tax, even on government jobs.',
      distractors: [
        {
          text: 'No tax is due because the federal government is exempt',
          feedback: "The Georgia DOR says contractors cannot buy materials tax-free even when the work is for government agencies."
        },
        {
          text: 'The client should collect sales tax from the prime on its invoice',
          feedback: 'In Georgia the contractor is the consumer of the materials, not a reseller. Other states differ.'
        }
      ]
    },
    {
      id: 'l3-audits-c4',
      prompt: 'A reviewer compares a sub\'s certified payroll reports with its payroll register on a Davis-Bacon job. What are they mainly checking?',
      correct: 'That each worker was classified and paid at least the rates and fringes required by the wage determination',
      explanation: 'The review ties the certified reports to the actual payroll and checks rates against the contract\'s wage determination.',
      distractors: [
        {
          text: 'Whether the sub made a profit on the job',
          feedback: 'Profit is not the subject of a prevailing-wage review.'
        },
        {
          text: 'Whether the sub filed its Form 941 on time',
          feedback: '941s are IRS filings. The labor standards review is about rates paid to workers.'
        }
      ]
    },
    {
      id: 'l3-audits-c5',
      type: 'written',
      prompt: "The workers' comp carrier has scheduled a premium audit in three weeks. Write the list of what you will have ready.",
      scenario:
        'The client is an S corporation with an owner who works in the field, two office staff, six field employees, and four regular subs. One sub\'s certificate of insurance expired mid-year.',
      modelAnswer:
        "1. Payroll register for the policy period, tied to the four quarterly 941s and the state unemployment reports. 2. Payroll summarized by class code, with records showing how any split office/field time was recorded. 3. The owner's officer wages shown separately, and a question to the agent about how officers are treated in this state. 4. General ledger detail for subcontract and labor accounts. 5. A list of every sub paid in the period, with amounts by month, 1099s and W-9s. 6. Certificates of insurance for each sub covering the whole period — and for the sub whose COI lapsed, a request now for proof of coverage for the rest of the year, plus a list of payments made after the lapse. 7. Copies of the policy and declarations page.",
      keyPoints: [
        'Payroll register tied to 941s and state reports',
        'Payroll by class code with support for split time',
        'Officer pay shown separately, with the state treatment checked',
        'List of subs and payments, with 1099s and W-9s',
        'COIs for every sub, and action on the lapsed one with payments after the lapse identified',
        'Starts gathering now rather than on the day of the audit'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'premium-audit',
    term: 'Premium audit',
    aka: ["workers' comp audit", 'insurance audit', 'GL audit'],
    meaning:
      "An insurance carrier's review, after an auditable policy (usually workers' comp or general liability) ends, of the actual exposure — payroll by class code, sales or subcontracted cost — so the estimated premium can be adjusted to the final premium.",
    inSoftware:
      'Pulls from payroll reports, the general ledger, vendor (sub) payment reports and attached certificates of insurance. An additional premium bill is an expense in the period; a refund reduces insurance expense.',
    whyItMatters:
      'Uninsured subs and undocumented class-code splits can add large, unbudgeted premium after the year is over.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['close-out', 'file'],
    seeAlso: ['workers-comp-class-code']
  },
  {
    id: 'workers-comp-class-code',
    term: "Workers' comp class code",
    aka: ['classification code', 'class code', 'NCCI code'],
    meaning:
      "The code that groups employees by the kind of work they do, each with its own rate per $100 of payroll. Most states use NCCI codes; some have their own system. Construction codes generally carry much higher rates than clerical codes.",
    inSoftware: "Set on each employee (or each pay item) in the payroll service so payroll can be reported by code; split time needs separate pay items or job coding.",
    whyItMatters: 'Wrong or unsupported codes change the premium. Records must show how time was actually split.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['mobilize', 'close-out'],
    seeAlso: ['premium-audit']
  },
  {
    id: 'dcaa-audit',
    term: 'DCAA audit',
    aka: ['Defense Contract Audit Agency', 'government contract audit', 'incurred cost audit'],
    meaning:
      'An audit by the Defense Contract Audit Agency (or a similar agency auditor) of a contractor\'s costs, pricing or accounting system. Audit rights come from clauses such as FAR 52.215-2 and center on cost-reimbursement, time-and-materials and similar contracts, and on pricing supported by certified cost or pricing data.',
    inSoftware: 'Requires job costing by contract and a clear split of direct, indirect and unallowable costs — more structure than most small fixed-price subs keep.',
    whyItMatters: 'Fixed-price subs see it less, but moving into cost-type work or cost-priced changes can bring it. Plan the accounting system before, not after.',
    subjects: ['bookkeeping'],
    stages: ['award', 'close-out'],
    seeAlso: ['premium-audit']
  }
];
