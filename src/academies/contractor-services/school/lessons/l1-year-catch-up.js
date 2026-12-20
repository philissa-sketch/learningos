// Sources checked (2026-12-16):
// - https://quickbooks.intuit.com/learn-support/en-us/banking/import-bank-transactions-using-excel-csv-files/00/239741
//   (CSV upload: 3-column or 4-column layout; size and line limits — split large files)
// - https://quickbooks.intuit.com/learn-support/en-global/help-article/import-transactions/manually-upload-transactions-quickbooks-online/L0rE9OXBz_ROW_en
// - https://quickbooks.intuit.com/learn-support/en-us/help-article/payroll-setup/deposit-payments-undeposited-funds-account-online/L1td0m8Z2_US_en_US
//   (Undeposited Funds; may be renamed, e.g. "Payments to deposit" — check the detail type)
// - https://www.irs.gov/publications/p15  (accountable plans: business connection, substantiation, return of excess)
// - https://www.irs.gov/publications/p463  (accountable plan rules for reimbursements)
// Every figure is made up. No client names, numbers or documents.

// Level 1, lesson 4 — see PLANNING.md.
export const lesson = {
  id: 'l1-year-catch-up',
  title: "A year's catch-up from bank exports",
  subject: 'bookkeeping',
  part: 'l1',
  stage: 'file',
  order: 4,
  summary:
    'How to rebuild a full year of books in QuickBooks Online from bank and card exports: getting every account in, handling transfers and card payments once, sorting personal spending in an S corporation, and reconciling each account to its statements month by month.',
  terms: ['bank-reconciliation', 'undeposited-funds', 'opening-balance-equity', 'accountable-plan', 'shareholder-distribution'],
  sections: [
    {
      heading: 'Start from the statements, not the spreadsheet',
      text:
        "A year-end catch-up is only as good as its list of accounts. Before importing anything, list every account the business used during the year, with its statement for each month:\n\n• Checking and savings\n• Every credit card, including store cards (supply houses, home-improvement stores, fuel cards)\n• Loans or lines of credit, and any personal account the owner used for business\n\nThe statements are the source of truth. A sorted export is a helpful starting point, but rows can be missing, duplicated or edited. Every account in QBO will be reconciled to its statements, so get them all — twelve months each — before you start."
    },
    {
      heading: 'Getting a past year into QBO',
      text:
        "A bank connection may not reach back a full year, and store cards often cannot connect at all. For past months, upload files:\n\n• CSV files must use the 3-column (Date, Description, Amount) or 4-column (Date, Description, Credit, Debit) layout. Large files may need to be split by date range — QBO has size and line limits per upload.\n• Upload each file to the matching account in QBO, and check the opening and closing dates so months are neither skipped nor loaded twice.\n• If a bank connection is also turned on, choose its start date so it begins where the uploads end. Overlap creates duplicates.\n\nA spreadsheet the owner already sorted can guide your categories, but the transactions should come from the bank's own files."
    },
    {
      heading: 'Transfers and card payments: count each dollar once',
      text:
        "When money moves between two of the company's own accounts, it appears in both feeds: once going out, once coming in. It must be recorded once, as a transfer, and matched on both sides.\n\n• Checking to savings and back: a transfer.\n• Paying a credit card or store card from checking: a transfer (credit card payment) from checking to the card account — never an expense. The expenses are the purchases on the card, which come in from the card's own file.\n• Booking the card payment as \"Materials\" and also importing the card's purchases counts the same spending twice and makes the job costs too high.\n\nTest: after categorizing, the balance on each card in QBO should match the statement balance. If a card's balance in QBO runs far above the statement, payments were probably recorded as expenses on the checking side instead of transfers, so they never reduced the card. If it runs far below — even negative — payments were probably recorded twice (once from each feed, never matched), or purchases are missing."
    },
    {
      heading: 'Personal spending through the business',
      text:
        "Owners of small companies often pay some personal costs from the business, and business costs from a personal card. In an S corporation each has a proper home:\n\n• Personal spending from a business account is not an expense. Record it to Shareholder Distributions.\n• Business costs the owner paid personally can be reimbursed to the owner under an accountable plan — a written policy requiring a business purpose, receipts, and return of any excess. The reimbursement is booked to the expense it covers.\n• If there is no plan and no receipts, do not guess. When you prepare the return: items the owner cannot support stay personal — distributions, no deduction. For items with receipts and a business purpose, adopt a written accountable plan now and reimburse what qualifies; the plan's timing rules (receipts within a reasonable period, generally 60 days) make old items harder to reimburse, so apply it strictly from here on.\n\nMixed items (a phone bill, a vehicle) need a stated business share from the owner, not a guess from you."
    },
    {
      heading: 'Deposits, Undeposited Funds and opening balances',
      text:
        "Customer payments can land in the books twice if an invoice payment is received into Undeposited Funds (in some companies renamed \"Payments to deposit\") and the bank deposit is then added again as new income. Match the deposit in the feed to the received payment instead.\n\n• At the end, Undeposited Funds should hold only checks truly not yet deposited — usually nothing.\n• Every account needs a correct starting balance on the first day of the year, tied to the prior year-end statement (and to the prior return's balance sheet, if there was one).\n• Opening Balance Equity should be zero once you finish. Anything left there is unexplained and belongs in the right equity account — a question for the CPA, not a place to park differences."
    },
    {
      heading: 'Reconcile every account, every month',
      text:
        "Reconcile each account in QBO to its statement, month by month, in order: January first, then February. A full-year reconciliation in one step can balance while hiding offsetting errors.\n\n• Ending balance in QBO must equal the statement for each month.\n• Investigate, do not force: never enter an adjustment just to make a reconciliation finish.\n• Save each reconciliation report — they are part of what the CPA, a surety or a lender relies on.\n\nWhere catch-up usually goes wrong: card payments booked as expenses; transfers recorded on one side only; overlapping uploads and bank-feed dates; personal spending in expense accounts; store cards left out entirely; and Opening Balance Equity used as a plug."
    }
  ],
  resources: [
    { label: 'QuickBooks: Import bank transactions from CSV', url: 'https://quickbooks.intuit.com/learn-support/en-us/banking/import-bank-transactions-using-excel-csv-files/00/239741' },
    { label: 'QuickBooks: Undeposited Funds', url: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/payroll-setup/deposit-payments-undeposited-funds-account-online/L1td0m8Z2_US_en_US' },
    { label: 'IRS Publication 463 (accountable plans)', url: 'https://www.irs.gov/publications/p463' }
  ],
  caseLink:
    'In the live case, list every account the business used this year — checking, savings, store cards and other cards — and confirm you have twelve statements for each. Which accounts can connect to QBO, and which need uploaded files? For one month, check that each credit-card payment appears once as a transfer. List any items that look personal, and note the question you will send the CPA about them.',
  practice: [
    {
      id: 'l1-year-catch-up-p1',
      prompt:
        'The checking feed shows a $1,200 payment to a store card (made-up figure). The store card\'s purchases have also been uploaded. How should the checking payment be recorded?',
      correct: 'As a transfer (credit card payment) from checking to the store card account',
      explanation:
        'The purchases on the card are the expenses. The payment only moves money from checking to pay down the card, so it is a transfer.',
      distractors: [
        {
          text: 'As a materials expense, since the card is used for materials',
          feedback: 'The materials are already in the books from the card\'s purchases. Booking the payment as an expense too counts them twice.'
        },
        {
          text: 'As a shareholder distribution',
          feedback: 'Paying a business card from the business account is not money going to the owner.'
        },
        {
          text: 'Exclude it, because the card file already has the purchases',
          feedback: 'The payment still left checking. If you exclude it, checking will not reconcile and the card balance will be wrong.'
        }
      ]
    },
    {
      id: 'l1-year-catch-up-p2',
      prompt: 'A CSV export from the bank has six columns. What does QBO need before it will accept the upload?',
      correct: 'A 3-column (Date, Description, Amount) or 4-column (Date, Description, Credit, Debit) layout',
      explanation:
        'QBO accepts those two CSV layouts. Remove extra columns, check the date format, and split the file if it is too large.',
      distractors: [
        {
          text: 'Any layout — QBO maps the columns automatically',
          feedback: 'You do map columns during upload, but the file still has to match one of the two accepted layouts.'
        },
        {
          text: 'A file converted to PDF',
          feedback: 'PDF statements are for reconciling, not for uploading transactions.'
        }
      ]
    },
    {
      id: 'l1-year-catch-up-p3',
      prompt: "The owner's family groceries were paid from the business checking account. Where do they go in an S corporation's books?",
      correct: 'Shareholder Distributions',
      explanation: 'Personal spending is not a business expense. Paid from the business, it is a distribution to the shareholder.',
      distractors: [
        {
          text: 'Meals expense',
          feedback: 'Groceries for the family are personal. Recording them as an expense overstates costs and understates profit.'
        },
        {
          text: 'Officer wages',
          feedback: 'Wages require payroll. A personal purchase is not a wage payment.'
        }
      ]
    },
    {
      id: 'l1-year-catch-up-p4',
      prompt: 'After the catch-up, Opening Balance Equity shows a balance. What does that tell you?',
      correct: "Something is unexplained — find it and put it where it belongs",
      explanation:
        'QBO uses Opening Balance Equity when starting balances are entered. Once the books are set up correctly it should be zero.',
      distractors: [
        {
          text: 'Nothing — it is a normal equity account to keep',
          feedback: 'It is a holding account. A surety or CPA reading the balance sheet will ask what it is.'
        },
        {
          text: 'The company made a profit',
          feedback: 'Profit flows to retained earnings, not Opening Balance Equity.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l1-year-catch-up-c1',
      prompt: 'Why reconcile month by month instead of once for the whole year?',
      correct: 'A single year-end reconciliation can balance while errors in different months cancel each other out',
      explanation:
        'Monthly reconciliation finds a missing or duplicated item in the month it happened, and gives the CPA a trail of reports.',
      distractors: [
        {
          text: 'QBO cannot reconcile more than one month at a time',
          feedback: 'QBO will accept any statement date. Monthly reconciliation is about catching errors, not a software limit.'
        },
        {
          text: 'It is only needed for accounts with interest',
          feedback: 'Every bank and card account needs reconciling, interest or not.'
        }
      ]
    },
    {
      id: 'l1-year-catch-up-c2',
      prompt: 'A credit card in QBO shows a balance far above the statement, and it keeps growing month after month. What is the most likely cause?',
      correct: 'Card payments from checking were recorded as expenses instead of transfers to the card',
      explanation:
        'If payments never reach the card account, its balance keeps every purchase but none of the payments, so it climbs above the statement. Look at how the payments were categorized on the checking side. (A balance far below the statement points the other way: payments recorded twice, or purchases missing.)',
      distractors: [
        {
          text: 'The card has unusually high interest charges',
          feedback: 'Interest would raise the balance owed, not push it below the statement.'
        },
        {
          text: 'The store card is not supported by QBO',
          feedback: 'Any card can be set up as a credit card account and fed by file uploads.'
        }
      ]
    },
    {
      id: 'l1-year-catch-up-c3',
      prompt: 'The owner paid for job materials with a personal card. What is the clean way to handle it in an S corporation?',
      correct: 'Reimburse the owner under an accountable plan, with receipts, and book the cost to the job',
      explanation:
        'An accountable plan requires a business purpose, receipts and return of any excess. The reimbursement is then not wages, and the materials land on the job.',
      distractors: [
        {
          text: 'Let the owner deduct it on their personal return',
          feedback: 'The cost belongs to the company and its job. An employee-owner generally cannot deduct the company\'s costs personally.'
        },
        {
          text: 'Add it to officer wages',
          feedback: 'That would make the reimbursement taxable wages and leave the materials off the job.'
        }
      ]
    },
    {
      id: 'l1-year-catch-up-c4',
      prompt:
        'A customer payment was received against its invoice into Undeposited Funds. The bank deposit in the feed is then categorized as new income. What is wrong?',
      correct: 'The income is counted twice — the deposit should be matched to the received payment',
      explanation:
        'Receiving the payment already recorded the income. The deposit only moves it from Undeposited Funds to the bank.',
      distractors: [
        {
          text: 'Nothing, as long as the bank reconciles',
          feedback: 'The bank can reconcile while income is doubled and Undeposited Funds keeps a stale balance.'
        },
        {
          text: 'The invoice should be deleted',
          feedback: 'Deleting the invoice loses the customer and project history. Match the deposit instead.'
        }
      ]
    },
    {
      id: 'l1-year-catch-up-c5',
      type: 'written',
      prompt: 'Write your plan for catching up a full year of books from bank and card exports, in the order you would do it.',
      scenario:
        'Small S corporation, no books kept during the year. Checking, savings, two store cards and two other credit cards. The owner sorted the exports into a spreadsheet at year end. Some personal spending went through the business.',
      modelAnswer:
        "1. List every account and collect twelve monthly statements for each, including store cards. 2. Set each account's balance on the first day of the year, tied to the prior year-end statements. 3. Upload each account's transactions from the bank's own CSV files (3- or 4-column), month ranges checked so nothing overlaps; set any bank connection to start after the uploads. 4. Record transfers and card payments once, as transfers, matched on both sides. 5. Categorize the rest using the owner's spreadsheet as a guide, with sub and material costs assigned to projects. 6. Record personal spending to Shareholder Distributions; list business costs paid personally for reimbursement under an accountable plan; items without support stay personal. 7. Match deposits to received customer payments so income is not doubled; clear Undeposited Funds. 8. Reconcile every account month by month to statements, save the reports, and confirm Opening Balance Equity is zero.",
      keyPoints: [
        'Starts from a complete list of accounts and their statements, store cards included',
        'Uses the bank\'s own files and avoids overlap with bank-feed dates',
        'Records transfers and card payments once, not as expenses',
        'Puts personal spending in distributions and reimburses supported business costs under an accountable plan',
        'Matches deposits to received payments and clears Undeposited Funds',
        'Reconciles every account month by month and leaves Opening Balance Equity at zero'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'bank-reconciliation',
    term: 'Bank reconciliation',
    aka: ['reconciling', 'reconcile', 'account reconciliation'],
    meaning:
      'Checking that the books agree with an account statement for a period — every transaction on the statement is in the books once, and the ending balances match.',
    inSoftware:
      'In QuickBooks Online, the Reconcile tool, run for each bank and credit card account, one statement at a time. Each finished reconciliation produces a report to keep.',
    whyItMatters:
      'Reconciled accounts are the minimum a CPA, surety or lender needs to trust the numbers. Unreconciled books are a guess.',
    subjects: ['bookkeeping'],
    stages: ['file'],
    seeAlso: ['opening-balance-equity', 'undeposited-funds']
  },
  {
    id: 'undeposited-funds',
    term: 'Undeposited Funds',
    aka: ['Payments to deposit', 'UF'],
    meaning:
      'A holding account in QuickBooks Online for customer payments received but not yet deposited. A bank deposit then moves them into the bank account, alone or grouped.',
    inSoftware:
      'A system account whose detail type is Undeposited Funds; some companies show it renamed, for example "Payments to deposit". Use the bank deposit screen or match the feed to clear it.',
    whyItMatters:
      'If deposits are recorded as new income instead of being matched, income is counted twice and this account keeps a balance that is not real.',
    subjects: ['bookkeeping'],
    stages: ['get-paid', 'file'],
    seeAlso: ['bank-reconciliation']
  },
  {
    id: 'opening-balance-equity',
    term: 'Opening Balance Equity',
    aka: ['OBE'],
    meaning:
      'An equity account QuickBooks Online creates to hold the other side of starting balances entered for accounts. It is a temporary account, not a real piece of the owners\' equity.',
    inSoftware:
      'Fills up when opening balances are entered for bank, card or other accounts. Once the setup is right, its balance should be moved to the proper equity accounts and be zero.',
    whyItMatters:
      'A balance left here tells a CPA or underwriter that something in the books is unexplained. Never use it to force a reconciliation.',
    subjects: ['bookkeeping'],
    stages: ['file'],
    seeAlso: ['bank-reconciliation']
  }
];
