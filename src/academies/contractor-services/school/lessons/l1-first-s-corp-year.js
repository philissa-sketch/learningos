// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.

// Level 1, lesson 2 — see PLANNING.md.
export const lesson = {
  id: 'l1-first-s-corp-year',
  title: 'The first S-corp year: what changed, and what to confirm',
  subject: 'tax',
  part: 'l1',
  stage: 'file',
  order: 2,
  summary:
    'An LLC that elects S-corp status keeps its bank accounts and its books, but its return, its owner pay, its equity and even its W-9 change. What to confirm at onboarding, what to change in the books, and what to leave to the CPA.',
  terms: [
    'form-2553',
    'cp261',
    'form-1120-s',
    'schedule-k-1',
    'shareholder-basis',
    'accountable-plan',
    'form-w-9',
    'shareholder-distribution'
  ],
  sections: [
    {
      heading: 'Start with the date',
      text:
        "Before anything else, find out exactly when S-corp status began. The election is made on Form 2553, and the IRS answers with a CP261 notice stating the effective date. Ask for both at onboarding.\n\nClients often describe the change by the return they filed — \"we switched when we filed 2025\" — which can mean the 2025 return was the first S-corp return, or that the election was made while filing 2025 to take effect for 2026. Those are different first years. The CP261 settles it. If nobody can find it, confirm it with the IRS yourself: have the owner call the Business & Specialty Tax Line (800-829-4933) with you on the call, or have them sign Form 8821 so the IRS can talk to you. Ask for a verification letter (Letter 385C) that confirms the election and its date. Don't build the year's books, or the return, on a guess."
    },
    {
      heading: 'Same company, different tax treatment',
      text:
        "Nothing about the business itself restarts. Same legal entity, same EIN, same bank accounts, same QuickBooks Online company. What changes is how it is taxed:\n\n• The return: Form 1120-S, due March 15 for a calendar year, with a Schedule K-1 for each shareholder — instead of a Schedule C on the owner's personal return.\n• Owner pay: wages through payroll for an owner who works in the business, plus distributions (lesson 1).\n• The balance sheet now matters to the return: the 1120-S usually asks for it (Schedule L; very small companies can be exempt), and the equity section has to make sense from one year to the next.\n• The shareholder's basis now limits tax-free distributions and deductible losses."
    },
    {
      heading: "Equity: setting the opening balances",
      text:
        "Before the election, the equity section was probably one owner's-equity account and a draws account. For an S corporation it usually becomes: capital the owner put in (paid-in capital), retained earnings, and shareholder distributions for the current year.\n\nWhen you prepare the return, the opening split is yours to set. For an LLC that was taxed on the owner's Schedule C, the usual approach:\n• The owner's equity before the election — contributions, past profits and draws, all already taxed on the owner's return — closes into paid-in capital on the effective date.\n• Retained earnings and the accumulated adjustments account (AAA) start at zero on the first day of the first S year. AAA then tracks S-year income less distributions.\n• The shareholder's opening stock basis is a tax figure, not the book equity. The election is treated as the owner putting the business into a new corporation, so basis starts at the tax basis of what the LLC held, less its liabilities. On a cash-basis Schedule C, unpaid receivables have no tax basis; equipment carries its remaining tax basis after depreciation.\n• One trap: if the liabilities are more than the tax basis of the assets on the effective date, the owner can have taxable gain. Work this out before you file; it is the one piece of this worth a second opinion.\n\nKeep the starting basis in the client file on a Form 7203 worksheet. The owner's personal return needs it whenever there are distributions or losses. If someone else prepares the return, carry the balances forward and send them this question instead."
    },
    {
      heading: 'Things that quietly break in year one',
      text:
        "W-9s you gave to customers. The companies that pay the business may still have an old W-9 — a different name, the owner's SSN, or a classification that is no longer right. Give each paying customer a new W-9 with the EIN and the right classification — for an LLC that elected S status, the LLC box with \"S\" written as its tax classification (the separate \"S corporation\" box is for companies formed as corporations; check the current W-9 instructions). Payers generally don't have to send 1099-NECs to corporations, so after the switch some 1099s may stop arriving: match income to deposits, not to 1099s. One exception matters for government work: a federal executive agency paying the company directly for services still reports it on a 1099-NEC, corporation or not.\n\nPersonal costs through the business. Before, the owner could deduct some business costs on their own return. Now, business costs the owner pays personally should be reimbursed under an accountable plan, and personal spending paid by the business is a distribution.\n\nHealth insurance. If the company pays health insurance for an owner who holds more than 2% of the shares, it is usually reported as wages on the owner's W-2. Before year-end W-2s, tell the payroll provider to add the premiums to the owner's W-2 wages in box 1 (they are generally not subject to Social Security and Medicare). The owner can then usually deduct them on their personal return as self-employed health insurance. If the owner paid the premiums personally and the company never reimbursed them, that deduction is not available — have the company reimburse them before December 31.\n\nEstimated taxes. They are the shareholder's own tax. Paid from the business account, they are distributions (lesson 1)."
    },
    {
      heading: "Your year-end file for the 1120-S",
      text:
        "• The election date and the CP261 copy.\n• Profit and loss and balance sheet for the year, on the method the return will use.\n• Equity detail: contributions, distributions by month, and the opening balances on the effective date.\n• Opening shareholder basis, worked out on a Form 7203 worksheet.\n• Payroll reports for the owner: wages, withholding, and any health insurance added to the W-2.\n• The salary memo (lesson 1).\n• A short list of anything you found and decided, with why.\n\nIf another preparer does the return, this is the package you send them."
    }
  ],
  resources: [
    { label: 'IRS: S corporations', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/s-corporations' },
    { label: 'IRS: About Form 2553', url: 'https://www.irs.gov/forms-pubs/about-form-2553' },
    { label: 'IRS: About Form 1120-S', url: 'https://www.irs.gov/forms-pubs/about-form-1120-s' },
    { label: 'IRS: About Form W-9', url: 'https://www.irs.gov/forms-pubs/about-form-w-9' }
  ],
  caseLink:
    'In the live case: when exactly did S-corp status begin — do you have the CP261? Have the companies that pay the business received a new W-9? Are any personal costs or health insurance running through the business? Add the answers to your 1120-S file.',
  practice: [
    {
      id: 'l1-first-year-p1',
      prompt: 'Which document states the date a company\'s S election took effect?',
      correct: 'The IRS CP261 notice',
      explanation:
        'Form 2553 requests the election; the CP261 is the IRS accepting it and stating the effective date. Ask for both at onboarding.',
      distractors: [
        {
          text: 'The most recent Form 1120-S',
          feedback: 'A filed 1120-S shows someone treated the company as an S corporation, not when the IRS accepted the election.'
        },
        {
          text: 'The articles of organization',
          feedback: 'Those create the LLC with the state. The S election is a separate federal tax choice.'
        }
      ]
    },
    {
      id: 'l1-first-year-p2',
      prompt: 'After the S election, which of these usually stays the same?',
      correct: 'The EIN, the bank accounts and the QuickBooks Online company',
      explanation:
        'The election changes how the same entity is taxed. It is not a new business, so its EIN, accounts and books carry on.',
      distractors: [
        {
          text: 'The tax return the business files',
          feedback: 'That changes: the business now files Form 1120-S and issues a K-1.'
        },
        {
          text: 'How the owner is paid',
          feedback: 'That changes too: an owner who works in the business needs wages through payroll.'
        }
      ]
    },
    {
      id: 'l1-first-year-p3',
      prompt: 'Why give the paying customers a new W-9 after the election?',
      correct: 'So their records show the company\'s current name, EIN and S-corporation classification',
      explanation:
        'Old W-9s can carry the owner\'s SSN or the wrong classification. And since payers generally don\'t send 1099-NECs to corporations, expect fewer 1099s — match income to deposits.',
      distractors: [
        {
          text: 'Because W-9s expire every year',
          feedback: 'A W-9 does not expire. It needs replacing when the information on it changes, as it does here.'
        },
        {
          text: 'So the customers will withhold tax from payments',
          feedback: 'The point is the opposite: correct information on file avoids problems such as mismatched TINs and backup withholding.'
        }
      ]
    },
    {
      id: 'l1-first-year-p4',
      prompt:
        'The owner paid for job supplies with a personal card and wants the business to cover it. What is the clean way in an S corporation?',
      correct: 'Reimburse it under an accountable plan, booked to the supplies expense',
      explanation:
        'With receipts and a business purpose, a reimbursement under an accountable plan is a business expense and not wages to the owner.',
      distractors: [
        {
          text: 'Have the owner deduct it on their personal return',
          feedback: 'That worked before the election. An owner-employee should be reimbursed by the company instead.'
        },
        {
          text: 'Add it to the next paycheck',
          feedback: 'Then it becomes taxable wages. Reimbursement under a plan keeps it a business expense.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l1-first-year-c1',
      prompt:
        'A client says "we became an S corp when we filed 2025." What do you do before setting up the 2026 books?',
      correct: "Get the CP261, or confirm the effective date with the IRS",
      explanation:
        'That sentence fits two different first years. The effective date decides which months needed owner payroll and which return comes next.',
      distractors: [
        {
          text: 'Assume 2026 is the first S-corp year',
          feedback: 'It may be, but it may not. The books, the payroll question and the return all depend on the real date.'
        },
        {
          text: 'Start a new QuickBooks Online company for the S corporation',
          feedback: 'The entity has not changed, so the books carry on. What you need is the date, not a new file.'
        }
      ]
    },
    {
      id: 'l1-first-year-c2',
      prompt: 'When is Form 1120-S due for a calendar-year S corporation?',
      correct: 'March 15',
      explanation: 'The 15th day of the third month after the tax year ends — March 15 for a calendar year — unless extended.',
      distractors: [
        { text: 'April 15', feedback: "That is the individual return deadline. The S-corp return is due a month earlier." },
        { text: 'January 31', feedback: 'That is the deadline for W-2s and 1099-NECs, not the 1120-S.' }
      ]
    },
    {
      id: 'l1-first-year-c3',
      prompt: 'How should you set the opening equity balances for the first S-corp year?',
      correct: "Close prior equity into paid-in capital, and start retained earnings and AAA at zero",
      explanation:
        "For an LLC that was taxed on Schedule C, past profits were already taxed to the owner, so they become capital. AAA starts at zero on the first day of the S year. The owner's stock basis is worked out separately, from the tax basis of the assets less liabilities.",
      distractors: [
        {
          text: 'Move everything to retained earnings',
          feedback: 'In an S corporation, retained earnings starts at zero. Profits from before the election were taxed on Schedule C and belong in capital.'
        },
        {
          text: 'Zero out equity and start fresh',
          feedback: 'The balances are real history. Erasing them breaks the balance sheet the 1120-S asks about.'
        }
      ]
    },
    {
      id: 'l1-first-year-c4',
      prompt:
        'After the switch, one of the two companies that pays the business stops sending a 1099-NEC. Most likely reason?',
      correct: 'Payers generally do not have to send 1099-NECs to corporations',
      explanation:
        'Once the payer knows the business is an S corporation, a 1099-NEC is usually not required (a federal agency paying directly is an exception). Income still has to be reported — match it to deposits.',
      distractors: [
        {
          text: 'The income is no longer taxable',
          feedback: 'It is still the business\'s income and still reported on the 1120-S.'
        },
        {
          text: 'The payer made a mistake and should be told to send one',
          feedback: 'Not necessarily — for a corporation, no 1099-NEC is usually the correct result.'
        }
      ]
    },
    {
      id: 'l1-first-year-c5',
      prompt:
        "The S corporation pays the 100% owner's health insurance premiums. What should happen before year-end W-2s?",
      correct: "Tell the payroll provider to add it to the owner's W-2 wages (box 1)",
      explanation:
        'For an owner of more than 2% of the shares, company-paid health insurance is generally reported as wages on the W-2. Catch it before W-2s go out.',
      distractors: [
        {
          text: 'Nothing — it is an ordinary business expense',
          feedback: 'For a more-than-2% shareholder it has to reach the W-2. Missing it means corrected W-2s later.'
        },
        {
          text: 'Book it as a shareholder distribution',
          feedback: 'It is handled through the owner\'s wages, not as a distribution. Have the payroll provider add it before W-2s go out.'
        }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
