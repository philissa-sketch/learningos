// Sources checked (2026-12-16):
// - https://www.irs.gov/instructions/i1099mec  (1099-NEC: $2,000 threshold for tax years beginning after 2025;
//   due January 31; payments to corporations generally exempt, attorneys' fees excepted; payment card and
//   third-party network payments go on Form 1099-K, not 1099-NEC; parts and materials in box 1)
// - https://www.irs.gov/instructions/i1099gi  (General Instructions: TIN missing still file; backup withholding triggers, part N)
// - https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding  (rate: 24 percent)
// - https://www.irs.gov/forms-pubs/about-form-945  (backup withholding reported on Form 945)
// - https://www.irs.gov/tax-professionals/taxpayer-identification-number-tin-matching  (TIN Matching: payers that file information returns, IRS account required)
// - https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee  (common-law control tests, Form SS-8)
// - https://quickbooks.intuit.com/learn-support/en-us/help-article/form-1099-nec/payments-excluded-1099-nec-1099-misc/L8bOWEWEs_US_en_US
//   (QBO excludes card / third-party payments from 1099 totals only when paid from a credit card account in the books)
// - https://www.statefundca.com/policyholder/independent-contractor/employment-status-and-your-audit/  (premium audit and subs without coverage)
// - https://www.statefarm.com/insurance/small-business/premium-audit  (auditors ask for subcontractor certificates of insurance)
// Every figure is made up. No client names, numbers or documents.

