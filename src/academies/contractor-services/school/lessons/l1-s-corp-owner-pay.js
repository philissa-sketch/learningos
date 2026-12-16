// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.

// Level 1, lesson 1 — see PLANNING.md.
export const lesson = {
  id: 'l1-s-corp-owner-pay',
  title: 'S-corp owner pay: draws, wages and a year with both',
  subject: 'tax',
  part: 'l1',
  stage: 'file',
  order: 1,
  summary:
    'Why an S corporation owner who works in the business needs wages through payroll, how to book a year that has draws for most months and payroll at the end, and what to hand the CPA instead of deciding yourself.',
  terms: [
    's-corporation',
    'reasonable-compensation',
    'officer-wages',
    'shareholder-distribution',
    'owner-draw',
    'shareholder-basis',
    'form-941'
  ],
  sections: [
    {
      heading: 'What changed with the S election',
      text:
        "As a single-member LLC, the owner takes draws and pays self-employment tax on all of the profit on their personal return. There is no payroll for the owner, and draws are simply money moving out of equity.\n\nAfter an S election, the company is a corporation for payroll purposes. An owner who works in the business is also an employee of it. The IRS expects that owner to receive reasonable compensation — wages, through payroll, with income tax, Social Security and Medicare withheld and matched — before taking the rest of the profit out as distributions."
    },
    {
      heading: 'Two ways money reaches the owner',
      text:
        "Wages: run through payroll, reported on Form 941 each quarter and on a W-2 at year end. They are a business expense (officer wages) and they carry payroll taxes.\n\nDistributions: paid out of profit, recorded in equity, not an expense, no payroll taxes. They are tax-free to the shareholder only up to their basis.\n\nThe saving S corporations are known for comes from the second kind. That is exactly why the IRS looks hard at an owner who takes only the second kind."
    },
    {
      heading: 'The pattern to recognize',
      text:
        "\"Draws every two weeks\" in an S corporation means distributions every two weeks. If no payroll ran in those months, the owner received no wages for that part of the year.\n\nA year where payroll starts late — say in the fourth quarter — therefore holds both treatments: distributions for most of the year, then wages. That is not something the bookkeeper fixes by relabeling. Wages for a past quarter cannot be created by moving draws to a wage account, because wages need payroll: withholding, the employer's share of tax, and a Form 941 for that quarter."
    },
    {
      heading: 'How to book it',
      text:
        "1. Rename the old \"Owner's Draw\" equity account to \"Shareholder Distributions\" (or create it), and record every non-payroll payment to the owner there — never to an expense account.\n2. Record payroll exactly as the payroll service reports it: officer wages to their own expense account, the employer's taxes to payroll tax expense, and withholding and unpaid taxes to liabilities.\n3. If estimated tax payments for the owner's personal return were paid from the business account, they are the shareholder's tax, not the company's. They go to distributions too.\n4. Keep a simple schedule by month: what went out as distributions, what went out as wages. That one page is what the CPA needs."
    },
    {
      heading: "What is not the bookkeeper's call",
      text:
        "How much salary is reasonable, and whether anything should be done about the months with no payroll, is a decision for the CPA or tax preparer, with the owner. Some options they may weigh involve additional payroll before year end; that is their decision, not something to set up on your own.\n\nYour part: books that show the two kinds of payment cleanly, a monthly schedule, and a short note raising the question. Raising it early — before year end — gives them the most room."
    },
    {
      heading: 'Why it matters for bonding and loans',
      text:
        "A surety or lender reading the statements wants to see what the owner was paid and how much equity stays in the company. Distributions booked as expenses hide profit; wages booked as distributions hide cost. Either way the statements misstate exactly what an underwriter reads first."
    }
  ],
  resources: [
    { label: 'IRS: S corporation compensation and medical insurance issues', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues' },
    { label: 'IRS: About Form 941', url: 'https://www.irs.gov/forms-pubs/about-form-941' },
    { label: 'IRS: About Form 7203 (shareholder basis)', url: 'https://www.irs.gov/forms-pubs/about-form-7203' }
  ],
  caseLink:
    'In the live case, list by month what went to the owner as draws and when payroll began. Is the distributions account named for an S corporation? Were any estimated tax payments made from the business account? Write the question you will send to the CPA.',
  practice: [
    {
      id: 'l1-owner-pay-p1',
      prompt:
        'An S corporation owner who runs the business took $2,500 every two weeks as "draws" from January to September, with no payroll. How should those payments be recorded?',
      correct: 'As shareholder distributions, in equity',
      explanation:
        'Money paid to the owner outside payroll is a distribution in an S corporation. It goes to equity, not to an expense account, whatever the owner calls it.',
      distractors: [
        {
          text: 'As officer wages, since the owner worked all year',
          feedback:
            'Wages need payroll — withholding, employer taxes and a Form 941. Payments made outside payroll cannot be relabeled as wages in the books.'
        },
        {
          text: 'As contract labor, because the owner did the work',
          feedback:
            'The owner is a shareholder, not an outside contractor. Booking owner payments as contract labor would also create a false expense.'
        },
        {
          text: "As an owner's draw expense on the profit and loss",
          feedback:
            'Draws are never an expense. Money paid to the owner outside payroll goes to equity — in an S corporation, to shareholder distributions.'
        }
      ]
    },
    {
      id: 'l1-owner-pay-p2',
      prompt: 'Which of these carries Social Security and Medicare tax?',
      correct: 'Officer wages paid through payroll',
      explanation:
        'Wages carry payroll taxes, withheld from the owner and matched by the company. Distributions do not — which is why the IRS expects reasonable wages first.',
      distractors: [
        {
          text: 'Shareholder distributions',
          feedback: 'Distributions are not wages, so no payroll taxes apply to them.'
        },
        {
          text: 'Both, equally',
          feedback: 'Only wages carry payroll taxes. The difference between the two is the whole point of the reasonable-compensation rule.'
        }
      ]
    },
    {
      id: 'l1-owner-pay-p3',
      prompt:
        "The business account paid the owner's personal quarterly estimated tax in December. Where does that payment go?",
      correct: 'Shareholder distributions',
      explanation:
        "An S corporation does not pay income tax on its profit; the shareholder does, on their own return. Paying it from the business is a distribution to the shareholder.",
      distractors: [
        {
          text: 'Taxes & licenses expense',
          feedback: "That account is for the company's own taxes and fees. The owner's personal income tax is not a business expense."
        },
        {
          text: 'Payroll tax expense',
          feedback: 'Payroll tax expense is the employer share of tax on wages. Estimated income tax for the owner is something else entirely.'
        }
      ]
    },
    {
      id: 'l1-owner-pay-p4',
      prompt: 'Who decides how much salary is reasonable for the owner?',
      correct: 'The CPA or tax preparer, with the owner',
      explanation:
        "It is a tax judgment. The bookkeeper supplies clean records and raises the question early; the tax professional and the owner decide.",
      distractors: [
        {
          text: 'The bookkeeper, when setting up payroll',
          feedback: 'Setting up payroll records the amount; it does not decide it. That decision belongs with the tax professional and the owner.'
        },
        {
          text: 'The payroll service',
          feedback: 'A payroll service processes what it is told to pay. It does not decide what is reasonable.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l1-owner-pay-c1',
      prompt:
        'Payroll for the owner started in October. Can the bookkeeper move the January–September draws into the officer-wages account to show a full year of salary?',
      correct: 'No — wages for those quarters would need payroll and Form 941 filings',
      explanation:
        'Wages are wages because payroll ran: tax was withheld, the employer share was paid, and a 941 reported them. Relabeling draws creates wages the payroll returns never reported.',
      distractors: [
        {
          text: 'Yes, as long as the total matches the W-2',
          feedback: 'The October W-2 would only cover wages actually paid through payroll. Moving draws would make the books disagree with it.'
        },
        {
          text: 'Yes, with a journal entry dated December 31',
          feedback: 'The date does not change what the payments were. A journal entry cannot supply withholding or quarterly filings that never happened.'
        }
      ]
    },
    {
      id: 'l1-owner-pay-c2',
      prompt: 'Distributions to a shareholder are tax-free…',
      correct: "…up to the shareholder's basis",
      explanation: "Basis rises with profit and contributions and falls with losses and distributions. Distributions above it are taxable to the shareholder.",
      distractors: [
        {
          text: '…always',
          feedback: 'Not always. Once distributions exceed basis, the excess is taxable to the shareholder.'
        },
        {
          text: "…only if the company had a loss",
          feedback: 'A loss actually lowers basis, which leaves less room for tax-free distributions.'
        }
      ]
    },
    {
      id: 'l1-owner-pay-c3',
      prompt: 'Why should officer wages have their own expense account?',
      correct: 'So the return, the CPA, and a surety or lender can see the owner\'s wages apart from other pay',
      explanation:
        'Officer compensation is reported on its own line of Form 1120-S, and underwriters look at what the owner takes out. A separate account makes both easy.',
      distractors: [
        {
          text: 'Because officer wages carry no payroll taxes',
          feedback: 'Officer wages carry the same payroll taxes as any wages.'
        },
        {
          text: 'Because QuickBooks will not run payroll without it',
          feedback: 'Payroll runs either way. The separate account is for clear reporting, not a software requirement.'
        }
      ]
    },
    {
      id: 'l1-owner-pay-c4',
      prompt: 'An owner says "we do draws" and the company files Form 1120-S. What is the first question to ask?',
      correct: 'Has any payroll been run for the owner, and since when?',
      explanation:
        'The return form tells you it is an S corporation. The draws-only pattern is what matters, so find out whether, and from when, the owner was paid wages.',
      distractors: [
        {
          text: 'How much the draws were each month',
          feedback: 'You will need that too, but it does not tell you whether there is a reasonable-compensation issue. Payroll history does.'
        },
        {
          text: 'Whether the draws were in cash or by transfer',
          feedback: 'How the money moved does not change what it was. Whether wages were paid through payroll does.'
        }
      ]
    },
    {
      id: 'l1-owner-pay-c5',
      type: 'written',
      prompt:
        "Write the short note you would send the client's CPA about an S corporation owner who took draws all year and started payroll only in the fourth quarter.",
      scenario:
        'First year as an S corporation. One shareholder, who runs the business. Draws every two weeks January–September; payroll from October. Estimated tax payments for the owner began in the fourth quarter, paid from the business account.',
      modelAnswer:
        "Hi — I'm completing the year's books for [company]. The owner took distributions every two weeks from January through September with no payroll; officer wages began in October through the payroll service. I've booked all non-payroll payments to the owner, including the estimated tax payments made from the business account, to Shareholder Distributions, and officer wages to their own expense account. A monthly schedule of distributions and wages is attached. Before year end, could you advise on reasonable compensation for this year and whether you want anything done about the months without payroll? I haven't made any adjustments for that.",
      keyPoints: [
        'States plainly that there was no payroll for most of the year, and when it began',
        'Says how the payments were booked: distributions in equity, officer wages separately',
        'Mentions the estimated tax payments made from the business account',
        'Offers or attaches a month-by-month schedule',
        'Asks the CPA to decide reasonable compensation — and asks before year end',
        'Makes no adjustment on its own'
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
