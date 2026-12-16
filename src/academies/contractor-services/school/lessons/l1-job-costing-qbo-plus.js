// Sources checked (2026-12-16) — QuickBooks features change; re-check before relying on plan differences:
// - https://quickbooks.intuit.com/learn-support/en-us/manage-stock-and-projects/projects-faqs/00/239679
//   (Projects in Plus, Advanced and Accountant; adding existing transactions and timesheets to a project)
// - https://quickbooks.intuit.com/learn-support/en-us/help-articles/set-up-and-use-projects/00/381071
//   (estimates against actuals requires QuickBooks Online Advanced)
// - https://quickbooks.intuit.com/learn-support/en-us/help-article/manage-projects/compare-project-cost-estimates-vs-actuals-online/L9oxsLKqN_US_en_US
//   (project estimates and "Estimates vs. actuals": QBO Advanced and Intuit Enterprise Suite; items table on expense forms;
//   related article on project budgets in Intuit Enterprise Suite)
// - https://quickbooks.intuit.com/online/advanced/industries/subcontractor/
//   (Intuit marketing: phase/cost-group budgets and AIA-style progress invoices listed for Advanced;
//   cost code enhancements and retainage AR & AP listed under Intuit Enterprise Suite beta features)
// - https://quickbooks.intuit.com/learn-support/en-us/help-article/job-costing/add-labor-costs-project-quickbooks-online/L4nfHkgGl_US_en_US
// - https://quickbooks.intuit.com/learn-support/en-us/help-article/regular-payroll/track-hourly-labor-costs-profitability-project/L9ZxBA4sn_US_en_US
//   (labor costs to projects from QuickBooks Payroll, from hourly cost rates, or entered manually with outside payroll)
// - https://quickbooks.intuit.com/invoicing  (progress invoicing offered on Plus and Advanced)
// Every figure is made up. No client names, numbers or documents.

