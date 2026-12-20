// Sources checked (2026-12-16):
//   https://quickbooks.intuit.com/learn-support/en-us/help-article/product-preferences/choose-cash-accrual-accounting-methods-reports/L64yocn6B_US_en_US
//     (company default under Account and settings > Advanced > Accounting; a single report
//     can be customized to Cash or Accrual; cash basis leaves out unpaid invoices and bills)
//   https://www.irs.gov/publications/p538  (Publication 538, Accounting Periods and Methods:
//     cash vs accrual, small business taxpayer gross receipts test, Form 3115 for changes)
//   https://www.irs.gov/irb/2025-45_IRB  (Rev. Proc. 2025-32, 2026 inflation adjustments; the
//     section 448(c) gross receipts figure for tax years beginning in 2026 is $32 million —
//     confirmed via secondary summaries of Rev. Proc. 2025-32; the PDF text could not be read)
//
// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.

// Level 1, lesson 8 — see PLANNING.md.
export const lesson = {
  id: 'l1-cash-vs-accrual',
  title: 'Cash vs. accrual: kept one way, reported another',
  subject: 'bookkeeping',
  part: 'l1',
  stage: 'file',
  order: 8,
  summary:
    'Why a contractor\'s books should hold every invoice and bill so they can be read on an accrual basis for a surety or lender, why that is a separate question from the tax method the CPA chooses, and how to make the year-end cutoff clean.',
  terms: ['accrual-basis', 'cash-basis', 'retainage', 's-corporation', 'form-1120-s'],
  sections: [
    {
      heading: 'Two questions people mix up',
      text:
        "\"Are the books cash or accrual?\" is really two questions:\n\n• How the financial statements are prepared — what a surety, a bank or a CPA reviewing the statements reads.\n• How the company figures its taxable income — the tax accounting method on the return.\n\nThey do not have to match. Plenty of small contractors file taxes on the cash method and still hand their surety accrual-basis statements. The bookkeeper's job is to keep books that can produce both. That means entering invoices and bills as invoices and bills, not just recording deposits and checks as they clear."
    },
    {
      heading: 'Why sureties and lenders want accrual',
      text:
        "Cash basis shows what came in and went out of the bank. Accrual basis shows what was earned and what was owed, whether or not the money has moved.\n\nFor a contractor that difference is large. At any month end there is usually work billed but not collected, sub invoices received but not paid, and sometimes retainage held back on both sides. On a cash basis all of that is invisible — the balance sheet shows no receivables and no payables, and profit swings with whenever checks happen to clear.\n\nSureties underwrite on working capital and equity, which are built from receivables and payables. That is why they generally expect statements prepared under generally accepted accounting principles (GAAP), which for a contractor means accrual. A statement on cash basis, or one that mixes the two, tells them less and can count against the company."
    },
    {
      heading: 'Receivables, payables and retainage',
      text:
        "To read the books on accrual, three things must be in them:\n\n• Receivables: an invoice in QBO for every bill sent to a customer, dated when billed — not just a deposit when the check arrives.\n• Payables: a bill in QBO for every sub invoice and supplier invoice, dated the invoice date — not just a check when it is paid. Put the Project on each line.\n• Retainage, when it starts: the part of each invoice the customer holds back until the job is done is still earned and still owed to the company. It belongs in its own receivable account (for example \"Retainage Receivable\"), and retainage the company holds back from its subs belongs in its own payable account. Lumping it in with regular A/R or leaving it off entirely misstates both.\n\nThe live case has no retainage yet, but expects it. Set up the two accounts before the first job that has it."
    },
    {
      heading: "Choosing the tax method when you prepare the return",
      text:
        "When you prepare the return, you choose the tax method with the owner. (If another preparer does the return, ask them which method they use and keep the books able to support it.)\n\nHow to decide:\n• Eligibility. Small businesses that pass the small business taxpayer gross receipts test — average annual gross receipts for the three prior years at or under an inflation-adjusted figure, $32 million for tax years beginning in 2026 — generally may use the cash method, even with receivables and inventory. A small contractor qualifies easily.\n• Long-term contracts. Jobs that start in one tax year and finish in a later one have their own rules (Level 3, \"Taxes at scale\"). Short jobs that start and finish in the same year do not raise this.\n• The usual choice for a small contractor: the cash method on the return, and books kept so they can also be read on accrual for the surety. Cash generally means tax on money actually collected, so receivables unpaid at year end wait until they are paid.\n• Set it on purpose. Changing a method once it is used on a return usually takes IRS consent, often on Form 3115. An LLC that elects S status can be treated as a newly formed corporation, which may adopt its own methods on its first return — so choose the method for the first 1120-S deliberately, and confirm the method rules before relying on that.\n\nWrite the choice and the reason in the client file."
    },
    {
      heading: 'The QBO toggle — and its limits',
      text:
        "QBO has a company default under Account and settings > Advanced > Accounting, and most reports let you switch between Cash and Accrual in the report's settings. That default is a reporting preference; it does not change the tax return.\n\nThe toggle only works with what was entered:\n\n• If income was recorded as deposits and costs as expenses or checks — no invoices, no bills — the accrual report looks exactly like the cash report. The toggle cannot create receivables that were never entered.\n• A/R and A/P aging reports list open invoices and bills; they are accrual by nature.\n• Cash-basis versions of some reports can behave oddly when journal entries hit A/R or A/P directly. Avoid that; use invoices, bills, credits and payments.\n\nSo: enter invoices and bills, and both views come out right. Record only bank activity, and you have cash books with an accrual label."
    },
    {
      heading: 'The year-end cutoff',
      text:
        "Accrual statements are only as good as the cutoff — every invoice and bill in the right year.\n\n• Work done by December 31 but billed in January: on accrual it is earned in December. Ask the owner what was finished and not yet billed, and tell the CPA.\n• Sub and supplier invoices dated in December but arriving in January: enter them as December bills. Keep the books open to bills for a few weeks into January before you call the year done.\n• Customer payments received in January for December invoices: January deposits, applied to the December invoices.\n• Check the bank in early January for payments that clearly belong to last year's bills.\n\nFor a catch-up year like the live case, the cutoff is also where you find what is missing: unpaid sub invoices nobody entered, and work billed by text message."
    }
  ],
  caseLink:
    'In the live case, was income recorded as invoices or only as deposits? Were sub invoices entered as bills? Run the balance sheet on accrual for December 31 — are there any receivables or payables at all? List what was earned or owed at year end that is not in the books yet, and write the question you will ask the CPA about the tax method.',
  resources: [
    { label: 'IRS — Publication 538, Accounting Periods and Methods', url: 'https://www.irs.gov/publications/p538' },
    {
      label: 'Intuit — Choose between cash and accrual accounting methods in QuickBooks Online',
      url: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/product-preferences/choose-cash-accrual-accounting-methods-reports/L64yocn6B_US_en_US'
    },
    { label: 'IRS — Internal Revenue Bulletin 2025-45 (Rev. Proc. 2025-32, 2026 inflation adjustments)', url: 'https://www.irs.gov/irb/2025-45_IRB' }
  ],
  practice: [
    {
      id: 'l1-cash-accrual-p1',
      prompt:
        'All year, the company recorded customer payments only as bank deposits — no invoices. In QBO you switch the balance sheet to Accrual. What do you see for receivables?',
      correct: 'Nothing — accrual can only show invoices that were entered',
      explanation:
        'The toggle changes how entered transactions are read. With no invoices in the books, there are no receivables to show, so the accrual report looks like the cash one.',
      distractors: [
        {
          text: 'QBO estimates the receivables from the deposits',
          feedback: 'QBO does not invent invoices. Receivables appear only when invoices are entered.'
        },
        {
          text: 'The correct year-end receivables',
          feedback: 'Unbilled and uncollected work cannot appear if it was never entered as an invoice.'
        }
      ]
    },
    {
      id: 'l1-cash-accrual-p2',
      prompt: 'Why does a surety generally want accrual-basis statements from a contractor?',
      correct: 'Because working capital and equity are built from receivables and payables, which cash basis leaves out',
      explanation:
        'Underwriters judge how much work the company can carry from what it is owed and what it owes. Cash basis hides both.',
      distractors: [
        {
          text: 'Because accrual always shows a higher profit',
          feedback: 'Accrual can show higher or lower profit than cash. The point is that it is complete, not that it is bigger.'
        },
        {
          text: 'Because the tax return must be on accrual',
          feedback: 'The tax method is a separate question. Many small contractors file on cash and still give sureties accrual statements.'
        }
      ]
    },
    {
      id: 'l1-cash-accrual-p3',
      prompt:
        'A customer holds back 10% of each invoice as retainage until the job is finished. How should the held-back amount be shown?',
      correct: 'In its own receivable account, such as Retainage Receivable',
      explanation:
        'Retainage is earned and owed to the company, just not due yet. Its own account keeps it visible and separate from regular receivables.',
      distractors: [
        {
          text: 'Not at all until it is paid',
          feedback: 'That is cash thinking. The work was done and billed; the amount is owed to the company.'
        },
        {
          text: 'As a reduction of income',
          feedback: 'The company earned it. Retainage changes when cash comes in, not whether the revenue was earned.'
        }
      ]
    },
    {
      id: 'l1-cash-accrual-p4',
      prompt: 'A sub invoice dated December 28 arrives on January 9. Where does it go on accrual books?',
      correct: 'Entered as a bill dated December 28, so it is a payable at year end',
      explanation:
        'On accrual the cost belongs to the year the work was done and invoiced. That is why the books stay open to bills for a few weeks into January.',
      distractors: [
        {
          text: 'Entered in January, when it was received',
          feedback: 'The receipt date does not decide the year. The work and the invoice are December\'s.'
        },
        {
          text: 'Entered when it is paid',
          feedback: 'That is cash basis. On accrual, it is a cost and a payable as of the invoice date.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l1-cash-accrual-c1',
      prompt: 'Who decides whether the company uses the cash or accrual method on its tax return?',
      correct: "The tax preparer, with the owner — you, when you prepare the return",
      explanation:
        "It is a tax decision with eligibility rules and, once set, usually needs IRS consent to change. Whoever prepares the return makes it with the owner; the books support either.",
      distractors: [
        {
          text: 'The bookkeeper, through the QBO accounting-method setting',
          feedback: 'That setting is a reporting default. It does not decide or change the tax method.'
        },
        {
          text: 'The surety',
          feedback: 'A surety can ask for accrual statements, but it does not choose the tax method.'
        }
      ]
    },
    {
      id: 'l1-cash-accrual-c2',
      prompt: 'What does the small business taxpayer gross receipts test generally decide?',
      correct: 'Whether a business may use the cash method for tax, among other simplifications',
      explanation:
        'Businesses with average annual gross receipts for the prior three years at or under the inflation-adjusted figure ($32 million for tax years beginning in 2026) generally may use the cash method.',
      distractors: [
        {
          text: 'Whether the books must be kept on accrual for a surety',
          feedback: 'The test is a tax rule. What a surety wants is a separate matter.'
        },
        {
          text: 'Whether the company can be an S corporation',
          feedback: 'S corporation eligibility has its own rules. This test is about accounting methods.'
        }
      ]
    },
    {
      id: 'l1-cash-accrual-c3',
      prompt: 'Which set of habits lets QBO produce correct reports on both bases?',
      correct: 'Entering every customer bill as an invoice and every sub and supplier invoice as a bill',
      explanation:
        'With invoices and bills in the books, accrual reports show receivables and payables, and cash reports drop them. Both come from the same entries.',
      distractors: [
        {
          text: 'Recording deposits and checks as they clear, then switching the toggle',
          feedback: 'The toggle cannot create invoices and bills that were never entered.'
        },
        {
          text: 'Adjusting A/R and A/P with journal entries at year end',
          feedback: 'Journal entries straight to A/R and A/P are hard to trace and can distort cash-basis reports. Use invoices and bills.'
        }
      ]
    },
    {
      id: 'l1-cash-accrual-c4',
      prompt:
        'A job was finished on December 20 and the owner sends the invoice on January 5. On accrual statements, when is the revenue earned?',
      correct: 'In December, when the work was done',
      explanation:
        'Accrual records revenue when it is earned. Ask the owner about finished-but-unbilled work at year end, and record what you find in the right year.',
      distractors: [
        {
          text: 'In January, when it was billed',
          feedback: 'Billing late does not move the work into January on accrual statements.'
        },
        {
          text: 'When the customer pays',
          feedback: 'That is the cash method.'
        }
      ]
    },
    {
      id: 'l1-cash-accrual-c5',
      type: 'written',
      prompt:
        "As the company's tax preparer, write the note you would send the owner about the accounting method, with what you have done to the books.",
      scenario:
        'A first-year S corporation contractor. Income was recorded only as deposits, sub payments only as checks. You are entering invoices and bills for the year. The owner wants statements a surety will accept. Retainage is expected next year.',
      modelAnswer:
        "Hi — two things about how your books and return are kept. During the year, income was recorded as deposits and sub payments as checks. I'm now entering customer invoices and sub and supplier bills, dated correctly, so the books can show both cash and accrual. On the return I recommend the cash method: the company qualifies easily, and tax is paid on money actually collected. At December 31 there is $[x] owed to the company and $[y] owed to subs and suppliers, listed on the attached schedule. Sureties read accrual statements, so the books will be able to produce those when you apply for a bond. Retainage starts next year; I've set up separate retainage receivable and payable accounts for it.",
      keyPoints: [
        "Says plainly how the books were kept during the year",
        "Explains what is being added — invoices and bills, correctly dated",
        "Gives the year-end receivables and payables, with a schedule",
        "Recommends a tax method and says why",
        "Explains that a surety reads accrual statements, which the books can now produce",
        "Mentions retainage accounts set up ahead of time"
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'accrual-basis',
    term: 'Accrual basis',
    aka: ['accrual method', 'accrual accounting', 'GAAP basis'],
    meaning:
      'Recording income when it is earned and costs when they are incurred, whether or not cash has moved. Receivables and payables are on the balance sheet.',
    inSoftware:
      'Works in QuickBooks Online only if customer bills are entered as invoices and vendor invoices as bills. Reports can then be switched to Accrual in their settings.',
    whyItMatters:
      'Sureties and lenders read contractor statements on accrual, because working capital and equity depend on what the company is owed and owes. A tax return on cash basis does not change that.',
    subjects: ['bookkeeping', 'bonds'],
    stages: ['file'],
    seeAlso: ['cash-basis', 'retainage']
  },
  {
    id: 'cash-basis',
    term: 'Cash basis',
    aka: ['cash method', 'cash accounting'],
    meaning:
      'Recording income when it is received and costs when they are paid. Unpaid invoices and bills do not appear.',
    inSoftware:
      'Any QuickBooks Online report can be run on Cash in its settings; the company default is under Account and settings > Advanced > Accounting. The setting is a reporting choice, not the tax method.',
    whyItMatters:
      'Many small contractors may use the cash method for tax, but cash-basis statements hide receivables and payables, which is exactly what a surety needs to see.',
    subjects: ['bookkeeping', 'tax'],
    stages: ['file'],
    seeAlso: ['accrual-basis']
  }
];
