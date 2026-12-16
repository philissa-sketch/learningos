// Sources checked (2026-12-16) — exam law: IRC, forms and publications as amended
// through Dec 31, 2025; questions relate to calendar year 2025 unless stated.
//   PSI SEE Candidate Information Bulletin (rev. Oct 9, 2026): https://test-takers.psigov.us/api/content/bulletin/12238
//   Instructions for Form 1120-S (2025): https://www.irs.gov/instructions/i1120s
//   Instructions for Form 2553: https://www.irs.gov/instructions/i2553
//   Instructions for Form 7203 (shareholder stock and debt basis): https://www.irs.gov/instructions/i7203
//   Shareholder's Instructions for Schedule K-1 (Form 1120-S): https://www.irs.gov/instructions/i1120ssk
//   Pub 4681 (canceled debt; S corp exclusions at corporate level): https://www.irs.gov/publications/p4681
//   Pub 15-B (2% shareholder fringe benefits): https://www.irs.gov/publications/p15b
// Rules here are statutory (IRC §§1361–1379) and unchanged for 2025.
// Every figure in a scenario is made up. No real names.

export const lesson = {
  id: 'ea2-s-corps',
  title: 'EA Part 2: S corporations',
  subject: 'tax',
  part: 'ea2',
  stage: 'file',
  order: 4,
  summary:
    'Review notes and exam-style questions on who can be an S corporation shareholder, the Form 2553 election and late-election relief, separately stated items, stock and debt basis, distributions, revocation and termination, debt cancellation, and 2% shareholder fringe benefits.',
  terms: ['s-corporation', 'form-2553', 'form-1120-s', 'schedule-k-1', 'shareholder-basis', 'shareholder-distribution', 'reasonable-compensation'],
  sections: [
    {
      heading: 'Qualifying and electing',
      text:
        "- Domestic corporation (or eligible entity), not an ineligible corporation (e.g., certain banks, insurance companies).\n- No more than 100 shareholders; members of a family (and their estates) count as one.\n- Eligible shareholders: U.S. citizen or resident individuals, estates, certain trusts (grantor, QSST, ESBT, testamentary for 2 years), and certain exempt organizations (e.g., 501(c)(3)). Not partnerships, corporations, or nonresident aliens.\n- One class of stock — differences in voting rights alone are allowed.\n- Form 2553: any time in the prior year, or no later than 2 months and 15 days after the start of the year the election is to take effect. All shareholders must consent.\n- Late election relief (Rev. Proc. 2013-30): generally within 3 years and 75 days of the intended effective date, with reasonable cause."
    },
    {
      heading: 'Income, items and basis',
      text:
        "- Form 1120-S; due the 15th day of the 3rd month. Items pass through on Schedule K-1 by per-share, per-day allocation.\n- Separately stated items include §179 deduction, charitable contributions, capital gains and losses, §1231 gains and losses, investment interest, and credits.\n- An S corporation's ordinary income is not self-employment income to shareholders — which is why reasonable wages are required for shareholder-employees.\n- Stock basis order each year: (1) increase for income items, (2) decrease for distributions, (3) decrease for nondeductible, noncapital expenses, (4) decrease for losses and deductions.\n- Losses are allowed up to stock basis plus debt basis. Debt basis comes only from loans the shareholder personally makes to the corporation — not from guaranteeing a bank loan.\n- Repaying a loan whose basis was reduced by losses creates gain to the shareholder. Form 7203 reports basis."
    },
    {
      heading: 'Distributions',
      text:
        "- No accumulated E&P: distributions are tax-free up to stock basis; any excess is capital gain.\n- With accumulated E&P (from C corporation years): first from AAA (tax-free to basis), then a dividend from E&P, then return of remaining basis, then gain.\n- Distributing appreciated property triggers gain at the corporate level that passes through to shareholders."
    },
    {
      heading: 'Revocation, termination and other rules',
      text:
        "- Revocation: consent of shareholders holding more than 50% of the shares (voting and nonvoting). If made by the 15th day of the 3rd month, effective the first day of that year; otherwise the next year — or a prospective date specified.\n- Termination: ceasing to qualify (effective that day), or passive investment income over 25% of gross receipts for 3 consecutive years while it has accumulated C-corporation E&P (effective the next year).\n- After revocation or termination, generally no new election for 5 years without IRS consent. Inadvertent termination relief is available.\n- Built-in gains tax: a former C corporation pays 21% on net built-in gains recognized within 5 years after conversion.\n- Canceled debt: exclusions (insolvency, bankruptcy) are applied at the corporate level, not by each shareholder.\n- 2% shareholders are treated like partners for fringe benefits: health insurance paid for them is included in W-2 box 1 wages (not Social Security/Medicare wages if paid under a plan), and the shareholder may take the self-employed health insurance deduction."
    }
  ],
  resources: [
    { label: 'Instructions for Form 1120-S', url: 'https://www.irs.gov/instructions/i1120s' },
    { label: 'Instructions for Form 2553', url: 'https://www.irs.gov/instructions/i2553' },
    { label: 'Instructions for Form 7203', url: 'https://www.irs.gov/instructions/i7203' },
    { label: "Shareholder's Instructions for Schedule K-1 (Form 1120-S)", url: 'https://www.irs.gov/instructions/i1120ssk' },
    { label: 'Pub 4681, Canceled Debts, Foreclosures, Repossessions, and Abandonments', url: 'https://www.irs.gov/publications/p4681' }
  ],
  practice: [
    {
      id: 'ea2-s-corps-p1',
      prompt: 'Which of these shareholders would make a corporation ineligible for S status?',
      correct: 'A partnership',
      explanation: '§1361(b)(1)(B) (Form 2553 instructions): partnerships and corporations are not eligible shareholders.',
      distractors: [
        { text: 'An estate', feedback: 'Estates are eligible shareholders.' },
        { text: 'A grantor trust', feedback: 'Grantor trusts are eligible; the grantor is treated as the shareholder.' },
        { text: 'A U.S. resident who is not a citizen', feedback: 'Resident aliens are eligible; only nonresident aliens are not.' }
      ]
    },
    {
      id: 'ea2-s-corps-p2',
      prompt: 'A calendar-year corporation wants its S election to take effect January 1 of this year. When must Form 2553 be filed?',
      correct: 'No later than 2 months and 15 days after the start of the year (March 15)',
      explanation: '§1362(b) (Form 2553 instructions): file at any time in the prior year or within 2 months and 15 days of the beginning of the year.',
      distractors: [
        { text: 'By the due date of the first Form 1120-S', feedback: 'The election deadline is much earlier; late filing needs relief.' },
        { text: 'By December 31 of the prior year only', feedback: 'It may also be filed early in the year of the election.' },
        { text: 'By April 15', feedback: 'April 15 is not the S election deadline.' }
      ]
    },
    {
      id: 'ea2-s-corps-p3',
      prompt:
        'A shareholder starts the year with $10,000 of stock basis and no debt basis. Her shares of the year\'s items: ordinary loss $12,000; distributions $4,000. What is the result?',
      correct: 'Distribution is tax-free; $6,000 of loss is deductible and $6,000 is suspended',
      explanation: 'Reg. §1.1367-1(f) (Form 7203 instructions): basis is reduced by distributions before losses. $10,000 − $4,000 = $6,000 available for losses.',
      distractors: [
        { text: '$10,000 loss deductible; $4,000 distribution is capital gain', feedback: 'Distributions reduce basis before losses, not after.' },
        { text: '$12,000 loss deductible', feedback: 'Losses are limited to basis.' },
        { text: '$6,000 loss deductible; the other $6,000 is lost forever', feedback: 'Disallowed losses are carried forward indefinitely for that shareholder.' }
      ]
    },
    {
      id: 'ea2-s-corps-p4',
      prompt: 'A shareholder who works in the business receives $70,000 of W-2 wages and a $90,000 K-1 share of ordinary income from an S corporation. Which amount is subject to self-employment tax?',
      correct: 'Neither',
      explanation: 'Wages carry FICA through payroll; an S corporation shareholder\'s share of ordinary income is not net earnings from self-employment (Shareholder\'s Instructions for Schedule K-1).',
      distractors: [
        { text: 'The $90,000 K-1 income', feedback: 'S corporation pass-through income is not SE income — unlike a general partner\'s share.' },
        { text: 'Both', feedback: 'The wages carry FICA, not SE tax, and the K-1 income carries neither.' },
        { text: 'The $70,000 wages', feedback: 'Wages are subject to FICA withholding and the employer match, not SE tax.' }
      ]
    }
  ],
  check: [
    {
      id: 'ea2-s-corps-c1',
      prompt:
        'A shareholder with $0 stock basis personally guarantees a $100,000 bank loan to her S corporation. Her share of the loss is $30,000. How much can she deduct?',
      correct: '$0 — a guarantee does not create debt basis',
      explanation: 'Reg. §1.1366-2(a)(2) (Form 7203 instructions): debt basis arises only from bona fide indebtedness the corporation owes directly to the shareholder. A guarantee creates basis only if she actually pays on it.',
      distractors: [
        { text: '$30,000, because she is liable for the debt', feedback: 'Being liable is not enough; the corporation must owe her.' },
        { text: '$25,000, her per-share portion', feedback: 'Guarantees give no debt basis at all.' },
        { text: '$30,000 if she is a 2% shareholder', feedback: 'Ownership percentage does not create basis.' }
      ]
    },
    {
      id: 'ea2-s-corps-c2',
      prompt: 'What consent is needed to revoke an S election?',
      correct: 'Shareholders holding more than 50% of the outstanding shares, voting and nonvoting',
      explanation: '§1362(d)(1)(B) and Reg. §1.1362-2(a).',
      distractors: [
        { text: 'All shareholders', feedback: 'Unanimous consent is needed to make the election, not to revoke it.' },
        { text: 'Shareholders holding at least two-thirds of voting shares', feedback: 'The test is more than half of all shares, including nonvoting.' },
        { text: 'The board of directors only', feedback: 'Shareholders consent to revocation.' }
      ]
    },
    {
      id: 'ea2-s-corps-c3',
      prompt: 'Which situation terminates an S election because of passive investment income?',
      correct: 'Passive investment income over 25% of gross receipts for 3 consecutive years while it has accumulated C-corporation E&P',
      explanation: '§1362(d)(3). The termination is effective the first day of the following year. A corporation with no accumulated E&P cannot lose its election this way.',
      distractors: [
        { text: 'Passive investment income over 25% of gross receipts in any single year', feedback: 'It takes 3 consecutive years, and accumulated E&P must exist.' },
        { text: 'Passive investment income over 50% of gross receipts for 2 years', feedback: 'The thresholds are 25% and 3 years.' },
        { text: 'Any passive income, if the corporation was never a C corporation', feedback: 'Without accumulated C-corporation E&P, this rule cannot apply.' }
      ]
    },
    {
      id: 'ea2-s-corps-c4',
      prompt: 'An S election terminated when a partnership bought shares. Absent IRS consent, when can the corporation elect S status again?',
      correct: 'For the fifth tax year after the first year the termination was effective',
      explanation: '§1362(g) (Form 2553 instructions): a corporation generally must wait 5 years after a termination or revocation unless the IRS consents.',
      distractors: [
        { text: 'Immediately, once the partnership sells its shares', feedback: 'Fixing the problem does not restart the election; the 5-year wait applies unless inadvertent-termination relief or consent is granted.' },
        { text: 'After 60 months under the check-the-box rules', feedback: 'The 60-month rule is for Form 8832 classification changes.' },
        { text: 'After 3 years and 75 days', feedback: 'That is the window for late-election relief, not re-election.' }
      ]
    },
    {
      id: 'ea2-s-corps-c5',
      prompt:
        'An S corporation with C-corporation history has AAA of $20,000 and accumulated E&P of $15,000. It distributes $30,000 to its sole shareholder (stock basis $40,000). How is it taxed?',
      correct: '$20,000 tax-free from AAA and $10,000 dividend',
      explanation: '§1368(c) (Form 1120-S instructions, Schedule M-2): distributions come first from AAA, then from accumulated E&P as a dividend.',
      distractors: [
        { text: '$30,000 tax-free, because basis exceeds the distribution', feedback: 'With accumulated E&P, the amount beyond AAA is a dividend even if basis is sufficient.' },
        { text: '$15,000 dividend and $15,000 tax-free', feedback: 'AAA is used first, not E&P.' },
        { text: '$30,000 dividend', feedback: 'The AAA portion is not a dividend.' }
      ]
    },
    {
      id: 'ea2-s-corps-c6',
      prompt: 'An insolvent S corporation has $50,000 of debt canceled. Its two shareholders are both solvent. How does the insolvency exclusion apply?',
      correct: 'It is applied at the corporate level, so the canceled debt can be excluded',
      explanation: '§108(d)(7)(A) (Pub 4681): for S corporations, the exclusions are applied at the corporate level; tax attributes are reduced at that level.',
      distractors: [
        { text: 'It is applied at the shareholder level, so it is not available', feedback: 'Shareholder-level application is the partnership rule.' },
        { text: 'S corporations cannot exclude canceled debt', feedback: 'They can, determined at the corporate level.' },
        { text: 'The excluded amount increases the shareholders\' basis', feedback: 'Excluded COD income of an S corporation does not increase shareholder basis (§108(d)(7)(A)).' }
      ]
    },
    {
      id: 'ea2-s-corps-c7',
      prompt: 'An S corporation pays health insurance premiums for a 100% shareholder-employee under a plan. How is this treated?',
      correct: 'Included in W-2 box 1 wages but not Social Security/Medicare wages; she may claim the self-employed health insurance deduction',
      explanation: 'Pub 15-B and Notice 2008-1: 2% shareholders are treated like partners for fringe benefits. The corporation deducts the premiums as wages.',
      distractors: [
        { text: 'A tax-free fringe benefit excluded from her wages', feedback: 'That is the rule for regular employees, not 2% shareholders.' },
        { text: 'A distribution reducing her basis', feedback: 'Paid under a plan, it is treated as wages, not a distribution.' },
        { text: 'Subject to Social Security and Medicare tax', feedback: 'Premiums paid under a plan are excluded from FICA wages for 2% shareholders.' }
      ]
    },
    {
      id: 'ea2-s-corps-c8',
      prompt: 'Which feature would violate the one-class-of-stock rule?',
      correct: 'Some shares have a right to larger distributions per share than others',
      explanation: 'Reg. §1.1361-1(l): all outstanding shares must have identical rights to distribution and liquidation proceeds. Voting differences are disregarded.',
      distractors: [
        { text: 'Some shares are voting and others nonvoting', feedback: 'Differences in voting rights alone are allowed.' },
        { text: 'Shares are held by members of the same family', feedback: 'Family ownership is irrelevant to the class-of-stock rule.' },
        { text: 'A buy-sell agreement at book value', feedback: 'Ordinary buy-sell agreements are generally disregarded under the regulations.' }
      ]
    },
    {
      id: 'ea2-s-corps-c9',
      prompt: 'A C corporation elected S status and, 3 years later, sells land it owned at conversion for a gain. Part of the gain existed on the conversion date. What applies?',
      correct: 'Built-in gains tax at the corporate level on the built-in portion',
      explanation: '§1374 (Form 1120-S instructions, Schedule D): net recognized built-in gain within the 5-year recognition period is taxed to the corporation at 21%, and the gain also passes through to shareholders (reduced by the tax).',
      distractors: [
        { text: 'No tax at the corporate level; S corporations never pay income tax', feedback: 'Built-in gains tax and excess net passive income tax are exceptions.' },
        { text: 'Accumulated earnings tax', feedback: 'The AET does not apply to S corporations.' },
        { text: 'Built-in gains tax, but only if the sale is within 10 years', feedback: 'The recognition period is 5 years.' }
      ]
    },
    {
      id: 'ea2-s-corps-c10',
      prompt: 'A corporation intended to be an S corporation from its first day but never filed Form 2553. Twenty months have passed. What is the usual path?',
      correct: 'Request late-election relief under Rev. Proc. 2013-30 with reasonable cause',
      explanation: 'Form 2553 instructions: relief is generally available within 3 years and 75 days of the intended effective date, by filing Form 2553 with the required statements.',
      distractors: [
        { text: 'Nothing can be done; it must wait 5 years', feedback: 'The 5-year wait follows a termination or revocation, not a missed election.' },
        { text: 'File Form 8832 retroactively', feedback: 'Form 8832 does not make an S election.' },
        { text: 'File Form 1120-S and the election is automatic', feedback: 'Filing 1120-S without an election does not make the corporation an S corporation.' }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