// Level 1, lesson 6 — see PLANNING.md.
export const lesson = {
  id: 'l1-job-costing-qbo-plus',
  title: 'Job costing in QBO Plus',
  subject: 'bookkeeping',
  part: 'l1',
  stage: 'mobilize',
  order: 6,
  summary:
    'How to cost jobs with Projects in QuickBooks Online Plus — income, bills, expenses and payroll time on each job, the project reports, progress invoicing — and exactly where Plus stops and QBO Advanced or Intuit Enterprise Suite begins (verified Dec 2026; features change).',
  terms: ['job-costing', 'quickbooks-project', 'estimates-vs-actuals',
    'progress-invoicing'
  ],
  sections: [
    {
      heading: 'What job costing has to answer',
      text:
        "For each job: what did we bill, what did it cost, and what was left? And, while the job runs: are we on track against what we bid?\n\nA surety reads exactly this — gross profit by job, and how close actual costs came to the estimate. Lenders want it for the same reason: it shows whether the company can price work. Job costing is only as good as the habit behind it: every job cost, on every transaction, assigned to the job when it is entered."
    },
    {
      heading: 'Projects: one per job',
      text:
        "In QBO Plus, set up each job as a Project under the customer (the GC or the agency) it is for. Give it a name the field and the office both recognize — a job number plus a short description works well.\n\nThen assign to the Project:\n\n• Income — estimates and invoices created from the Project, or with the Project chosen as the customer\n• Costs — bills, expenses, checks and card charges, with the Project in the Customer/Project column on each line, marked billable if the cost is passed through\n• Time — timesheets assigned to the Project\n\nTransactions entered before the Project existed can be added to it afterwards, but it is slower and invoices already linked to payments need care. Set the Project up at mobilization, before the first purchase."
    },
    {
      heading: 'Labor on the job',
      text:
        "Payroll is usually the cost that goes missing from job reports. QBO gives a few ways to bring it in:\n\n• With QuickBooks Online Payroll, when employees' time is assigned to the Project, payroll cost reaches the Project after payroll runs. (Some payroll tiers can also allocate actual payroll expense by hours — check the client's subscription.)\n• Hourly cost rates set for employees in Projects give a labor cost from timesheets. Rates apply only to time entered after they are set, so set them first.\n• With an outside payroll service, record the payroll expense yourself after each run and assign it to the Project.\n\nWhichever you use, pick one and use it consistently, or labor will be counted twice or not at all. Owner officer wages reach a job only if the owner's hours are tracked to it."
    },
    {
      heading: 'Reports and progress invoicing in Plus',
      text:
        "Each Project has its own overview — income, costs and profit — and project reports such as project profitability, unbilled time and expenses, and time cost by employee or vendor. Profit and Loss by Customer (projects included) gives the same picture across all jobs at once.\n\nProgress invoicing is available in Plus: turn it on, create the estimate for the job, then invoice part of it — by percentage or by amount per line — as the work proceeds. QBO tracks how much of the estimate has been billed. This is how a job billed in stages stays tied to its estimate.\n\nAn estimate in Plus is a customer-facing price. It is not a cost budget, and Plus does not compare your bid cost against actual cost for you."
    },
    {
      heading: 'Where Plus stops (verified Dec 2026, features change)',
      text:
        "Per Intuit's own help pages and product pages as of December 2026:\n\n• Projects, project profit reports, billable costs, progress invoicing — Plus and up.\n• Project cost estimates and the \"Estimates vs. actuals\" report — QBO Advanced and Intuit Enterprise Suite, not Plus.\n• Project budgets by phase and cost group, and AIA-style progress invoices — listed for Advanced and/or Intuit Enterprise Suite; not Plus.\n• Cost codes, retainage for receivables and payables, and change orders on projects — listed under Intuit Enterprise Suite (some as beta), not Plus.\n\nIn Plus, the workaround is a spreadsheet budget per job by cost type, compared each month to the Project's costs — exported from the project report. Items mapped to cost accounts, with the items table turned on for expense forms, make that comparison easier.\n\nBefore recommending an upgrade, check the current Intuit plan comparison: these lines move."
    },
    {
      heading: 'Habits that make the numbers real',
      text:
        "• Create the Project before the first purchase for the job.\n• Use cost of goods sold accounts for job costs (subcontractors, materials, equipment rental, job labor) and keep overhead in operating expenses.\n• Require a Project on every job cost line; check unassigned costs weekly with a transaction report filtered on blank Customer/Project.\n• Keep supplier and sub invoices attached to the bill.\n• Close each Project when the job is done and billed, after one last review of its profit.\n\nFor the PM-services side of the business, Projects are optional; a class carries that stream."
    }
  ],
  resources: [
    { label: 'QuickBooks: Set up and use Projects', url: 'https://quickbooks.intuit.com/learn-support/en-us/help-articles/set-up-and-use-projects/00/381071' },
    { label: 'QuickBooks: Compare project estimates vs. actuals', url: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/manage-projects/compare-project-cost-estimates-vs-actuals-online/L9oxsLKqN_US_en_US' },
    { label: 'QuickBooks: Add labor costs to a project', url: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/job-costing/add-labor-costs-project-quickbooks-online/L4nfHkgGl_US_en_US' }
  ],
  caseLink:
    'In the live case, list this year\'s contracting jobs and set up (or plan) a Project for each. How many sub bills, material purchases and card charges can be assigned to a job from what you have? How was payroll run — QuickBooks Payroll or another service — and does any job labor need to reach Projects? Would anything the client needs (estimates vs actuals, retainage, cost codes) require a plan above Plus?',
  practice: [
    {
      id: 'l1-job-costing-qbo-plus-p1',
      prompt: 'A bill from a supply house covers materials for two jobs. How should it be entered in QBO Plus?',
      correct: 'One bill with two lines, each assigned to its own Project',
      explanation: 'Customer/Project is set per line, so one bill can carry cost to more than one job.',
      distractors: [
        {
          text: 'One bill assigned to whichever job was larger',
          feedback: 'That puts the other job\'s materials on the wrong job and distorts both.'
        },
        {
          text: 'One bill with no project, split later by journal entry',
          feedback: 'It can be done, but it is slower and easy to forget. Split the lines when you enter the bill.'
        }
      ]
    },
    {
      id: 'l1-job-costing-qbo-plus-p2',
      prompt: 'The client wants a report comparing each job\'s estimated cost with actual cost, inside QuickBooks. What plan does that take (as of Dec 2026)?',
      correct: 'QBO Advanced or Intuit Enterprise Suite — the "Estimates vs. actuals" project report is not in Plus',
      explanation:
        'Intuit lists project cost estimates and the estimates vs. actuals report for Advanced and Enterprise Suite. In Plus, keep the budget in a spreadsheet and compare it with the project report.',
      distractors: [
        {
          text: 'QBO Plus already has it',
          feedback: 'Plus has project profit reports, but not the estimates vs. actuals comparison.'
        },
        {
          text: 'No QuickBooks Online plan offers it',
          feedback: 'Advanced and Intuit Enterprise Suite do, per Intuit\'s help pages as of December 2026.'
        }
      ]
    },
    {
      id: 'l1-job-costing-qbo-plus-p3',
      prompt: 'Payroll runs through an outside service, not QuickBooks Payroll. How does job labor reach a Project?',
      correct: 'Record each payroll\'s expense yourself and assign the job portion to the Project',
      explanation:
        'Without QuickBooks Payroll, QBO has no payroll detail to allocate. Enter it after each run and assign the job share — or use hourly cost rates on timesheets, but not both.',
      distractors: [
        {
          text: 'It reaches the Project automatically from the bank feed',
          feedback: 'The bank feed shows the net pay or the service\'s debit, not which job the hours were on.'
        },
        {
          text: 'Labor cannot be job costed in Plus',
          feedback: 'It can, through QuickBooks Payroll, hourly cost rates, or manual entry assigned to the Project.'
        }
      ]
    },
    {
      id: 'l1-job-costing-qbo-plus-p4',
      prompt: 'A job will be billed in three stages against one estimate. What QBO Plus feature fits?',
      correct: 'Progress invoicing from the estimate',
      explanation: 'Progress invoicing bills part of the estimate each time and tracks how much remains.',
      distractors: [
        {
          text: 'Three separate estimates',
          feedback: 'That loses the link to one price, and nothing would track what is left to bill.'
        },
        {
          text: 'Recurring invoices',
          feedback: 'Recurring invoices repeat the same amount on a schedule. Stage billing depends on progress, not the calendar.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l1-job-costing-qbo-plus-c1',
      prompt: 'When should a job\'s Project be created in QBO?',
      correct: 'At mobilization, before the first purchase for the job',
      explanation: 'Costs entered before the Project exists have to be found and moved later, and some are always missed.',
      distractors: [
        {
          text: 'When the first invoice goes to the customer',
          feedback: 'By then materials and subs may already be booked with no job.'
        },
        {
          text: 'At year end, when job reports are needed',
          feedback: 'Assigning a year of costs after the fact is slow and unreliable.'
        }
      ]
    },
    {
      id: 'l1-job-costing-qbo-plus-c2',
      prompt: 'Which of these is NOT available in QBO Plus, per Intuit as of December 2026?',
      correct: 'Retainage receivable and payable tracking on projects',
      explanation:
        'Intuit lists retainage AR and AP, along with cost codes, under Intuit Enterprise Suite. Plus users track retainage with their own accounts and items.',
      distractors: [
        {
          text: 'Projects',
          feedback: 'Projects are part of QBO Plus.'
        },
        {
          text: 'Progress invoicing',
          feedback: 'Progress invoicing is available in Plus.'
        },
        {
          text: 'Assigning bill lines to a project',
          feedback: 'Bill lines carry a Customer/Project column in Plus.'
        }
      ]
    },
    {
      id: 'l1-job-costing-qbo-plus-c3',
      prompt: 'Job labor is entered as hourly cost rates on timesheets AND the outside payroll expense is also assigned to the Project. What is the problem?',
      correct: 'Labor is counted twice on the job',
      explanation: 'Use one method for labor cost. Two methods on the same hours double the job\'s labor.',
      distractors: [
        {
          text: 'None — more detail is better',
          feedback: 'Both methods put cost on the Project, so the job carries the same labor twice.'
        },
        {
          text: 'The payroll taxes will be wrong',
          feedback: 'Payroll taxes come from the payroll service. The problem is the job cost report, not the tax.'
        }
      ]
    },
    {
      id: 'l1-job-costing-qbo-plus-c4',
      prompt: 'Why use cost of goods sold accounts for subs, materials and job labor rather than operating expenses?',
      correct: 'So gross profit — what jobs earn before overhead — is visible, as sureties and lenders expect',
      explanation: 'Job costs in COGS and overhead below gross profit show how well the company prices and runs its work.',
      distractors: [
        {
          text: 'Because QBO Projects only read COGS accounts',
          feedback: 'Projects pick up any cost assigned to them. The account choice is about the financial statements.'
        },
        {
          text: 'Because COGS is not deductible',
          feedback: 'Both are generally deductible. The difference is presentation.'
        }
      ]
    },
    {
      id: 'l1-job-costing-qbo-plus-c5',
      type: 'written',
      prompt: 'The client asks whether they need to upgrade from QBO Plus for job costing. Write your answer.',
      scenario:
        'First-tier sub on government jobs lasting days to two weeks, a few regular subs, no retainage yet, a separate project-management fee business. QuickBooks Online Plus. Wants to get bonded and borrow.',
      modelAnswer:
        "Not yet, for the work you have now. Plus has what short jobs without retainage need: a Project for each job, with subs, materials and labor assigned to it, project profit reports, and progress invoicing against an estimate. I'll keep your job budgets in a spreadsheet and compare them monthly with each Project's actual costs. What Plus doesn't have, as of December 2026: the built-in estimates vs. actuals report (Advanced and Intuit Enterprise Suite), phase budgets and AIA-style billing (Advanced or Enterprise Suite), and cost codes and retainage tracking (Enterprise Suite). If you start taking longer jobs with retainage or pay-application billing, or the surety asks for budget-versus-actual reports by cost code, we should look at the current plan comparison again — Intuit changes these features often.",
      keyPoints: [
        'Says what Plus does cover: Projects, costs and labor on jobs, project reports, progress invoicing',
        'Names the estimates vs. actuals report as Advanced / Enterprise Suite',
        'Names cost codes and retainage as above Plus',
        'Offers the Plus workaround: a budget spreadsheet compared with project actuals',
        'Ties the upgrade decision to triggers such as retainage, pay applications or surety requirements',
        'Notes the date of the check and that features change'
      ]
    }
  ]
};

// New glossary terms this lesson introduces (progress-invoicing is defined in l3-pay-applications.js).
export const terms = [
  {
    id: 'job-costing',
    term: 'Job costing',
    aka: ['job cost', 'project costing', 'job cost accounting'],
    meaning:
      'Tracking income and every cost — subs, materials, labor, equipment — to the job it belongs to, so each job\'s profit, and its actual cost against the estimate, can be seen.',
    inSoftware:
      'In QuickBooks Online Plus and up, done with Projects: each income and cost line is assigned to a Project, and project reports show the result.',
    whyItMatters:
      'Sureties and lenders judge a contractor by its job results. Without job costing, nobody can tell which work makes money.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['mobilize', 'close-out'],
    seeAlso: ['quickbooks-project', 'estimates-vs-actuals']
  },
  {
    id: 'quickbooks-project',
    term: 'QuickBooks Project',
    aka: ['Projects', 'project (QBO)', 'job'],
    meaning:
      'A QuickBooks Online record for one job, set up under a customer, that collects that job\'s income, costs and time and reports its profit.',
    inSoftware:
      'Available in QBO Plus, Advanced and Accountant (and Intuit Enterprise Suite). Chosen in the Customer/Project field on invoices, bills, expenses and timesheets.',
    whyItMatters:
      'It is the backbone of job costing in QBO. A Project set up at mobilization catches costs as they happen.',
    subjects: ['bookkeeping'],
    stages: ['mobilize'],
    seeAlso: ['job-costing']
  },
  {
    id: 'estimates-vs-actuals',
    term: 'Estimates vs. actuals',
    aka: ['budget vs actual', 'estimate to actual', 'EVA report'],
    meaning:
      'A comparison of what a job was expected to cost and earn with what it actually cost and earned, line by line.',
    inSoftware:
      'As of December 2026, the built-in project report is in QBO Advanced and Intuit Enterprise Suite, not Plus. In Plus it is done outside QBO with a budget spreadsheet and the project report.',
    whyItMatters:
      'It shows whether the company bids accurately — one of the first things a surety looks at.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['mobilize', 'close-out'],
    seeAlso: ['job-costing']
  }
];
