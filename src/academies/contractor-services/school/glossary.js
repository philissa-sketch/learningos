// ---------------------------------------------------------------------------
// THIS SCHOOL'S GLOSSARY.
//
// One entry per term, written once; lessons point at terms by id. Fields:
// id, term, aka, meaning, inSoftware, whyItMatters, subjects, stages, seeAlso.
// See src/kits/self-study/lib/glossary.js.
//
// After editing, run:  node scripts/verify-self-study.mjs
// ---------------------------------------------------------------------------

import { lessonTerms } from './lessons.js';

const baseTerms = [
  {
    id: 's-corporation',
    term: 'S corporation',
    aka: ['S corp', 'S-corp', 'subchapter S', 'Form 1120-S company'],
    meaning:
      'A corporation (or an LLC taxed as one) that has elected, on Form 2553, to pass its profit through to its shareholders instead of paying corporate income tax itself. It files Form 1120-S and gives each shareholder a Schedule K-1.',
    inSoftware:
      'Nothing in QuickBooks Online switches on with the election. The bookkeeper changes the equity accounts and starts payroll for owners who work in the business.',
    whyItMatters:
      'The election changes how an owner who works in the business must be paid. Draws that were fine for a single-member LLC are not a substitute for wages here.',
    subjects: ['tax', 'bookkeeping'],
    stages: ['file'],
    seeAlso: ['reasonable-compensation', 'shareholder-distribution', 'shareholder-basis']
  },
  {
    id: 'reasonable-compensation',
    term: 'Reasonable compensation',
    aka: ['reasonable salary', 'reasonable comp'],
    meaning:
      'The wage an S corporation must pay a shareholder who performs services for it — roughly what the business would pay someone else to do the same work — paid through payroll before the owner takes profit out as distributions.',
    inSoftware:
      'Shows up as officer wages on payroll: the owner is set up as an employee in QuickBooks Payroll (or the outside payroll service), and the wages post to an officer-wages expense account.',
    whyItMatters:
      'The IRS can treat distributions as disguised wages when an owner-employee takes little or no salary, and assess the payroll taxes that were skipped. Deciding the amount is the tax professional\'s call; the bookkeeper\'s job is to show clearly what was paid and how.',
    subjects: ['tax'],
    stages: ['file'],
    seeAlso: ['officer-wages', 'shareholder-distribution', 's-corporation']
  },
  {
    id: 'officer-wages',
    term: 'Officer wages',
    aka: ['officer compensation', 'compensation of officers', 'owner salary'],
    meaning:
      'Wages paid through payroll to the corporation\'s officers, including a shareholder who runs the business. Reported on their own line of Form 1120-S, separate from other wages.',
    inSoftware:
      'An expense account of its own on the chart of accounts (for example "Payroll Expenses: Officer Wages"), mapped in payroll settings so the owner\'s pay lands there and not in general wages.',
    whyItMatters:
      'Keeping officer wages apart is how the return, the CPA and any surety or lender see at a glance what the owner was paid as wages.',
    subjects: ['tax', 'bookkeeping'],
    stages: ['file'],
    seeAlso: ['reasonable-compensation', 'form-941']
  },
  {
    id: 'shareholder-distribution',
    term: 'Shareholder distribution',
    aka: ['distribution', 'S corp distribution'],
    meaning:
      'Money an S corporation pays out to its shareholders from profit, not as wages. It is not a business expense and has no payroll taxes withheld.',
    inSoftware:
      'An equity account (often named "Shareholder Distributions"). Every payment to the owner that is not payroll is recorded here, never to an expense account.',
    whyItMatters:
      'Distributions reduce equity, which sureties and lenders watch, and they are tax-free only up to the shareholder\'s basis.',
    subjects: ['tax', 'bookkeeping'],
    stages: ['file'],
    seeAlso: ['owner-draw', 'shareholder-basis', 'reasonable-compensation']
  },
  {
    id: 'owner-draw',
    term: "Owner's draw",
    aka: ['draw', 'draws', 'owner draws'],
    meaning:
      'Money a sole proprietor, single-member LLC owner or partner takes out of the business. In an S corporation the same kind of payment is a shareholder distribution.',
    inSoftware:
      'Often an equity account named "Owner\'s Draw". After an S election it should be renamed or replaced by "Shareholder Distributions" so the books use the right word.',
    whyItMatters:
      'When an S corporation owner says "draws", ask whether any wages went through payroll. Draws alone, with no payroll, is the pattern that raises reasonable-compensation questions.',
    subjects: ['bookkeeping', 'tax'],
    stages: ['file'],
    seeAlso: ['shareholder-distribution', 'reasonable-compensation']
  },
  {
    id: 'shareholder-basis',
    term: 'Shareholder basis',
    aka: ['stock basis', 'basis'],
    meaning:
      "A running total of what a shareholder has in the S corporation: what they put in, plus their share of profit, minus their share of losses and the distributions they've taken. The CPA or tax preparer tracks it, for example on Form 7203.",
    inSoftware:
      'Not tracked by QuickBooks Online. The equity section (contributions, distributions, retained earnings) supplies the figures the tax preparer needs.',
    whyItMatters:
      'Distributions above basis are taxable to the shareholder, and losses beyond basis cannot be deducted. Clean distribution records make the basis worksheet possible.',
    subjects: ['tax'],
    stages: ['file'],
    seeAlso: ['shareholder-distribution', 's-corporation']
  },
  {
    id: 'form-941',
    term: 'Form 941',
    aka: ['941', "Employer's Quarterly Federal Tax Return", 'quarterly payroll return'],
    meaning:
      'The quarterly return an employer files to report wages paid, federal income tax withheld, and Social Security and Medicare tax. Due the last day of the month after each quarter.',
    inSoftware:
      'Prepared and filed by QuickBooks Payroll or the outside payroll service. The bookkeeper ties the payroll liability and expense accounts back to it.',
    whyItMatters:
      'No wages reported on a quarter\'s 941 means none were paid that quarter. (An employer that files 941s generally files every quarter, even with zero wages.) Wages for a past quarter cannot simply be booked after the fact — they need payroll filings for that quarter.',
    subjects: ['tax'],
    stages: ['file'],
    seeAlso: ['officer-wages']
  },
  {
    id: 'form-2553',
    term: 'Form 2553',
    aka: ['S election', 'Election by a Small Business Corporation'],
    meaning:
      'The form a corporation, or an LLC choosing to be taxed as one, files to become an S corporation. It names the first tax year the election covers and is signed by every shareholder.',
    inSoftware:
      'Not in QuickBooks Online. Keep a copy, with the IRS acceptance notice, in the client\'s permanent file.',
    whyItMatters:
      'The effective date on the election decides which year is the first S-corp year — and so which months need payroll for the owner and which return gets filed.',
    subjects: ['tax'],
    stages: ['file'],
    seeAlso: ['cp261', 's-corporation']
  },
  {
    id: 'cp261',
    term: 'CP261 notice',
    aka: ['S election acceptance letter', 'acceptance notice', 'CP 261'],
    meaning:
      "The IRS notice that accepts a company's S election and states the date it takes effect.",
    inSoftware:
      'Not in QuickBooks Online. Ask the client or their tax preparer for it during onboarding.',
    whyItMatters:
      'It is the proof of when S-corp status began. If nobody can find it, the tax preparer can confirm the election with the IRS before the first 1120-S is filed.',
    subjects: ['tax', 'irs-letters'],
    stages: ['file'],
    seeAlso: ['form-2553']
  },
  {
    id: 'form-1120-s',
    term: 'Form 1120-S',
    aka: ['1120S', 'S corporation return'],
    meaning:
      "The S corporation's yearly income tax return. The company reports its income and deductions, then passes each shareholder's share through on a Schedule K-1. For a calendar-year company it is due March 15.",
    inSoftware:
      'Built by the tax preparer from the QuickBooks Online reports: profit and loss, balance sheet, and the equity detail.',
    whyItMatters:
      'In the first S year it replaces the Schedule C (or partnership return) the business used before, and it asks for things the old return never did — officer compensation, and usually a balance sheet.',
    subjects: ['tax'],
    stages: ['file'],
    seeAlso: ['schedule-k-1', 'officer-wages']
  },
  {
    id: 'schedule-k-1',
    term: 'Schedule K-1 (Form 1120-S)',
    aka: ['K-1', 'K1'],
    meaning:
      "The statement an S corporation gives each shareholder showing their share of the company's income, deductions and distributions, which they report on their personal return.",
    inSoftware: 'Not in QuickBooks Online; produced with the 1120-S.',
    whyItMatters:
      "The shareholder can't finish their personal return without it, so a late 1120-S holds up the owner's own filing too.",
    subjects: ['tax'],
    stages: ['file'],
    seeAlso: ['form-1120-s', 'shareholder-basis']
  },
  {
    id: 'accountable-plan',
    term: 'Accountable plan',
    aka: ['expense reimbursement plan'],
    meaning:
      'A written company policy for reimbursing employees — including an owner-employee — for business expenses they paid personally, with receipts and a business purpose, so the reimbursements are not taxable wages.',
    inSoftware:
      'Reimbursements are recorded as the expense they cover (mileage, supplies, phone) and paid to the owner by check or transfer, separate from payroll and from distributions.',
    whyItMatters:
      'Once the owner is an employee, the clean way to cover business costs they paid personally is reimbursement under a plan — not deducting them on the owner\'s own return as before.',
    subjects: ['tax', 'bookkeeping'],
    stages: ['file'],
    seeAlso: ['shareholder-distribution']
  },
  {
    id: 'form-w-9',
    term: 'Form W-9',
    aka: ['W9', 'Request for Taxpayer Identification Number'],
    meaning:
      'The form a payee gives a payer with their legal name, tax classification and taxpayer identification number (SSN or EIN), so the payer can report payments correctly.',
    inSoftware:
      "A vendor's tax ID and 1099 tracking are set on the vendor record. Attach the signed W-9 to the vendor.",
    whyItMatters:
      'It runs both ways for a contractor: collect one from every sub before paying them, and give updated ones to the companies that pay you when your classification changes — for example after an S election.',
    subjects: ['tax', 'bookkeeping'],
    stages: ['award', 'mobilize'],
    seeAlso: ['s-corporation']
  }
];

/** The base terms above, plus every term a lesson file adds. */
export const glossary = [...baseTerms, ...lessonTerms];