// Level 1, lesson 3 — see PLANNING.md.
export const lesson = {
  id: 'l1-paying-subs',
  title: 'Paying subs: classification, W-9s, 1099s and insurance',
  subject: 'tax',
  part: 'l1',
  stage: 'award',
  order: 3,
  summary:
    'What has to be in hand before a subcontractor is paid — a classification you can defend, a W-9, a certificate of insurance — and how to record sub payments in QuickBooks Online so the 1099-NECs, the job costs and the workers\' comp audit all come out right.',
  terms: [
    'worker-classification',
    'form-w-9',
    'tin-matching',
    'backup-withholding',
    'form-1099-nec',
    'form-1099-k',
    'workers-comp-premium-audit',
    'certificate-of-insurance'
  ],
  sections: [
    {
      heading: 'Sub or employee — and how to call close cases',
      text:
        "A crew the company pays is either an independent contractor (a sub) or an employee. The label on the invoice does not decide it. The IRS looks at the whole relationship, in three groups:\n\n• Behavioral control — who decides how, when and where the work is done\n• Financial control — who supplies tools and materials, who can make or lose money on the job, whether they work for others\n• Relationship — written contracts, benefits, whether the work is the core of the business and expected to go on\n\nA real sub has its own business: its own name and EIN, insurance, tools, several customers, and it invoices for a job. Warning signs are a \"sub\" who works only for this client, is paid by the hour on a schedule the client sets, uses the client's tools, and has no insurance.\n\nWhen you prepare the return, close cases are yours to call with the owner. Write the facts under the three groups above and decide which way they point. If they point to employee, put the person on payroll going forward. For the past, the IRS's Voluntary Classification Settlement Program (Form 8952) lets an eligible business reclassify workers going forward at a reduced cost, and Form SS-8 asks the IRS to decide. States and the Labor Department apply their own tests, which can be stricter. If another preparer does the return, send them the written facts instead."
    },
    {
      heading: 'Before the first payment: W-9 and TIN check',
      text:
        "Collect a signed Form W-9 from every sub before paying them. It gives the legal name, the federal tax classification (individual/sole proprietor, LLC and how it is taxed, C or S corporation, partnership) and the TIN.\n\n• Attach the W-9 to the vendor record in QBO and enter the tax ID there.\n• Make the vendor's legal name match the W-9, with any trade name as the display name.\n• If the company files information returns, it can register for the IRS TIN Matching program (an IRS account is needed) and check each name/TIN pair before year end. A mismatch found in December is far easier to fix than one found after the 1099s go out.\n\nIf a sub will not give a TIN, the payer generally has to start backup withholding: 24% of reportable payments, sent to the IRS and reported on Form 945. Withholding from a sub is painful for everyone, so the practical rule is simple — no W-9, no check."
    },
    {
      heading: 'Form 1099-NEC: who, how much, by when',
      text:
        "Payments for services to a non-employee in the course of business go on Form 1099-NEC, box 1 — including parts and materials billed on the sub's invoice as part of the service.\n\n• Threshold: for payments made in 2026, $2,000 or more to a payee in the year. (It was $600 for earlier years; the 2025 legislation raised it for tax years beginning after 2025, and it may be adjusted for inflation from 2027.)\n• Due date: January 31 to the IRS and to the sub. When January 31 falls on a weekend, it moves to the next business day — for 2026 payments, that is February 1, 2027.\n• Corporations: payments to a C or S corporation, including an LLC that elected corporate tax treatment, are generally not reported. The W-9 tells you which box the sub checked. The main exception a contractor meets is legal fees: payments to an attorney are reported even if the law firm is a corporation.\n• An LLC that checked \"individual/sole proprietor\" or \"partnership\" is not a corporation for this rule. Track it."
    },
    {
      heading: 'How the sub was paid changes who reports it',
      text:
        "Payments made by credit card, debit card or through a payment network are reported by the card processor or payment network on Form 1099-K, not by the payer on a 1099-NEC. So:\n\n• Check or ACH from the business bank account → counts toward your 1099-NEC.\n• Business credit card or a payment app's business payment → generally not on your 1099-NEC.\n\nQBO only knows the difference if the books show it. Its 1099 preparation leaves out payments made from a credit card account on the chart of accounts. Choosing \"Credit card\" as a payment method on a payment from checking does not exclude it. If the payment came out of checking, it is a checking payment, whatever app moved it.\n\nPayments to subs through a personal payment-app setting, or to a sub's personal account, are a question for the CPA, not something to guess about."
    },
    {
      heading: 'Recording sub payments in QBO',
      text:
        "Keep each sub's invoice as support for the payment. Then:\n\n• Enter the sub's invoice as a bill (or record an expense if it was paid on the spot), with the line assigned to the right Project in the Customer/Project column and marked billable if it will be passed through.\n• Use a cost of goods sold account such as \"Subcontractor costs\" — not \"Contract labor\" in overhead — so job cost and gross profit are real.\n• Pay the bill from the bank account it actually came out of. The bill carries the Project; the payment carries the 1099 amount.\n• Turn on \"Track payments for 1099\" on the vendor, and in the 1099 preparation map the subcontractor cost account to box 1 of the 1099-NEC.\n\nMaterials the company fronts to a sub need a decision before they are booked. If the company bought them for its own job, they are a job materials cost. If they are an advance to be taken off the sub's next invoice, record them as an amount the sub owes (for example a vendor credit, or an asset account for advances to subs) and apply it when the invoice arrives — otherwise the job pays for the same materials twice."
    },
    {
      heading: "Certificates of insurance and the client's own comp audit",
      text:
        "Before a sub starts, get a certificate of insurance showing general liability and workers' compensation (or proof the sub is exempt under state rules), with dates that cover the job. Save it with the W-9 and note the expiry dates.\n\nWhy a bookkeeper cares: at the end of the client's workers' comp policy year, the insurer runs a premium audit. The auditor asks for the payments to subs and for their certificates. In many states and under many policies, payments to a sub with no valid workers' comp coverage can be treated as the client's own payroll and charged premium. The rules vary by state and carrier, but the result is the same: an uninsured sub can raise the client's premium after the fact.\n\nA vendor report of payments by sub, matched to a folder of current certificates, is what makes that audit short."
    }
  ],
  resources: [
    { label: 'IRS: Instructions for Forms 1099-MISC and 1099-NEC', url: 'https://www.irs.gov/instructions/i1099mec' },
    { label: 'IRS: Backup withholding', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding' },
    { label: 'IRS: TIN Matching', url: 'https://www.irs.gov/tax-professionals/taxpayer-identification-number-tin-matching' },
    { label: 'IRS: Independent contractor or employee?', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee' }
  ],
  caseLink:
    'In the live case, list every sub paid this year. For each one: is there a W-9, and what tax classification did it check? Was each payment made from the bank account or by card? Is there a certificate of insurance that covered the dates worked? Were any materials fronted, and how were they settled? Note which subs will need a 1099-NEC for 2026 payments, and any classification question you would send the CPA.',
  practice: [
    {
      id: 'l1-paying-subs-p1',
      prompt:
        'A sub sends its first invoice, but has not returned a W-9. The owner wants to pay today. What is the best advice?',
      correct: 'Get the signed W-9 before the payment goes out',
      explanation:
        'Without a TIN the payer may have to backup withhold 24% and send it to the IRS. Getting the W-9 first avoids that, and gives you the classification you need for the 1099.',
      distractors: [
        {
          text: 'Pay now and collect the W-9 in January when 1099s are prepared',
          feedback:
            'January is when subs are hardest to reach, and a payment made without a TIN can already require backup withholding. Collect it before paying.'
        },
        {
          text: 'Pay by check instead, since checks do not need a W-9',
          feedback:
            'How the money moves does not remove the need for a TIN. A check payment is exactly the kind that counts toward a 1099-NEC.'
        },
        {
          text: 'Withhold payroll taxes from the payment to be safe',
          feedback:
            'Payroll taxes apply to employees, not subs. The withholding that applies to a payee who will not give a TIN is backup withholding, and the better fix is to get the W-9.'
        }
      ]
    },
    {
      id: 'l1-paying-subs-p2',
      prompt:
        'For payments made in 2026, a sole-proprietor sub was paid $1,800 by check over the year (a made-up figure). Is a 1099-NEC required?',
      correct: 'No — for 2026 payments the threshold is $2,000',
      explanation:
        'For tax years beginning after 2025 the 1099-NEC threshold is $2,000. Below that, no 1099-NEC is required — but keep the W-9 anyway, in case more payments follow.',
      distractors: [
        {
          text: 'Yes — any payment over $600 needs a 1099-NEC',
          feedback: 'That was the threshold for earlier years. For payments made in 2026 it is $2,000.'
        },
        {
          text: 'Yes — every sub gets a 1099-NEC whatever the amount',
          feedback: 'There is a threshold. Payments under it for the year are not required to be reported on a 1099-NEC.'
        }
      ]
    },
    {
      id: 'l1-paying-subs-p3',
      prompt:
        'A sub was paid with the company credit card. In QBO the expense was entered as a payment from checking with "Credit card" chosen as the payment method. What happens at 1099 time?',
      correct: 'QBO will count it toward the 1099-NEC, because the payment came from a bank account in the books',
      explanation:
        'QBO excludes card payments only when the transaction is recorded against a credit card account. The payment method field alone does not exclude it. Fix the entry so it matches how the sub was really paid.',
      distractors: [
        {
          text: 'QBO will exclude it, because the payment method says credit card',
          feedback: 'The payment method field does not drive the exclusion. The account the payment came from does.'
        },
        {
          text: 'Nothing — card and check payments are treated the same for 1099s',
          feedback: 'They are not. Card payments are reported by the card processor on Form 1099-K, so the payer leaves them off the 1099-NEC.'
        }
      ]
    },
    {
      id: 'l1-paying-subs-p4',
      prompt: 'A sub\'s W-9 shows an LLC taxed as an S corporation. What does that mean for the 1099-NEC?',
      correct: 'Generally no 1099-NEC is required, because payments to corporations are exempt',
      explanation:
        'An LLC that elected corporate tax treatment is treated as a corporation for this rule. Keep the W-9 on file as the reason you did not issue one.',
      distractors: [
        {
          text: 'A 1099-NEC is required because the sub is an LLC',
          feedback: 'It depends on how the LLC is taxed. One taxed as a C or S corporation is generally exempt.'
        },
        {
          text: 'A 1099-NEC is required because all construction subs must get one',
          feedback: 'There is no construction exception. The exceptions to the corporate exemption that matter here are legal fees, not trades.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l1-paying-subs-c1',
      prompt: 'Which of these is the strongest sign that a "sub" may really be an employee?',
      correct: 'They work only for this client, by the hour, on its schedule, with its tools',
      explanation:
        'Control over how and when the work is done, and who supplies the tools, are central to the IRS tests. That pattern looks like employment, whatever the paperwork says.',
      distractors: [
        {
          text: 'They sent a W-9',
          feedback: 'Anyone can fill in a W-9. It gives a TIN and classification; it does not settle whether the worker is a contractor.'
        },
        {
          text: 'They are paid by check from the business account',
          feedback: 'How someone is paid says nothing about classification. Both employees and subs can be paid that way.'
        },
        {
          text: 'They invoice for each job at a fixed price',
          feedback: 'Fixed-price invoicing for a job points toward a contractor, not an employee.'
        }
      ]
    },
    {
      id: 'l1-paying-subs-c2',
      prompt: 'For payments made in 2026, when are Forms 1099-NEC due to the IRS and to the subs?',
      correct: 'February 1, 2027 — the next business day after January 31, which falls on a Sunday',
      explanation:
        'The rule is January 31 for both the IRS copy and the payee copy. When it falls on a weekend the deadline moves to the next business day.',
      distractors: [
        {
          text: 'February 28, 2027, if filed on paper',
          feedback: 'That later date applies to some other information returns. Form 1099-NEC is due January 31 whether filed on paper or electronically.'
        },
        {
          text: 'March 15, 2027, with the S corporation return',
          feedback: 'The 1099-NECs are separate from the 1120-S and are due much earlier.'
        }
      ]
    },
    {
      id: 'l1-paying-subs-c3',
      prompt:
        'Why does a sub with no workers\' comp certificate matter to the client\'s own insurance costs?',
      correct: 'At the premium audit, payments to an uninsured sub can be charged premium as if they were the client\'s payroll',
      explanation:
        'Rules vary by state and carrier, but auditors commonly ask for sub certificates, and payments to subs without coverage can be added to the client\'s premium base.',
      distractors: [
        {
          text: 'It does not — the sub\'s insurance is only the sub\'s problem',
          feedback: 'An injured worker of an uninsured sub can end up on the hiring contractor\'s policy, which is why carriers charge for it at audit.'
        },
        {
          text: 'It changes the 1099-NEC threshold for that sub',
          feedback: 'Insurance has nothing to do with 1099 reporting. It shows up in the workers\' comp audit.'
        }
      ]
    },
    {
      id: 'l1-paying-subs-c4',
      prompt:
        'The company bought $900 of materials (made-up figure) for a sub who could not afford to start, to be taken off the sub\'s invoice. How should that be booked?',
      correct: 'As an amount the sub owes — for example a vendor credit or an advance — applied against the sub\'s invoice',
      explanation:
        'It is an advance, not a second cost. Booking it as owed by the sub and applying it to the invoice keeps the job from paying for the materials twice.',
      distractors: [
        {
          text: 'As job materials cost, and pay the sub\'s full invoice',
          feedback:
            'If the sub\'s invoice also includes those materials, the job carries them twice and the sub is overpaid.'
        },
        {
          text: 'As a shareholder distribution',
          feedback: 'The money went to a supplier for a sub, not to the owner. It is not a distribution.'
        }
      ]
    },
    {
      id: 'l1-paying-subs-c5',
      type: 'written',
      prompt:
        'Write the checklist you would give a contractor client for taking on a new sub, from first contact to the first payment.',
      scenario:
        'Small S corporation, works as a first-tier sub on government jobs, uses a handful of regular subs, pays them from the business account against their invoices, and sometimes fronts materials.',
      modelAnswer:
        "Before the sub starts: (1) Signed W-9 — legal name, tax classification and TIN; attach it to the vendor in QuickBooks. (2) Certificate of insurance showing general liability and workers' comp (or the state exemption), covering the job dates; note the expiry. (3) A short written agreement or the sub's quote for the scope and price. (4) If anything about how they work looks like employment — hourly, your schedule, your tools, no other customers — tell me before they start so we can decide whether they belong on payroll. Each payment: (5) Get the sub's invoice first and pay from the business bank account against it; I will enter it as a bill on the right project. (6) If you front materials, tell me whether they come off the sub's invoice, so I can record them as an advance. Year end: (7) I will check names and TINs, then prepare 1099-NECs for subs paid $2,000 or more in 2026 who are not corporations, due by February 1, 2027.",
      keyPoints: [
        'W-9 collected before the first payment, attached to the vendor record',
        'Certificate of insurance with workers\' comp, dates and expiry tracked',
        'Flags possible employee status before the sub starts, so it is decided up front',
        'Pays against the sub\'s invoice from the business account and records it to the right project',
        'Says how fronted materials will be recorded so they are not costed twice',
        'Mentions the 2026 1099-NEC threshold and corporate exemption, and the due date'
      ]
    }
  ]
};

// New glossary terms this lesson introduces (form-w-9 lives in ../glossary.js;
// certificate-of-insurance is defined in l3-contracts-and-flow-down.js).
export const terms = [
  {
    id: 'worker-classification',
    term: 'Worker classification',
    aka: ['employee vs contractor', 'independent contractor test', 'misclassification'],
    meaning:
      'Deciding whether someone the business pays is an employee or an independent contractor. The IRS looks at behavioral control, financial control and the relationship as a whole; states and the Labor Department have their own tests.',
    inSoftware:
      'Shows up as where the person lives in QuickBooks Online: an employee in Payroll, or a vendor with 1099 tracking. The software records the choice; it does not make it.',
    whyItMatters:
      'Treating an employee as a sub can bring back payroll taxes, penalties, and workers\' comp charges. Close cases are decided from written facts by the tax preparer with the owner; the IRS can rule on Form SS-8.',
    subjects: ['tax', 'bookkeeping'],
    stages: ['award'],
    seeAlso: ['form-w-9', 'form-1099-nec']
  },
  {
    id: 'tin-matching',
    term: 'TIN Matching',
    aka: ['IRS TIN Matching program', 'TIN check'],
    meaning:
      'An IRS online service that lets payers who file information returns check whether a payee\'s name and taxpayer identification number match IRS records before filing.',
    inSoftware:
      'Outside QuickBooks Online: it needs an IRS account and an application. Check the name and TIN exactly as they appear on the vendor record.',
    whyItMatters:
      'A name/TIN mismatch on a 1099 can lead to IRS notices and backup withholding. Checking before year end catches it while the sub is still easy to reach.',
    subjects: ['tax'],
    stages: ['award', 'file'],
    seeAlso: ['form-w-9', 'backup-withholding']
  },
  {
    id: 'backup-withholding',
    term: 'Backup withholding',
    aka: ['BWH'],
    meaning:
      'Federal income tax a payer must withhold from reportable payments — currently 24% — when the payee does not give a TIN, gives one the IRS says is wrong, or the IRS otherwise orders it. The payer reports it on Form 945.',
    inSoftware:
      'Not automatic in QuickBooks Online for vendor payments; it would have to be recorded as a liability on the bill and paid to the IRS. Rarely needed if W-9s are collected first.',
    whyItMatters:
      'It turns a simple sub payment into a withholding and filing duty. The easy prevention is a W-9 before the first payment.',
    subjects: ['tax'],
    stages: ['award', 'get-paid'],
    seeAlso: ['form-w-9', 'tin-matching']
  },
  {
    id: 'form-1099-nec',
    term: 'Form 1099-NEC',
    aka: ['1099-NEC', 'Nonemployee Compensation'],
    meaning:
      'The information return a business files for payments for services to someone who is not its employee. For payments made in 2026 the threshold is $2,000 for the year; it is due to the IRS and the payee by January 31 (next business day if that is a weekend). Payments to corporations are generally exempt, except for things such as legal fees.',
    inSoftware:
      'Built from vendors marked "Track payments for 1099" and the expense accounts mapped to box 1 in the 1099 preparation. Payments recorded from a credit card account are left out.',
    whyItMatters:
      'Subs paid by check or ACH are reported by the contractor; missing or wrong 1099s bring penalties and IRS notices. Clean vendor records make January easy.',
    subjects: ['tax', 'bookkeeping'],
    stages: ['file'],
    seeAlso: ['form-w-9', 'form-1099-k', 'backup-withholding']
  },
  {
    id: 'form-1099-k',
    term: 'Form 1099-K',
    aka: ['1099-K', 'Payment Card and Third Party Network Transactions'],
    meaning:
      'The information return that card processors and payment networks file for payments made through them. Payments a business makes by card or payment network are reported here by the processor, not on the payer\'s 1099-NEC.',
    inSoftware:
      'Not prepared in QuickBooks Online. A 1099-K the client receives is a gross figure to reconcile against recorded income.',
    whyItMatters:
      'How a sub was paid decides who reports it. Paying by card moves reporting to the processor; paying from the bank keeps it with the contractor.',
    subjects: ['tax'],
    stages: ['file'],
    seeAlso: ['form-1099-nec']
  },
  {
    id: 'workers-comp-premium-audit',
    term: "Workers' comp premium audit",
    aka: ['premium audit', 'workers compensation audit'],
    meaning:
      "The insurer's review, after a workers' compensation policy year ends, of the actual payroll and sub payments, used to set the final premium. Payments to subs without valid coverage can be counted as the insured's own payroll, depending on the state and policy.",
    inSoftware:
      'Supported by payroll reports by job class, a vendor payment report for subs, and the subs\' certificates of insurance.',
    whyItMatters:
      'A surprise audit bill is a real cost to a small contractor. Clean sub records and current certificates are what keep it down.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['close-out', 'file'],
    seeAlso: ['worker-classification']
  }
];
