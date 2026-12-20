// Sources checked (2026-12-16):
//   https://quickbooks.intuit.com/learn-support/en-us/customer-company-settings/how-to-close-the-books/00/186384
//     ("Lock your books in QuickBooks Online": Account and settings > Advanced > Accounting >
//     Close the books; warning-only or warning-and-password; reconcile before locking)
//   https://quickbooks.intuit.com/learn-support/en-us/help-articles/change-the-closing-date-password/00/239369
//     (editing closed books; Exceptions to Closing Date report shows changes made after closing)
//   https://www.irs.gov/businesses/small-businesses-self-employed/depositing-and-reporting-employment-taxes
//
// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.

// Level 1, lesson 9 — see PLANNING.md.
export const lesson = {
  id: 'l1-monthly-close',
  title: 'The monthly close for a contractor',
  subject: 'bookkeeping',
  part: 'l1',
  stage: 'file',
  order: 9,
  summary:
    'A contractor\'s month-end checklist on top of the usual close: every cost on a Project, unbilled work and open receivables, sub invoices with their lien waivers and insurance, payroll liabilities, owner distributions — then the few reports the owner actually reads, and a closing date in QBO.',
  terms: ['monthly-close', 'closing-date', 'lien-waiver', 'shareholder-distribution', 'officer-wages', 'form-941'],
  sections: [
    {
      heading: 'What is different about a contractor\'s close',
      text:
        "You already know the general close: reconcile, clear the uncategorized accounts, review, lock. A contractor's close adds one goal on top: every job's profit must be right every month, because that is what the owner prices the next job from and what a surety will eventually read.\n\nSo the close is built around Projects. A cost that is not on a Project is a cost no job carries. Income that is not invoiced to a Project is profit no job shows. The checklist below is in the order that catches the most errors."
    },
    {
      heading: '1. Reconcile and clear',
      text:
        "• Reconcile every bank and credit card account to its statement — the store cards too. A card that is never reconciled is where materials purchases go missing.\n• Clear Uncategorized Income, Uncategorized Expense and Ask My Accountant to zero, or list what you need from the owner.\n• Check transfers between accounts: both sides recorded, nothing booked as income or expense.\n• Payments to the owner that are not payroll go to Shareholder Distributions, every month — never to an expense."
    },
    {
      heading: '2. Job-cost every cost, review every job',
      text:
        "• Run a report of costs with no Project (for example Transaction Detail by Account, filtered to job-cost accounts, grouped by Project, showing the \"not specified\" group). Every materials, sub, equipment and job-labor line should belong to a Project. Overhead that truly belongs to no job is fine — but decide it, don't let it happen.\n• Open each active Project. Does the income match what was billed? Does the cost look complete — is there a sub invoice missing, a materials run not yet entered?\n• Look for unbilled work: jobs where costs are in but no invoice has gone out. Ask the owner whether it has been billed.\n• Review open A/R: what is past due, and does anything need a call."
    },
    {
      heading: '3. Subs: invoices, waivers, insurance',
      text:
        "• Every sub paid this month has an invoice, entered as a bill on the right Project, with the invoice attached. A payment with no invoice is a question for the owner now, not in January.\n• A W-9 is on file for every sub before they are paid.\n• Certificates of insurance: keep a simple list of each sub's general liability and workers' comp expiration dates. A sub working without current coverage can end up on the company's own workers' comp audit.\n• Lien waivers, where the prime contract or the customer requires them: track which payments have a signed waiver back and which do not. On public jobs the paperwork the prime asks for may differ — follow the contract.\n• Open advances to subs and backcharges: is anything still unrecovered?"
    },
    {
      heading: '4. Payroll and the owner',
      text:
        "• Payroll liability accounts should hold only what is actually still due. Tie them to the payroll service's reports; a balance that keeps growing means payments are being booked to the wrong place.\n• Officer wages land in their own account; employee job labor carries the Project.\n• Add the month to the owner's schedule: distributions and wages, side by side. At year end this schedule feeds the 1120-S and the owner's basis, and a surety will ask what the owner took out.\n• Quarterly months: tie the quarter's payroll expense to the Form 941 and state returns the payroll service filed."
    },
    {
      heading: '5. The reports the owner reads',
      text:
        "Keep it to a few pages the owner will actually open:\n\n• Profit and loss by Project (or the Projects report): profit on each job this month and to date. This answers \"which jobs make money.\"\n• Profit and loss by Class, if income streams are split that way: project-management income vs. own-jobs income.\n• A/R aging: who owes what, and how late.\n• A/P aging: which subs and suppliers are due.\n• Cash: bank balances, and what is due in and out over the next few weeks.\n\nAdd a short note: two or three things the owner should know — a job that lost money, a customer who is slow, a sub with expiring insurance."
    },
    {
      heading: '6. Lock the month',
      text:
        "When the month is reconciled and reviewed, set a closing date in QBO: Account and settings > Advanced > Accounting > Close the books. Choose the option that requires a password to change anything on or before that date, and keep the password yourself.\n\nThe closing date stops anyone — the owner, a bank-feed rule, you on a busy day — from changing a month the reports were already based on. If something truly has to change, you change it, on purpose, and you can see what changed after closing in the Exceptions to Closing Date report.\n\nA CPA reviewing a year of monthly closes, each locked, with reconciliations and reports kept, has far less to question."
    }
  ],
  caseLink:
    'For the live case, write the monthly close checklist you will use from January: every account to reconcile (list them, including the store cards), the Projects active this month, the subs to collect invoices, W-9s and insurance from, and the reports you will send the owner. Which step will be hardest to get the owner to help with?',
  resources: [
    {
      label: 'Intuit — Lock your books in QuickBooks Online',
      url: 'https://quickbooks.intuit.com/learn-support/en-us/customer-company-settings/how-to-close-the-books/00/186384'
    },
    {
      label: 'Intuit — Edit your closed books / closing date password',
      url: 'https://quickbooks.intuit.com/learn-support/en-us/help-articles/change-the-closing-date-password/00/239369'
    },
    {
      label: 'IRS — Depositing and reporting employment taxes',
      url: 'https://www.irs.gov/businesses/small-businesses-self-employed/depositing-and-reporting-employment-taxes'
    }
  ],
  practice: [
    {
      id: 'l1-close-p1',
      prompt:
        'During the close you find a $640 supply-house charge on a store card coded to Materials with no Project. What do you do?',
      correct: 'Find out which job it was for and put the Project on it',
      explanation:
        'A materials cost with no Project is a cost no job carries, so that job\'s profit is overstated. Ask the owner or check the receipt.',
      distractors: [
        {
          text: 'Leave it; it is in the right expense account',
          feedback: 'The P&L total is right, but the job profit is not. For a contractor, both have to be right.'
        },
        {
          text: 'Split it evenly across the active Projects',
          feedback: 'That spreads a real cost onto jobs that did not use it. Find the actual job.'
        }
      ]
    },
    {
      id: 'l1-close-p2',
      prompt: 'A Project shows $4,000 of sub and materials cost this month and no income. What is the first question?',
      correct: 'Has this work been billed yet?',
      explanation:
        'Costs with no invoice usually mean unbilled work. Catching it at the close gets the invoice out and the job\'s profit right.',
      distractors: [
        {
          text: 'Should the costs move to overhead?',
          feedback: 'The costs belong to the job. The missing piece is more likely the invoice.'
        },
        {
          text: 'Is the job losing money?',
          feedback: 'You can\'t tell yet. Without the invoice, the job will look like a loss no matter what.'
        }
      ]
    },
    {
      id: 'l1-close-p3',
      prompt: 'Why keep a list of each sub\'s insurance expiration dates as part of the close?',
      correct: 'A sub working without current coverage can become the company\'s cost, for example on its workers\' comp audit',
      explanation:
        'Insurers commonly charge a contractor premium for uninsured subs\' payroll at audit. A monthly check catches lapses before the sub is paid again.',
      distractors: [
        {
          text: 'QBO requires it before paying a vendor',
          feedback: 'QBO does not check insurance. The list is a business control, not a software requirement.'
        },
        {
          text: 'It is needed to file the sub\'s 1099',
          feedback: 'The 1099 needs the sub\'s W-9 information, not their insurance.'
        }
      ]
    },
    {
      id: 'l1-close-p4',
      prompt: 'Which closing-date option protects a closed month best?',
      correct: 'Allow changes only after a warning and a password the bookkeeper keeps',
      explanation:
        'A warning alone is easy to click past. A password means any change to a closed month is made on purpose.',
      distractors: [
        {
          text: 'Allow changes after a warning',
          feedback: 'Anyone can click through a warning, including a busy owner accepting a bank-feed match.'
        },
        {
          text: 'No closing date — just remember not to change old months',
          feedback: 'Bank-feed rules and other users can still change past months. The closing date is the safeguard.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l1-close-c1',
      prompt: 'What extra goal does a contractor\'s monthly close have beyond a correct P&L?',
      correct: 'Every job\'s profit is right each month',
      explanation:
        'The owner prices future jobs from job profit, and a surety will read it. That means every cost and every invoice on the right Project.',
      distractors: [
        {
          text: 'A tax return each month',
          feedback: 'The close does not produce tax returns. It keeps the books ready for them.'
        },
        {
          text: 'Paying every sub before month end',
          feedback: 'When subs are paid is a cash decision. The close makes sure their invoices are entered on the right job.'
        }
      ]
    },
    {
      id: 'l1-close-c2',
      prompt: 'The payroll liabilities account grows every month even though the payroll service pays the taxes on time. What does that usually mean?',
      correct: 'The tax payments are being booked somewhere other than the liability account',
      explanation:
        'If payments went to an expense account instead of clearing the liability, the liability keeps growing and the expense is doubled. Tie it to the payroll reports.',
      distractors: [
        {
          text: 'The company owes the IRS that amount',
          feedback: 'Possibly, but if the service is paying on time, a bookkeeping error is the likelier cause. Check before alarming the owner.'
        },
        {
          text: 'Nothing — liabilities always grow',
          feedback: 'Payroll liabilities should only hold what is still due. A steadily growing balance is a signal.'
        }
      ]
    },
    {
      id: 'l1-close-c3',
      prompt: 'Which report answers the owner\'s question "which jobs make money?"',
      correct: 'Profit and loss by Project (or the Projects report)',
      explanation: 'It shows income, cost and profit for each job — as long as every cost and invoice carries its Project.',
      distractors: [
        {
          text: 'A/R aging',
          feedback: 'A/R aging shows who owes what and how late. It says nothing about job profit.'
        },
        {
          text: 'Balance sheet',
          feedback: 'The balance sheet shows what the company owns and owes, not profit by job.'
        }
      ]
    },
    {
      id: 'l1-close-c4',
      prompt: 'After the month is locked, the owner wants a vendor changed on a transaction in the closed month. What happens in QBO?',
      correct: 'The change needs the closing-date password, and it shows on the Exceptions to Closing Date report',
      explanation:
        'With the password option set, changes before the closing date require the password, and the exceptions report shows what changed after closing.',
      distractors: [
        {
          text: 'QBO blocks it permanently',
          feedback: 'A closed period can still be changed with the password. The lock makes changes deliberate, not impossible.'
        },
        {
          text: 'The change goes through silently',
          feedback: 'Not with the password option set. That is the point of setting it.'
        }
      ]
    },
    {
      id: 'l1-close-c5',
      type: 'written',
      prompt: 'Write the short month-end note you would send the owner along with the reports.',
      scenario:
        'Made-up month: three jobs closed. One made a good margin, one broke even, one lost money because a sub\'s rework was not backcharged. One customer is 45 days past due. One sub\'s general liability certificate expires next week. Distributions this month were higher than usual.',
      modelAnswer:
        "Hi — [month] is closed and locked; reports attached (profit by job, A/R and A/P aging, cash). Three things to know: (1) Of the three jobs finished, [Job A] made a good margin, [Job B] broke even, and [Job C] lost money — mostly the rework [sub] did that we never backcharged. Do you want to backcharge it on their next invoice? (2) [Customer] is 45 days past due on [invoice]; worth a call. (3) [Sub]'s liability certificate expires next week — please ask for a new one before paying them again. Also, distributions were higher than usual this month; the running schedule is attached, and it matters for your salary and basis at year end.",
      keyPoints: [
        'Says the month is closed and lists the reports attached',
        'Gives profit by job and points out the losing job with the reason',
        'Asks the owner to decide on the backcharge rather than deciding for them',
        'Flags the past-due customer',
        'Flags the sub\'s expiring insurance before the next payment',
        'Mentions the distributions and the running schedule kept for year end'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'monthly-close',
    term: 'Monthly close',
    aka: ['month-end close', 'closing the month', 'month-end'],
    meaning:
      'The routine at the end of each month that makes the books complete and correct for that month — reconcile, clear, job-cost, review, report — and then locks them.',
    inSoftware:
      'Done in QuickBooks Online with reconciliations, a review of uncategorized and unassigned items, the Projects and aging reports, and a closing date set under Account and settings > Advanced > Accounting.',
    whyItMatters:
      'Twelve clean, locked months are what let a CPA stand behind the year — and what a surety or lender reads when it asks for interim statements.',
    subjects: ['bookkeeping'],
    stages: ['file'],
    seeAlso: ['closing-date']
  },
  {
    id: 'closing-date',
    term: 'Closing date (QuickBooks Online)',
    aka: ['close the books', 'lock date', 'closing date password'],
    meaning:
      'A date in QuickBooks Online on or before which transactions cannot be changed without a warning or a password.',
    inSoftware:
      'Account and settings > Advanced > Accounting > Close the books. Choose warning-only or warning-and-password. Changes made after closing show on the Exceptions to Closing Date report.',
    whyItMatters:
      'It stops reports already sent — to the owner, the CPA or a surety — from quietly changing underneath them.',
    subjects: ['bookkeeping'],
    stages: ['file'],
    seeAlso: ['monthly-close']
  }
];
