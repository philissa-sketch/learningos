// Sources checked (2026-12-16) — exam law: IRC, forms and publications as amended
// through Dec 31, 2025; questions relate to calendar year 2025 unless stated.
//   PSI SEE Candidate Information Bulletin (rev. Oct 9, 2026): https://test-takers.psigov.us/api/content/bulletin/12238
//   Pub 538 (accounting periods; partnership required year, §444): https://www.irs.gov/publications/p538
//   Form 8832 instructions (entity classification): https://www.irs.gov/instructions/i8832
//   Pub 1635 (understanding your EIN): https://www.irs.gov/pub/irs-pdf/p1635.pdf
//   Form 1099-NEC/MISC instructions (2026 rev. notes the $2,000 threshold applies after 2025;
//     $600 applied to 2025 payments): https://www.irs.gov/instructions/i1099mec
//   General Instructions for Information Returns (2025: 1099-NEC due Feb 2, 2026): https://www.irs.gov/instructions/i1099gi
//   Pub 334 (2025) Tax Guide for Small Business: https://www.irs.gov/publications/p334
// Every figure in a scenario is made up. No real names.

export const lesson = {
  id: 'ea2-entities',
  title: 'EA Part 2: Business entities, classification and reporting basics',
  subject: 'tax',
  part: 'ea2',
  stage: 'file',
  order: 1,
  summary:
    'Review notes and exam-style questions on choosing and classifying an entity (default rules, Form 8832, qualified joint ventures), when a new EIN is needed, required tax years, basic information returns, and the hobby-versus-business test.',
  terms: ['s-corporation', 'form-2553', 'form-w-9'],
  sections: [
    {
      heading: 'Entity classification (check-the-box)',
      text:
        "- Default for an eligible domestic entity (e.g., LLC): one owner = disregarded entity (Schedule C/E/F if the owner is an individual); two or more owners = partnership.\n- A state-law corporation is always a corporation; it cannot elect to be a partnership.\n- Form 8832 elects to be taxed as an association (corporation) or changes classification. Effective date can be up to 75 days before or 12 months after filing. After a change, generally no new change for 60 months.\n- An LLC that files a timely Form 2553 is treated as having also elected corporate status — no separate 8832 needed.\n- Qualified joint venture: only two spouses, both materially participate, file jointly, and the business is not held in a state-law entity. Each spouse files a Schedule C and Schedule SE for their share instead of a Form 1065."
    },
    {
      heading: 'EINs and tax years',
      text:
        "- New EIN needed when the ownership or structure changes: a sole proprietor incorporates or takes a partner; a partnership incorporates; a new corporation is formed. A name or address change alone does not need a new EIN.\n- Partnership required year: majority-interest year (partners owning more than 50%), else the principal partners' (5% or more) common year, else least aggregate deferral.\n- S corporations and personal service corporations: calendar year unless a business purpose (natural business year) is shown or a §444 election (Form 8716) is made; §444 deferral is limited to 3 months.\n- A sole proprietor's business uses the owner's tax year."
    },
    {
      heading: 'Basic information reporting',
      text:
        "- Form W-4: employee gives it to the employer; the employer keeps it (it is not filed with the IRS unless requested).\n- Form W-2: to employees and to SSA by January 31.\n- Form 1099-NEC: nonemployee compensation of $600 or more paid in 2025 (P.L. 119-21 raised the threshold to $2,000 for payments after 2025). Due to the IRS and recipient by January 31 (Feb 2, 2026 for 2025 forms, because Jan 31 fell on a Saturday).\n- Payments to corporations are generally exempt from 1099-NEC/MISC — but attorneys' fees are reportable even if the firm is a corporation.\n- Get a Form W-9 before paying a contractor; no TIN means backup withholding (24%)."
    },
    {
      heading: 'Hobby or business (IRC §183)',
      text:
        "- Factors: businesslike manner, expertise, time and effort, expectation that assets appreciate, history of income/losses, profits, financial status, elements of personal pleasure.\n- Presumption of profit motive: profit in 3 of 5 consecutive years (2 of 7 for horse breeding, training, showing or racing). Form 5213 can postpone the determination.\n- Hobby income is taxable; hobby expenses are not deductible (miscellaneous itemized deductions are suspended for 2018–2025, and P.L. 119-21 made that permanent)."
    }
  ],
  resources: [
    { label: 'Pub 334, Tax Guide for Small Business', url: 'https://www.irs.gov/publications/p334' },
    { label: 'Instructions for Form 8832, Entity Classification Election', url: 'https://www.irs.gov/instructions/i8832' },
    { label: 'Pub 538, Accounting Periods and Methods', url: 'https://www.irs.gov/publications/p538' },
    { label: 'Pub 1635, Understanding Your EIN', url: 'https://www.irs.gov/pub/irs-pdf/p1635.pdf' },
    { label: 'General Instructions for Certain Information Returns', url: 'https://www.irs.gov/instructions/i1099gi' },
    { label: 'Instructions for Forms 1099-MISC and 1099-NEC', url: 'https://www.irs.gov/instructions/i1099mec' },
    { label: "Video (Tom Norton, EA Tax Training, free; 2026 series = 2025 law, so check any dollar amounts): Part 2, video 1: entities, start-up, W-2/1099, employee or contractor", url: "https://www.youtube.com/watch?v=n13KQOFqfT8" }
  ],
  practice: [
    {
      id: 'ea2-entities-p1',
      prompt: 'A domestic LLC with two members files no election. How is it classified for federal tax purposes?',
      correct: 'As a partnership',
      explanation:
        'Under the check-the-box regulations (Reg. §301.7701-3; Form 8832 instructions), an eligible entity with two or more members defaults to partnership status.',
      distractors: [
        { text: 'As a disregarded entity', feedback: 'Disregarded status is the default only for a single-owner entity.' },
        { text: 'As a C corporation', feedback: 'An LLC is taxed as a corporation only if it elects to be (Form 8832 or Form 2553).' },
        { text: 'As an S corporation', feedback: 'S status always requires an election on Form 2553; it is never a default.' }
      ]
    },
    {
      id: 'ea2-entities-p2',
      prompt: 'Which change requires a sole proprietor to get a new EIN?',
      correct: 'Incorporating the business',
      explanation:
        'Pub 1635: a sole proprietor needs a new EIN when the business incorporates or takes in partners. The corporation is a new taxpayer.',
      distractors: [
        { text: 'Changing the business name', feedback: 'A name change alone does not require a new EIN; the IRS is notified instead.' },
        { text: 'Moving the business to another state', feedback: 'A change of location does not require a new EIN.' },
        { text: 'Opening a second store under the same ownership', feedback: 'Additional locations of the same sole proprietorship use the same EIN.' }
      ]
    },
    {
      id: 'ea2-entities-p3',
      prompt:
        'A drywall subcontractor (a sole proprietor) paid an unincorporated painter $1,800 for work in 2025. What information return is required?',
      correct: 'Form 1099-NEC, because the payment was $600 or more',
      explanation:
        'For payments made in 2025 the 1099-NEC threshold was $600 (1099-NEC/MISC instructions). P.L. 119-21 raised it to $2,000 only for payments made after December 31, 2025.',
      distractors: [
        { text: 'Form 1099-MISC, box 3', feedback: 'Nonemployee compensation for services goes on Form 1099-NEC, not 1099-MISC.' },
        { text: 'None, because the threshold is $2,000', feedback: 'The $2,000 threshold applies to payments made after 2025. The exam year is 2025, when it was $600.' },
        { text: 'Form W-2, because the painter worked on the job site', feedback: 'Working on a site does not make someone an employee. Classification depends on control, not location.' }
      ]
    },
    {
      id: 'ea2-entities-p4',
      prompt: 'Under IRC §183, an activity (other than horses) is presumed to be engaged in for profit if it shows a profit in…',
      correct: '3 or more of 5 consecutive tax years',
      explanation: '§183(d): 3 of 5 consecutive years; for horse breeding, training, showing or racing, 2 of 7.',
      distractors: [
        { text: '2 or more of 5 consecutive tax years', feedback: 'Two years is part of the horse rule (2 of 7), not the general rule.' },
        { text: '2 or more of 7 consecutive tax years', feedback: 'That presumption applies only to horse activities.' },
        { text: 'The first year of the activity', feedback: 'No single year creates the presumption; it looks at a 5-year window.' }
      ]
    },
    {
      type: 'written',
      id: "ea2-entities-hands-on",
      prompt: "Hands-on: fill in Schedule SE for this client, line by line, before reading the model answer.",
      scenario: "Made-up client: Dana runs a one-person painting business as a single-member LLC (no elections). 2026 Schedule C: gross receipts $96,000; supplies $14,000; truck (actual expenses, 90% business) $6,000; insurance $2,400; contract labor $3,600 paid to one unincorporated helper. Dana also has a W-2 job: $20,000 of Social Security wages. Questions: (1) Schedule C net profit. (2) Schedule SE line 4a (92.35%). (3) SE tax (Social Security wage base $184,500). (4) The deduction for half of SE tax and where it goes. (5) Does Dana file a 1099-NEC for the helper, and by when?",
      modelAnswer: "(1) Net profit = $96,000 - $14,000 - $6,000 - $2,400 - $3,600 = $70,000.\n(2) Line 4a = $70,000 x 0.9235 = $64,645.\n(3) Wages plus SE earnings ($84,645) are under $184,500, so the full 12.4% applies: $64,645 x 15.3% = $9,890.69, about $9,891.\n(4) Half, $4,945, is an adjustment on Schedule 1 (Form 1040). It does not reduce Schedule C profit.\n(5) Yes. $3,600 is at least the $2,000 threshold for 2026 payments, so a 1099-NEC is due to the IRS and the helper by Jan 31, 2027. Get a W-9 before the first payment.",
      keyPoints: [
        "Net profit $70,000",
        "Multiplied by 92.35% to get $64,645",
        "SE tax about $9,891 at 15.3%, since total earnings are under the wage base",
        "Half of SE tax goes on Schedule 1 as an adjustment",
        "1099-NEC is required ($3,600 is at least $2,000), due Jan 31"
      ]
    }
  ],
  check: [
    {
      id: 'ea2-entities-c1',
      prompt:
        'A married couple jointly owns and runs a framing business, both materially participate, and they file jointly. The business is not held in an LLC. What can they elect?',
      correct: 'To be a qualified joint venture, each filing a Schedule C and Schedule SE',
      explanation:
        'IRC §761(f): spouses who are the only members, both materially participate and file jointly may elect QJV status and report as two sole proprietorships instead of filing Form 1065.',
      distractors: [
        { text: 'To file one Schedule C in one spouse\'s name only', feedback: 'A QJV splits income between both spouses, each with their own Schedule C and SE, so both get Social Security credit.' },
        { text: 'To be an S corporation without filing Form 2553', feedback: 'S status always requires Form 2553 and a corporation or eligible entity.' },
        { text: 'Nothing; a business owned by two people must file Form 1065', feedback: 'The QJV election is the exception to that rule for qualifying spouses.' }
      ]
    },
    {
      id: 'ea2-entities-c2',
      prompt: 'A single-member LLC wants to be taxed as an S corporation starting this year. What must it file?',
      correct: 'A timely Form 2553; it is then treated as having elected corporate status as well',
      explanation:
        'Form 8832 instructions: an eligible entity that timely files Form 2553 is deemed to have elected to be classified as an association, so a separate Form 8832 is not required.',
      distractors: [
        { text: 'Form 8832 only', feedback: 'Form 8832 alone makes it a C corporation. S status requires Form 2553.' },
        { text: 'Form 8832 first, then wait 60 months before Form 2553', feedback: 'The 60-month limit is on changing classification again, not on making an S election.' },
        { text: 'Nothing; single-member LLCs are S corporations by default', feedback: 'The default for a single-member LLC is disregarded entity.' }
      ]
    },
    {
      id: 'ea2-entities-c3',
      prompt: 'An LLC changed its classification by filing Form 8832. Generally, how long before it can change classification again?',
      correct: '60 months',
      explanation: 'Reg. §301.7701-3(c)(1)(iv) and the Form 8832 instructions: after an election changes classification, another change generally cannot be made for 60 months.',
      distractors: [
        { text: '12 months', feedback: 'Twelve months is how far after filing an election can be made effective, not the waiting period.' },
        { text: '75 days', feedback: 'Seventy-five days is how far back an election can be made effective.' },
        { text: 'There is no limit', feedback: 'There is a 60-month limitation, with limited exceptions.' }
      ]
    },
    {
      id: 'ea2-entities-c4',
      prompt:
        'A partnership has three partners: Partner A (40%, calendar year), Partner B (35%, June 30 fiscal year), Partner C (25%, calendar year). What is the required tax year?',
      correct: 'Calendar year, the majority-interest tax year',
      explanation:
        'Pub 538 / §706(b): partners A and C share the calendar year and together hold 65%, more than 50%, so the majority-interest rule makes the calendar year the required year.',
      distractors: [
        { text: 'June 30, because B is the largest single non-calendar partner', feedback: 'The test is the year shared by partners holding more than 50% together, not the largest non-calendar partner.' },
        { text: 'Whichever year results in the least aggregate deferral', feedback: 'Least aggregate deferral is the third test, used only when the first two do not apply.' },
        { text: 'Any year the partnership chooses on its first return', feedback: 'Partnerships must use a required year unless a business purpose or §444 election applies.' }
      ]
    },
    {
      id: 'ea2-entities-c5',
      prompt: 'An S corporation wants a September 30 fiscal year without proving a business purpose. What allows it?',
      correct: 'A §444 election on Form 8716, since the deferral is 3 months',
      explanation:
        'Pub 538: a §444 election allows a year other than the required year if the deferral period is no more than 3 months. September 30 defers 3 months from December 31. The S corporation must make required payments (Form 8752).',
      distractors: [
        { text: 'Filing Form 2553 with the year checked; no other rule applies', feedback: 'Form 2553 is where the year is requested, but the year still must be the required year, a business-purpose year, or a §444 year.' },
        { text: 'Nothing; S corporations may choose any fiscal year', feedback: 'S corporations generally must use a calendar year (§1378).' },
        { text: 'A §444 election, which allows up to 6 months of deferral', feedback: 'The §444 deferral period is limited to 3 months.' }
      ]
    },
    {
      id: 'ea2-entities-c6',
      prompt: 'Which payment made in 2025 generally requires a Form 1099-NEC even though the payee is a corporation?',
      correct: '$4,000 of legal fees paid to a law firm organized as a corporation',
      explanation:
        'Form 1099-NEC/MISC instructions: the corporate exemption does not apply to payments for legal services; attorneys\' fees of $600 or more (2025) are reportable.',
      distractors: [
        { text: '$4,000 paid to an S corporation for equipment repair', feedback: 'Payments to corporations (including S corporations) for services are generally exempt.' },
        { text: '$4,000 paid to a C corporation for engineering', feedback: 'Engineering services by a corporation fall under the general corporate exemption.' },
        { text: '$4,000 paid to a corporation for merchandise', feedback: 'Payments for merchandise are not reportable, and the payee is a corporation anyway.' }
      ]
    },
    {
      id: 'ea2-entities-c7',
      prompt: 'Which statement about Form W-4 is correct?',
      correct: 'The employer keeps it and uses it to figure federal income tax withholding',
      explanation: 'Pub 15: employees give Form W-4 to the employer; the employer keeps it on file and does not send it to the IRS unless asked.',
      distractors: [
        { text: 'The employer files it with the IRS each quarter with Form 941', feedback: 'Form 941 reports wages and taxes; W-4s are not attached.' },
        { text: 'It is due to the SSA by January 31', feedback: 'That deadline is for Form W-2 (Copy A) and W-3.' },
        { text: 'It must be completed by independent contractors', feedback: 'Contractors give a Form W-9, not a W-4.' }
      ]
    },
    {
      id: 'ea2-entities-c8',
      prompt:
        'A taxpayer\'s weekend furniture-restoring activity is determined to be a hobby for 2025. It had $6,000 of income and $9,000 of expenses. How is it reported?',
      correct: '$6,000 of income is reported; none of the expenses are deductible',
      explanation:
        'Hobby income is includible (§61). Hobby expenses were miscellaneous itemized deductions, suspended for 2018–2025 by §67(g) (made permanent by P.L. 119-21). Pub 334 / Pub 525.',
      distractors: [
        { text: 'A $3,000 loss on Schedule C', feedback: 'A hobby is not a trade or business, so no Schedule C loss.' },
        { text: 'Nothing, because the expenses exceed the income', feedback: 'The income is still taxable; the expenses cannot offset it.' },
        { text: '$6,000 income and $6,000 of expenses as an itemized deduction', feedback: 'That limited deduction existed before 2018; it is suspended for 2025.' }
      ]
    },
    {
      id: 'ea2-entities-c9',
      prompt: 'Which entity cannot elect under the check-the-box rules to be taxed as a partnership?',
      correct: 'A corporation organized under state law',
      explanation: 'Reg. §301.7701-2(b): entities incorporated under state law are per se corporations and are not eligible entities.',
      distractors: [
        { text: 'A two-member LLC', feedback: 'A two-member LLC is a partnership by default.' },
        { text: 'A three-member LLC that previously elected corporate status', feedback: 'It is an eligible entity, so after the 60-month limit it can elect back to partnership classification.' },
        { text: 'A limited partnership', feedback: 'A state-law partnership is an eligible entity; partnership is its default.' }
      ]
    },
    {
      id: 'ea2-entities-c10',
      prompt: 'A contractor will not give a W-9 to a business that pays him for services. What must the payer do?',
      correct: 'Begin backup withholding at 24% on reportable payments',
      explanation: 'IRC §3406 and the General Instructions for Information Returns: when a payee fails to furnish a TIN, the payer backup-withholds 24% and reports it on Form 945.',
      distractors: [
        { text: 'Withhold Social Security and Medicare as if he were an employee', feedback: 'A missing TIN does not change worker status; backup withholding applies, not FICA.' },
        { text: 'Stop filing Form 1099-NEC for him', feedback: 'The 1099-NEC is still required, showing the backup withholding.' },
        { text: 'Withhold 10%', feedback: 'The backup withholding rate is 24%.' }
      ]
    }
  ],
  // Extra exam-style questions (Dec 28, 2026), written for 2026 law. Used by the weekly
  // mixed review and the practice exam, not the lesson. taxYear marks a figure that
  // changes by year: recheck those in April against the PSI bulletin and IRS forms.
  bank: [
    {
      id: "ea2-entities-b1",
      prompt: "A sole proprietor's Schedule C shows a $60,000 net profit and no other earnings. On what amount is self-employment tax figured?",
      correct: "$55,410 (92.35% of the net profit)",
      explanation: "Schedule SE: net earnings from self-employment are 92.35% of net profit, which stands in for the employer half of the tax. $60,000 x 0.9235 = $55,410.",
      distractors: [
        { text: "$60,000", feedback: "SE tax is not figured on the full profit; the 92.35% factor applies first." },
        { text: "$60,000 minus the deduction for half of SE tax", feedback: "Half of SE tax is an adjustment on Form 1040, not a reduction in net earnings on Schedule SE." },
        { text: "Only the amount above $400", feedback: "$400 is the filing floor: below it no SE tax is owed. Above it, all net earnings count." }
      ]
    },
    {
      id: "ea2-entities-b2",
      prompt: "An LLC owned by one individual has never filed Form 8832 or Form 2553. How is it taxed by default?",
      correct: "As a disregarded entity: its income goes on the owner's Schedule C (or E or F)",
      explanation: "Reg. 301.7701-3: a domestic eligible entity with one owner is disregarded by default.",
      distractors: [
        { text: "As a partnership", feedback: "A partnership needs two or more owners." },
        { text: "As a C corporation", feedback: "An LLC is a corporation only if it elects to be." },
        { text: "As an S corporation", feedback: "S status needs a Form 2553 election." }
      ]
    },
    {
      id: "ea2-entities-b3",
      prompt: "A two-member LLC elected on Form 8832 to be taxed as a corporation. Without IRS permission, how long must it generally wait before changing its classification again?",
      correct: "60 months",
      explanation: "Form 8832 instructions: after a change of classification by election, another election generally cannot be made for 60 months, unless the IRS allows it (or it is a newly formed entity's first election).",
      distractors: [
        { text: "12 months", feedback: "The waiting period is longer: 60 months." },
        { text: "36 months", feedback: "The waiting period is 60 months." },
        { text: "There is no waiting period", feedback: "A 60-month limit applies to elective changes." }
      ]
    },
    {
      id: "ea2-entities-b4",
      prompt: "A newly formed LLC wants to be taxed as an S corporation from its first day. Which filing does it need?",
      correct: "Form 2553 alone; a timely S election also treats it as electing to be a corporation",
      explanation: "Reg. 301.7701-3(c)(1)(v)(C): an eligible entity that makes a timely S election is deemed to have elected corporate classification, so Form 8832 is not also required.",
      distractors: [
        { text: "Form 8832 first, then Form 2553 the next year", feedback: "No separate Form 8832 is needed, and waiting would miss the first year." },
        { text: "It must reincorporate under state law as a corporation", feedback: "An LLC can be taxed as an S corporation without changing its state-law form." },
        { text: "It cannot; only state-law corporations can be S corporations", feedback: "Eligible entities that elect corporate status can also elect S status." }
      ]
    },
    {
      id: "ea2-entities-b5",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "In 2026, a business pays an unincorporated contractor $1,800 for services, in cash and by check. Must it file Form 1099-NEC?",
      correct: "No. For payments made after 2025, the 1099-NEC threshold is $2,000",
      explanation: "The 2025 tax law raised the Form 1099-NEC and 1099-MISC reporting threshold from $600 to $2,000 for payments made after Dec 31, 2025 (indexed for inflation after 2026). Check the 2026 Form 1099-NEC instructions before you sit.",
      distractors: [
        { text: "Yes, because it is $600 or more", feedback: "$600 was the threshold through 2025." },
        { text: "Yes, because part was paid by check", feedback: "The method of payment does not change the threshold (card and app payments go on 1099-K instead)." },
        { text: "Only if the contractor asks for one", feedback: "Filing is required at the threshold whether or not the payee asks." }
      ]
    },
    {
      id: "ea2-entities-b6",
      prompt: "When are Form 1099-NEC copies due to the IRS and to the contractor?",
      correct: "January 31 for both, whether filed on paper or electronically",
      explanation: "Form 1099-NEC instructions: copies A and B are both due January 31 (next business day if it falls on a weekend). There is no later electronic date for this form.",
      distractors: [
        { text: "February 28 to the IRS on paper", feedback: "That is the paper date for most other information returns, not 1099-NEC." },
        { text: "March 31 if filed electronically", feedback: "That is the e-file date for most other information returns, not 1099-NEC." },
        { text: "April 15 with the payer's own return", feedback: "Information returns have their own due dates." }
      ]
    },
    {
      id: "ea2-entities-b7",
      prompt: "Under the common-law rules, which fact points most strongly to a worker being an employee?",
      correct: "The business tells the worker how, when and where to do the work and trains them in its methods",
      explanation: "Pub 15-A: behavioral control (instructions and training) is the strongest sign of an employee relationship.",
      distractors: [
        { text: "The worker has a business license and their own tools", feedback: "These point toward an independent contractor." },
        { text: "The worker sends an invoice for each project", feedback: "Invoicing by the project points toward a contractor." },
        { text: "The worker can make a profit or suffer a loss on the job", feedback: "Opportunity for profit or loss is a sign of a contractor." }
      ]
    },
    {
      id: "ea2-entities-b8",
      prompt: "What is Form SS-8 used for?",
      correct: "To ask the IRS to determine whether a worker is an employee or an independent contractor",
      explanation: "Form SS-8 lets a business or worker request a determination of worker status for federal employment tax and withholding.",
      distractors: [
        { text: "To report backup withholding", feedback: "Backup withholding is reported on Form 945." },
        { text: "To apply for an employer identification number", feedback: "That is Form SS-4." },
        { text: "To elect S corporation status", feedback: "That is Form 2553." }
      ]
    },
    {
      id: "ea2-entities-b9",
      prompt: "Two owners want a pass-through business. One owner is a nonresident alien. Which tax status is NOT available to them?",
      correct: "S corporation",
      explanation: "\u00a71361(b)(1)(C): a nonresident alien cannot be an S corporation shareholder. A partnership or LLC taxed as a partnership can have foreign partners (with withholding rules).",
      distractors: [
        { text: "An LLC taxed as a partnership", feedback: "Partnerships can have nonresident alien partners." },
        { text: "A general partnership", feedback: "Partnerships can have nonresident alien partners." },
        { text: "A limited liability partnership", feedback: "Partnerships can have nonresident alien partners." }
      ]
    },
    {
      id: "ea2-entities-b10",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "For 2026, the Social Security part of self-employment tax (12.4%) applies to net earnings up to what amount?",
      correct: "$184,500",
      explanation: "The 2026 Social Security wage base is $184,500 (SSA, Oct 2025). Wages subject to Social Security reduce the room left for self-employment earnings. The Medicare part (2.9%) has no cap.",
      distractors: [
        { text: "$176,100", feedback: "That was the 2025 wage base." },
        { text: "$168,600", feedback: "That was the 2024 wage base." },
        { text: "There is no cap", feedback: "Only the Medicare part is uncapped." }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
