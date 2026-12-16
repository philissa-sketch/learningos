// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://content.aia.org/sites/default/files/2016-04/AIA-Contracts-G702-1992-Sample.pdf
//     (AIA G702-1992 Application and Certificate for Payment; G703-1992 Continuation Sheet. Copyrighted
//      AIA forms — described here, not reproduced)
//   https://www.acquisition.gov/far/52.232-5  (Payments under Fixed-Price Construction Contracts, May 2014:
//     monthly progress payments on approved estimates; request itemized by work element and by subcontractor;
//     materials on site may count, off-site only if the contract authorizes and title is shown; certification)
//   https://quickbooks.intuit.com/learn-support/en-us/help-article/invoicing/set-send-progress-invoices-quickbooks-online/L0Ymm6WjR_US_en_US
//     (QBO progress invoicing: turned on under Account and settings > Sales; invoice an estimate by percentage,
//      amount or line; "Estimate & Progress Invoicing Summary by Customer" report)

export const lesson = {
  id: 'l3-pay-applications',
  title: 'Pay applications: schedule of values, G702/G703 and progress billing',
  subject: 'bookkeeping',
  part: 'l3',
  stage: 'invoice',
  order: 3,
  summary:
    'How bigger jobs are billed: a schedule of values agreed up front, a monthly application showing percent complete by line, stored materials, approved and pending change orders, the billing cut-off — and how to mirror it in QuickBooks Online so the books, the pay app and the WIP schedule agree.',
  terms: [
    'schedule-of-values',
    'pay-application',
    'aia-g702-g703',
    'stored-materials',
    'change-order',
    'pending-change-order',
    'progress-invoicing'
  ],
  sections: [
    {
      heading: 'From invoices to pay applications',
      text:
        "On short jobs the client sends an invoice when the work is done. On bigger jobs the prime pays monthly on progress, and the sub asks for payment with a pay application (\"pay app\"): a formal request showing how much of each part of the work is complete, what has already been billed, what is retained, and what is due now.\n\nThe pay app is usually due to the prime by a set day each month so the prime can roll it into its own request to the owner. On a federal fixed-price construction job the prime's request must itemize amounts by work element and show, for each subcontractor, the amount for its work, its subcontract total and what it has been paid (FAR 52.232-5). That is why primes are strict about the sub's format and dates."
    },
    {
      heading: 'The schedule of values',
      text:
        "The schedule of values (SOV) splits the subcontract price into lines — for example mobilization, materials, labor by area or phase, close-out documents. It is agreed with the prime at the start and then does not change except through change orders.\n\nA good SOV for the client:\n• Adds up exactly to the subcontract amount.\n• Has lines that can be measured (a floor, a system, a phase), not one big line.\n• Separates materials from labor where stored materials may be billed.\n• Does not \"front-load\" — putting too much value in early lines to bill ahead of the work. Primes and sureties watch for it, and it shows up as overbilling on the WIP schedule."
    },
    {
      heading: 'The G702 and G703, described',
      text:
        "Many primes use the AIA forms or a version of them. They are copyrighted, so use licensed copies or the prime's own form; here is what they contain.\n\nThe G703 continuation sheet has a row for each SOV line and columns for: the scheduled value; work completed in previous applications; work completed this period; materials presently stored (not yet in place); total completed and stored to date; percent complete; balance to finish; and retainage.\n\nThe G702 application is the one-page summary: the original contract sum, net change by change orders, the contract sum to date, total completed and stored to date, retainage, total earned less retainage, previous certificates for payment, and the current payment due. The contractor signs it — often before a notary — and the architect or owner's representative certifies the amount.\n\nOn a sub's pay app, the prime plays the reviewer role, and the amount it approves may differ from what the sub asked."
    },
    {
      heading: 'Stored materials and change orders',
      text:
        "Stored materials are materials bought for the job but not yet installed. Whether they can be billed depends on the contract. On federal fixed-price construction, materials delivered to the site may be counted; materials stored elsewhere only if the contract specifically allows it and the contractor shows it has title and will use them on that contract (FAR 52.232-5). Expect to provide invoices, proof of payment, photos and insurance for off-site storage.\n\nChange orders:\n• An approved change order (signed by both sides) is added to the SOV as a new line or lines and can be billed as the work is done.\n• A pending change order (PCO) — work requested or claimed but not yet signed — is not billed on the pay app. Track it on a separate log with the date, description, amount requested and status. Unsigned changes are the most common reason a sub ends up doing work it never gets paid for."
    },
    {
      heading: 'Billing cycle and cut-off',
      text:
        "Most primes set a cut-off: for example, the pay app covers work through the 25th and is due by the 25th (or a pencil draft a few days before). Miss it and the billing waits a month.\n\n• Agree the percent complete with the field (owner or foreman) before the cut-off, line by line.\n• Bill only what is complete and approved — over-reporting progress on a federal job is a false claim risk, and every pay app is signed.\n• Attach what the prime requires: lien or bond waivers for the prior payment, certified payrolls, insurance certificates, stored-material backup.\n• Log the date sent and how. Those dates start the payment clocks covered in the getting-paid lesson."
    },
    {
      heading: 'Mirroring it in QuickBooks Online',
      text:
        "One workable setup in QBO:\n1. Make each subcontract a project under the prime as customer.\n2. Turn on progress invoicing (Account and settings > Sales). Enter the SOV as an estimate, one line per SOV line, totaling the subcontract.\n3. Each month, create the invoice from the estimate by line, entering the amount or percent for this period that matches the pay app.\n4. Add approved change orders to the estimate (or as a linked estimate) — never pending ones.\n5. Handle retainage as a separate line (next lesson).\n\nQBO's \"Estimate & Progress Invoicing Summary by Customer\" report shows what has been billed against each estimate. Many contractors still keep the G703-style spreadsheet as the master and use QBO to record it; either way they must agree.\n\nThe tie to the WIP schedule: billings to date on the WIP schedule should equal the total billed on the pay apps (before retainage is withheld), and costs to date come from the job's costs in QBO. If pay apps run ahead of the work, the WIP schedule shows it."
    }
  ],
  caseLink:
    "In the live case, how does the client bill today — one invoice at the end, or progress? Draft a schedule of values for a recent job in made-up round figures, with five to eight lines. What would you need from the field each month to fill in a G703-style sheet?",
  resources: [
    { label: 'AIA — G702-1992 sample (Application and Certificate for Payment)', url: 'https://content.aia.org/sites/default/files/2016-04/AIA-Contracts-G702-1992-Sample.pdf' },
    { label: 'FAR 52.232-5 — Payments under Fixed-Price Construction Contracts', url: 'https://www.acquisition.gov/far/52.232-5' },
    { label: 'QuickBooks Online — Set up and send progress invoices', url: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/invoicing/set-send-progress-invoices-quickbooks-online/L0Ymm6WjR_US_en_US' }
  ],
  practice: [
    {
      id: 'l3-payapp-p1',
      prompt: 'Which document has one row per line of the schedule of values, with work this period, stored materials and balance to finish?',
      correct: 'The G703 continuation sheet',
      explanation: 'The G703 carries the line-by-line detail; the G702 summarizes it on one page.',
      distractors: [
        { text: 'The G702 application', feedback: 'The G702 is the one-page summary of totals, not the line-by-line detail.' },
        { text: 'The certificate of insurance', feedback: 'That shows insurance coverage. It has nothing to do with billing progress.' }
      ]
    },
    {
      id: 'l3-payapp-p2',
      prompt: 'The prime asked for extra work by email; the change order is not signed yet. The work is half done. What goes on this month\'s pay app?',
      correct: 'Nothing for it — log it as a pending change order and push for signature',
      explanation: 'Only approved change orders are added to the schedule of values and billed. Pending ones go on a separate log.',
      distractors: [
        { text: 'Bill 50% of the amount the client requested', feedback: 'Unapproved work is not on the SOV, so there is no line to bill against. Get it signed first.' },
        { text: 'Add it to an existing line so it gets paid sooner', feedback: 'That misstates progress on a signed pay app — a serious problem, especially on federal work.' }
      ]
    },
    {
      id: 'l3-payapp-p3',
      prompt: 'A schedule of values puts 40% of the price on "mobilization." What is the concern?',
      correct: 'Front-loading — billing ahead of the work, which shows up as overbilling',
      explanation: 'Front-loaded SOVs collect cash before work is done. Primes, owners and sureties look for it.',
      distractors: [
        { text: 'None, as long as the lines add up to the contract', feedback: 'Adding up is necessary but not enough; the value on each line should reflect the work.' },
        { text: 'Mobilization can never be a line', feedback: 'It can be a line — just one priced at a reasonable share of the job.' }
      ]
    },
    {
      id: 'l3-payapp-p4',
      prompt: 'On a federal fixed-price construction job, when can materials stored off-site be included in a progress payment?',
      correct: 'Only if the contract specifically allows it and title and intended use are shown',
      explanation: 'FAR 52.232-5 counts materials delivered to the site; off-site materials only if the contract authorizes it and the contractor shows title and that they will be used on that contract.',
      distractors: [
        { text: 'Always, once the invoice from the supplier is received', feedback: 'A supplier invoice alone is not enough; the contract must allow off-site materials.' },
        { text: 'Never', feedback: 'It is possible when the contract specifically authorizes it.' }
      ]
    }
  ],
  check: [
    {
      id: 'l3-payapp-c1',
      prompt: 'After the schedule of values is agreed, what is the proper way for it to change?',
      correct: 'Through approved change orders',
      explanation: 'The SOV stays fixed except for signed change orders, which add or adjust lines.',
      distractors: [
        { text: 'Whenever the sub re-estimates its costs', feedback: 'Cost overruns do not change the contract price. Only change orders do.' },
        { text: 'By moving value between lines each month', feedback: 'Shifting value between lines to bill more is the kind of thing reviewers look for.' }
      ]
    },
    {
      id: 'l3-payapp-c2',
      prompt: "On the WIP schedule, \"billings to date\" for a job should match…",
      correct: '…the total billed on the pay apps to date, before retainage is withheld',
      explanation: 'Billings are the gross amounts billed. Retainage is a timing difference in collection, not a reduction of billings.',
      distractors: [
        { text: '…cash received to date', feedback: 'Cash received is lower by retainage and anything unpaid. Billings are what was billed.' },
        { text: '…costs to date', feedback: 'Costs and billings are compared on the WIP schedule; they are not the same number.' }
      ]
    },
    {
      id: 'l3-payapp-c3',
      prompt: 'Which QuickBooks Online feature lets the client bill an estimate a part at a time, by line?',
      correct: 'Progress invoicing',
      explanation: 'With progress invoicing on, an invoice can be created from an estimate for a percent, an amount, or by line.',
      distractors: [
        { text: 'Recurring invoices', feedback: 'Recurring invoices repeat a fixed amount; they do not track progress against an estimate.' },
        { text: 'Delayed charges', feedback: 'Delayed charges hold items to bill later; they do not track a schedule of values.' }
      ]
    },
    {
      id: 'l3-payapp-c4',
      prompt: 'The pay app covers work through the 25th. The field says a line is 60% complete, but the owner wants to bill 80% "since we\'ll be there by the time they pay." What do you do?',
      correct: 'Bill 60%, the work actually complete at the cut-off',
      explanation: 'The signed pay app certifies progress as of the period. Billing for future work is overbilling and, on federal work, a false-statement risk.',
      distractors: [
        { text: 'Bill 80% and note it on the WIP schedule', feedback: 'Noting it does not make the signed pay app true.' },
        { text: 'Bill 70% as a compromise', feedback: 'There is no compromise figure; bill the work actually done.' }
      ]
    },
    {
      id: 'l3-payapp-c5',
      type: 'written',
      prompt: 'Describe how you would set up and run monthly billing for a client\'s first job that requires G702/G703-style pay apps.',
      scenario:
        'Made-up figures: $480,000 subcontract under a prime. Pay apps due by the 25th, covering work through the 25th. Prime requires prior-month waivers and certified payrolls with each pay app.',
      modelAnswer:
        "Start by agreeing a schedule of values with the prime that totals $480,000, with measurable lines and materials split from labor, and not front-loaded. Set the job up as a project in QBO under the prime and enter the SOV as an estimate; turn on progress invoicing. Each month before the 25th, walk the lines with the owner or foreman to agree percent complete, then fill in the G703-style sheet (previous, this period, stored materials, total, balance, retainage) and the summary page, using the prime's form or licensed AIA forms. Bill only approved change orders and keep pending ones on a separate log. Create the QBO invoice from the estimate to match the pay app exactly. Attach the prior-month waiver for the amount actually paid and the certified payrolls, have the owner sign, and log the date sent. Each month, check that billings to date agree with the WIP schedule.",
      keyPoints: [
        'Schedule of values agreed up front, totaling the subcontract and not front-loaded',
        'QBO project with the SOV as an estimate and progress invoicing on',
        'Percent complete agreed with the field by the cut-off; bills only work done',
        'Approved change orders billed; pending ones logged separately',
        'Required attachments (waivers, certified payrolls) and the date sent logged',
        'Billings tie to the pay apps and the WIP schedule'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'schedule-of-values',
    term: 'Schedule of values',
    aka: ['SOV', 'breakdown'],
    meaning: 'The subcontract price split into billable lines, agreed at the start and changed only by approved change orders.',
    inSoftware: 'In QBO, entered as an estimate with one line per SOV line, then billed with progress invoicing.',
    whyItMatters: 'Every pay app is measured against it. A front-loaded SOV bills ahead of the work.',
    subjects: ['bookkeeping'],
    stages: ['award', 'invoice'],
    seeAlso: ['pay-application', 'change-order']
  },
  {
    id: 'pay-application',
    term: 'Pay application',
    aka: ['pay app', 'application for payment', 'progress billing', 'requisition'],
    meaning: 'A periodic, usually monthly, request for payment showing progress on each line of the schedule of values, amounts previously billed, retainage and the amount now due.',
    inSoftware: 'Recorded as a progress invoice from the job estimate; the pay-app spreadsheet and QBO must agree.',
    whyItMatters: 'It is signed by the client and starts the payment clock. On public work, overstated progress is a serious problem.',
    subjects: ['bookkeeping'],
    stages: ['invoice'],
    seeAlso: ['schedule-of-values', 'aia-g702-g703', 'progress-invoicing']
  },
  {
    id: 'aia-g702-g703',
    term: 'AIA G702 / G703',
    aka: ['G702', 'G703', 'AIA billing', 'continuation sheet', 'application and certificate for payment'],
    meaning:
      'American Institute of Architects forms widely used for pay applications. The G703 continuation sheet carries one row per SOV line; the G702 summarizes contract sum, change orders, work completed and stored, retainage, previous payments and current amount due. Copyrighted — use licensed copies or the prime\'s own form.',
    whyItMatters: 'Many primes expect this format. Knowing its columns lets the bookkeeper fill it in and tie it to the books.',
    subjects: ['bookkeeping'],
    stages: ['invoice'],
    seeAlso: ['pay-application', 'stored-materials']
  },
  {
    id: 'stored-materials',
    term: 'Stored materials',
    aka: ['materials presently stored', 'materials on hand'],
    meaning: 'Materials bought for a job but not yet installed. Billable only as the contract allows — on federal fixed-price construction, off-site materials only if the contract specifically authorizes it and title is shown.',
    inSoftware: 'Track by job; keep supplier invoices, proof of payment and photos as backup.',
    whyItMatters: 'Billing stored materials eases cash flow on material-heavy jobs, but needs documentation.',
    subjects: ['bookkeeping'],
    stages: ['invoice'],
    seeAlso: ['aia-g702-g703']
  },
  {
    id: 'change-order',
    term: 'Change order',
    aka: ['CO', 'contract modification', 'approved change order'],
    meaning: 'A signed change to the scope, price or time of a contract. Once approved it is added to the schedule of values and billed as work is done.',
    inSoftware: 'Add to the job estimate (or as a linked estimate) so progress invoicing picks it up.',
    whyItMatters: 'Only approved change orders can be billed; they also change the contract value on the WIP schedule.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['invoice'],
    seeAlso: ['pending-change-order', 'schedule-of-values']
  },
  {
    id: 'pending-change-order',
    term: 'Pending change order',
    aka: ['PCO', 'unapproved change order', 'change order request'],
    meaning: 'Changed or extra work requested or claimed but not yet signed. Not billed on the pay app; tracked on a separate log.',
    inSoftware: 'A log outside the invoicing (spreadsheet or a project note) with date, description, amount and status.',
    whyItMatters: 'Unsigned changes are a leading cause of unpaid work. The log is the evidence if it becomes a claim.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['invoice'],
    seeAlso: ['change-order']
  },
  {
    id: 'progress-invoicing',
    term: 'Progress invoicing',
    aka: ['progress billing in QuickBooks'],
    meaning: 'A QuickBooks Online feature that creates invoices from an estimate a part at a time — by percent, amount or line — and tracks what is left to bill.',
    inSoftware: 'Turned on under Account and settings > Sales. The "Estimate & Progress Invoicing Summary by Customer" report shows billed against estimate.',
    whyItMatters: 'Lets the books follow the schedule of values so billings in QBO match the pay apps.',
    subjects: ['bookkeeping'],
    stages: ['invoice'],
    seeAlso: ['schedule-of-values', 'pay-application']
  }
];
