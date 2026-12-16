// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://sam.gov/content/entity-registration  (free; renew every 365 days; UEI)
//   https://www.sba.gov/federal-contracting/contracting-guide/size-standards
//     (receipts averaged over latest 5 completed fiscal years; employees over 24 months; affiliates count)
//   https://www.sba.gov/federal-contracting/contracting-assistance-programs/8a-business-development-program
//     (51% owned by socially and economically disadvantaged citizens; net worth $850K or less,
//      AGI $400K or less, total assets $6.5M or less; 9 years; once per lifetime)
//   (same page) WOSB 51% women-owned and controlled; EDWOSB same $850K / $400K (3-yr avg) / $6.5M limits;
//      retirement accounts excluded from net worth
//   https://www.sba.gov/federal-contracting/contracting-assistance-programs/hubzone-program
//     (principal office in a HUBZone; 35% of employees live in one; recertify every 3 years; 3% goal)
//   https://www.sba.gov/federal-contracting/contracting-assistance-programs/veteran-contracting-assistance-programs
//     (VetCert at SBA since Jan 1, 2023; self-certification grace period ended Dec 22, 2024; 5% SDVOSB goal)
//   https://www.acquisition.gov/far/19.702  (subcontracting plan: over $900,000, $2 million for construction;
//     small businesses exempt — figures as published on the date checked)

export const lesson = {
  id: 'l3-sam-and-certifications',
  title: 'Getting in: SAM.gov, size standards and small-business certifications',
  subject: 'bookkeeping',
  part: 'l3',
  stage: 'bid',
  order: 1,
  summary:
    "What a subcontractor needs to be found and counted on federal work — a SAM registration, a Unique Entity ID, the right NAICS codes — and what each small-business program asks of the books: revenue for size, ownership, and personal net worth and income limits for 8(a) and EDWOSB. Why primes go looking for certified subs.",
  terms: [
    'sam-registration',
    'unique-entity-id',
    'naics-code',
    'size-standard',
    'set-aside',
    'subcontracting-plan',
    '8a-program',
    'hubzone',
    'wosb-edwosb',
    'sdvosb-vosb'
  ],
  sections: [
    {
      heading: 'SAM.gov: the front door, and it is free',
      text:
        "The System for Award Management (SAM.gov) is where a business registers to do business with the federal government. Registering gives the business a Unique Entity ID (UEI), a 12-character identifier that replaced the old DUNS number. A prime contractor will often ask a sub for its UEI, and many primes check SAM before they sign a subcontract.\n\nTwo things to tell every client:\n• Registration is free. SAM.gov charges nothing to get a UEI, register or renew. Companies that send official-looking letters offering to \"register\" or \"renew\" for a fee are third parties, not the government.\n• A registration must be renewed every 365 days to stay active. Put the expiration date on your client calendar and start the renewal well ahead — activation can take a couple of weeks or more.\n\nA UEI on its own (without a full registration) is not enough to bid as a prime. For a sub that only works under primes, ask the prime what it requires; many want a full, active registration anyway."
    },
    {
      heading: 'What the bookkeeper supplies to SAM',
      text:
        "The registration asks for facts that must match other records exactly:\n• Legal business name and EIN exactly as on IRS records (the address is checked separately) — a mismatch with IRS records is a common reason registrations stall.\n• The EIN (TIN) and the business's banking details for electronic payment.\n• NAICS codes the business works in, and its size and ownership answers (the representations and certifications).\n\nKeep a one-page \"registration sheet\" for each client: legal name as on the IRS letter, EIN, UEI, registration expiration date, NAICS codes claimed, and who holds the login. The business owner should hold the login; do not keep their password."
    },
    {
      heading: 'NAICS codes and size standards — where revenue matters',
      text:
        "A NAICS code describes a line of work (for example, a specialty trade such as electrical or concrete work, or general building construction). The SBA sets a size standard for each code. For construction codes the standard is in dollars of average annual receipts; for some other industries it is employees.\n\nHow SBA measures receipts for federal contracting, as published when checked:\n• Average annual receipts over the latest five completed fiscal years.\n• Receipts means total income plus cost of goods sold — from the tax return, not from a dashboard.\n• Receipts of affiliates are added in. Affiliation turns on control, which can exist at 50% ownership or through contracts and common management.\n\nThis is where clean books matter: the size answer comes from filed returns, and an owner with a second company may have an affiliate to count. Look up the current dollar figure for each code in SBA's table of size standards — they are adjusted from time to time, so never quote one from memory."
    },
    {
      heading: 'The programs, and what each asks of the numbers',
      text:
        "• Small business: under the size standard for the NAICS code. Self-represented in SAM for most purposes.\n• 8(a) Business Development: at least 51% owned and controlled by U.S. citizens who are socially and economically disadvantaged. Economic limits on the owner, as published when checked: personal net worth of $850,000 or less, adjusted gross income of $400,000 or less, total assets of $6.5 million or less. Nine years at most, once per lifetime.\n• HUBZone: principal office in a HUBZone and at least 35% of employees living in one. Payroll records and employee addresses are the evidence. Recertify every three years.\n• WOSB / EDWOSB: at least 51% owned and controlled by women who run the business. EDWOSB adds the same kind of personal limits as 8(a) (net worth under $850,000, AGI averaged over three years of $400,000 or less, assets of $6.5 million or less). Retirement accounts are left out of net worth.\n• VOSB / SDVOSB: at least 51% owned and controlled by veterans (service-disabled veterans for SDVOSB). Certified by SBA through VetCert since January 1, 2023; the grace period for self-certification ended December 22, 2024 for subcontracting and goaling purposes.\n\nThe owner's personal figures come from the owner's personal return and personal financial statement, not the company books. You can help assemble them; SBA decides eligibility. Program rules and limits change — check the SBA page before relying on any figure."
    },
    {
      heading: 'Why primes want certified subs',
      text:
        "Federal agencies have goals for how much contract money reaches small businesses, including 3% for HUBZone firms and 5% for SDVOSBs as stated by SBA. Large primes help agencies meet those goals.\n\nOn a federal contract above a set amount that has subcontracting possibilities — published at $2 million for construction when checked — a prime that is not itself a small business must submit a subcontracting plan with goals for small, small disadvantaged, women-owned, HUBZone and veteran-owned subcontractors, and then report what it actually paid them. Small businesses are exempt from writing a plan.\n\nSo a certified sub is worth something to a large prime: every dollar paid to it counts toward the plan. That is also why a prime may ask for proof of certification and for the sub's size representation — and why the representation must be true."
    },
    {
      heading: "What is not the bookkeeper's call",
      text:
        "Whether the client qualifies for a program, which NAICS codes to claim, and how to answer the size and ownership questions are the owner's representations, made under penalty of law. Misrepresenting size or status can lead to serious penalties. Your part: accurate receipts by year, a list of related companies the owner controls, payroll and address records for HUBZone, and the personal figures organized for the owner to review. Where affiliation or eligibility is unclear, the owner should ask SBA or an attorney who works in government contracting."
    }
  ],
  caseLink:
    "In the live case, does the business have an active SAM registration, and when does it expire? Which NAICS codes describe its work? Pull total receipts for each of the last five filed years and note any other company the owner controls. Which, if any, of the programs might the owner want to explore — and what personal records would that need?",
  resources: [
    { label: 'SAM.gov — Entity registration', url: 'https://sam.gov/content/entity-registration' },
    { label: 'SBA — Size standards', url: 'https://www.sba.gov/federal-contracting/contracting-guide/size-standards' },
    { label: 'SBA — 8(a) Business Development program', url: 'https://www.sba.gov/federal-contracting/contracting-assistance-programs/8a-business-development-program' },
    { label: 'SBA — Veteran contracting assistance (VetCert)', url: 'https://www.sba.gov/federal-contracting/contracting-assistance-programs/veteran-contracting-assistance-programs' },
    { label: 'FAR 19.702 — When a subcontracting plan is required', url: 'https://www.acquisition.gov/far/19.702' }
  ],
  practice: [
    {
      id: 'l3-sam-p1',
      prompt: 'A client receives a letter offering to renew its SAM registration for $499. What do you tell them?',
      correct: 'SAM registration and renewal are free on SAM.gov; the letter is from a third party',
      explanation:
        'The government charges nothing to register, get a UEI or renew. Paid "registration services" are private companies. The client can renew directly at SAM.gov.',
      distractors: [
        {
          text: 'Pay it, or the registration will lapse',
          feedback: 'The registration does need renewing every 365 days, but renewal itself is free on SAM.gov.'
        },
        {
          text: 'Pay it only if the business has a federal contract this year',
          feedback: 'There is no fee in any year. Whether the business has a contract does not change that.'
        }
      ]
    },
    {
      id: 'l3-sam-p2',
      prompt: 'For federal contracting, how does SBA measure a construction business\'s size?',
      correct: 'Average annual receipts over the latest five completed fiscal years, including affiliates',
      explanation:
        'Construction size standards are in dollars of receipts. SBA averages the latest five completed fiscal years and adds in affiliates\' receipts.',
      distractors: [
        {
          text: 'Net profit for the most recent year',
          feedback: 'Size uses receipts (total income plus cost of goods sold), not profit, and an average over several years.'
        },
        {
          text: 'The value of the contract being bid',
          feedback: 'Size is about the business, measured against the standard for the NAICS code — not the size of one job.'
        },
        {
          text: 'Number of employees, for every industry',
          feedback: 'Some industries use employees, but construction NAICS codes use average annual receipts.'
        }
      ]
    },
    {
      id: 'l3-sam-p3',
      prompt: 'Which program depends most on the payroll records showing where employees live?',
      correct: 'HUBZone',
      explanation:
        'HUBZone requires at least 35% of employees to live in a HUBZone, plus a principal office in one. Employee addresses on the payroll records are the evidence.',
      distractors: [
        {
          text: '8(a)',
          feedback: '8(a) turns on the owner\'s disadvantage and personal economic limits, not where employees live.'
        },
        {
          text: 'WOSB',
          feedback: 'WOSB turns on ownership and control by women, not employee residence.'
        }
      ]
    },
    {
      id: 'l3-sam-p4',
      prompt: 'Why might a large prime contractor prefer a certified small subcontractor?',
      correct: 'Payments to it count toward the goals in the prime\'s subcontracting plan',
      explanation:
        'Large primes on bigger federal contracts must set and report small-business subcontracting goals. A certified sub helps them meet those goals.',
      distractors: [
        {
          text: 'Certified subs are exempt from flow-down clauses',
          feedback: 'Certification does not exempt anyone from the clauses that flow down from the prime contract.'
        },
        {
          text: 'The government pays certified subs directly',
          feedback: 'Subcontractors are paid by the prime under the subcontract, certified or not.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l3-sam-c1',
      prompt: 'How often must a SAM.gov entity registration be renewed to stay active?',
      correct: 'Every 365 days',
      explanation: 'An active registration lasts a year. Calendar the expiration date and start renewal early, since activation can take time.',
      distractors: [
        { text: 'Every three years', feedback: 'Three years is the HUBZone recertification cycle, not SAM. SAM is yearly.' },
        { text: 'Only when the business changes its address', feedback: 'Changes must be updated, but the registration also expires every 365 days regardless.' }
      ]
    },
    {
      id: 'l3-sam-c2',
      prompt: "An owner's second company, which she controls, does similar work. For the size test, what happens to its receipts?",
      correct: 'They are generally added in, because the two are affiliates',
      explanation:
        'SBA counts the receipts of all affiliates, and control — including through majority ownership — creates affiliation. Whether a specific relationship counts is for SBA or counsel to confirm.',
      distractors: [
        {
          text: 'They are ignored, because it is a separate EIN',
          feedback: 'A separate EIN does not separate the companies for size purposes when one person controls both.'
        },
        {
          text: 'Only its profit is added in',
          feedback: 'Size is measured on receipts, not profit, and affiliates\' receipts are counted.'
        }
      ]
    },
    {
      id: 'l3-sam-c3',
      prompt: 'Where do the figures for the 8(a) or EDWOSB net worth and income limits come from?',
      correct: "The owner's personal finances — personal return and personal financial statement",
      explanation:
        'Those limits apply to the disadvantaged owner, not the company. The company books feed in only through the owner\'s share of the business.',
      distractors: [
        {
          text: "The company's balance sheet and P&L",
          feedback: 'The limits test the individual owner\'s net worth, income and assets, not the company\'s.'
        },
        {
          text: 'The bonding company\'s underwriting file',
          feedback: 'A surety\'s file is a separate matter. SBA applies its own limits to the owner\'s personal figures.'
        }
      ]
    },
    {
      id: 'l3-sam-c4',
      prompt: 'Who certifies service-disabled veteran-owned small businesses for federal set-asides today?',
      correct: 'SBA, through VetCert',
      explanation:
        'Certification moved from the VA to SBA on January 1, 2023, and the self-certification grace period ended December 22, 2024 for subcontracting and goaling purposes.',
      distractors: [
        { text: 'The business self-certifies in SAM', feedback: 'Self-certification for this purpose has ended; certification now goes through SBA\'s VetCert.' },
        { text: 'The prime contractor', feedback: 'A prime may ask for proof, but it does not certify anyone.' }
      ]
    },
    {
      id: 'l3-sam-c5',
      type: 'written',
      prompt:
        'A client wants to "get certified so the big primes will call." Write the short note you would send listing what you will pull together and what the owner must decide.',
      scenario:
        'S corporation, one owner, specialty trade. Has a UEI but has never checked the registration date. Owner also holds 60% of a small equipment-rental company. Interested in WOSB.',
      modelAnswer:
        "Happy to help organize this. First, let's confirm the SAM registration is active — renewal is yearly and free on SAM.gov, so please ignore any letters offering to do it for a fee. I'll pull total receipts for each of the last five filed years, from the returns, so you can compare them with the size standard for each NAICS code you work in. Because you control the rental company, its receipts may have to be counted too; that's a question to confirm with SBA or a contracting attorney. For WOSB, SBA will look at ownership and who runs the business day to day; if you consider EDWOSB, it also looks at your personal net worth, income and assets, so I'd organize your personal financial statement. Which NAICS codes to claim and whether you qualify are your representations to make — I'll make sure the numbers behind them are right.",
      keyPoints: [
        'Checks the SAM registration is active and notes renewal is free and yearly',
        'Uses receipts from filed returns, averaged over five years, against the NAICS size standard',
        'Flags the controlled company as a possible affiliate to confirm with SBA or counsel',
        'Notes EDWOSB adds personal net worth, income and asset limits',
        'Leaves eligibility and the representations to the owner'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'sam-registration',
    term: 'SAM registration',
    aka: ['SAM.gov', 'System for Award Management', 'entity registration'],
    meaning:
      'Registration of a business in the federal System for Award Management. Free. Must be renewed every 365 days to stay active. Holds the legal name, address, EIN, banking details, NAICS codes and size and ownership representations.',
    inSoftware: 'Nothing in QuickBooks. Keep the expiration date and UEI on the client file, and match legal name and EIN exactly to IRS records.',
    whyItMatters: 'Primes and agencies check it. A lapsed registration can hold up a subcontract or payment, and paid "registration services" cost clients money for something free.',
    subjects: ['bookkeeping'],
    stages: ['bid'],
    seeAlso: ['unique-entity-id', 'naics-code']
  },
  {
    id: 'unique-entity-id',
    term: 'Unique Entity ID',
    aka: ['UEI', 'SAM UEI'],
    meaning: 'The 12-character identifier SAM.gov assigns to a business. It replaced the DUNS number for federal awards.',
    inSoftware: 'Store it on the customer/vendor record or client file; primes ask for it on subcontract paperwork.',
    whyItMatters: 'It is how the government and primes identify the business. Having a UEI alone is not the same as a full, active registration.',
    subjects: ['bookkeeping'],
    stages: ['bid'],
    seeAlso: ['sam-registration']
  },
  {
    id: 'naics-code',
    term: 'NAICS code',
    aka: ['North American Industry Classification System', 'industry code'],
    meaning: 'A code describing a line of work. Federal solicitations name one, and SBA ties a size standard to each.',
    inSoftware: 'Not tracked in QuickBooks; listed in SAM and on the client file.',
    whyItMatters: 'Whether a business is "small" for a job depends on the size standard of the NAICS code that job uses.',
    subjects: ['bookkeeping'],
    stages: ['bid'],
    seeAlso: ['size-standard', 'sam-registration']
  },
  {
    id: 'size-standard',
    term: 'Size standard',
    aka: ['SBA size standard', 'small business size'],
    meaning:
      'The SBA limit, set per NAICS code, under which a business counts as small. For construction it is average annual receipts — for federal contracting, the latest five completed fiscal years, including affiliates.',
    inSoftware: 'Receipts come from filed tax returns (total income plus cost of goods sold), so year-end books must tie to the returns.',
    whyItMatters: 'Size decides eligibility for set-asides and whether a prime can count the sub toward its small-business goals.',
    subjects: ['bookkeeping', 'tax'],
    stages: ['bid'],
    seeAlso: ['naics-code', 'set-aside']
  },
  {
    id: 'set-aside',
    term: 'Set-aside',
    aka: ['small business set-aside', 'sole-source award'],
    meaning: 'A federal contract reserved for small businesses, or for firms in a particular program such as 8(a), HUBZone, WOSB or SDVOSB.',
    whyItMatters: 'Set-asides are why the certifications have value, at prime level and, through subcontracting plans, for subs.',
    subjects: ['bookkeeping'],
    stages: ['bid'],
    seeAlso: ['size-standard', 'subcontracting-plan']
  },
  {
    id: 'subcontracting-plan',
    term: 'Subcontracting plan',
    aka: ['small business subcontracting plan'],
    meaning:
      'Goals a large prime must set, and report against, for paying small, disadvantaged, women-owned, HUBZone and veteran-owned subcontractors on federal contracts above a set amount ($2 million for construction as published in FAR 19.702 when checked, Dec 2026). Small businesses are exempt.',
    whyItMatters: 'It is why a large prime wants certified subs and may ask a sub to prove its size and status.',
    subjects: ['bookkeeping'],
    stages: ['bid', 'award'],
    seeAlso: ['set-aside']
  },
  {
    id: '8a-program',
    term: '8(a) Business Development program',
    aka: ['8(a)', '8a'],
    meaning:
      'SBA program for small businesses at least 51% owned and controlled by socially and economically disadvantaged U.S. citizens. Economic limits on the owner (as published Dec 2026): net worth $850,000 or less, AGI $400,000 or less, total assets $6.5 million or less. Up to nine years, once per lifetime.',
    whyItMatters: 'Eligibility rests on the owner\'s personal finances, so the personal financial statement must be accurate.',
    subjects: ['bookkeeping'],
    stages: ['bid'],
    seeAlso: ['set-aside', 'wosb-edwosb']
  },
  {
    id: 'hubzone',
    term: 'HUBZone',
    aka: ['Historically Underutilized Business Zone'],
    meaning:
      'SBA program for small businesses with a principal office in a HUBZone and at least 35% of employees living in one. Recertify every three years.',
    inSoftware: 'Employee addresses in the payroll system are the evidence for the 35% test.',
    whyItMatters: 'Hiring and office moves can change eligibility, so payroll records matter.',
    subjects: ['bookkeeping'],
    stages: ['bid'],
    seeAlso: ['set-aside']
  },
  {
    id: 'wosb-edwosb',
    term: 'WOSB / EDWOSB',
    aka: ['women-owned small business', 'economically disadvantaged women-owned small business'],
    meaning:
      'SBA program for small businesses at least 51% owned and controlled by women who manage day-to-day operations. EDWOSB adds personal limits on each owning woman (net worth under $850,000, three-year average AGI of $400,000 or less, assets of $6.5 million or less, as published Dec 2026).',
    whyItMatters: 'Control as well as ownership is tested, and EDWOSB turns on the owner\'s personal figures.',
    subjects: ['bookkeeping'],
    stages: ['bid'],
    seeAlso: ['set-aside', '8a-program']
  },
  {
    id: 'sdvosb-vosb',
    term: 'SDVOSB / VOSB',
    aka: ['service-disabled veteran-owned small business', 'veteran-owned small business', 'VetCert'],
    meaning:
      'Small businesses at least 51% owned and controlled by veterans (service-disabled veterans for SDVOSB). Certified by SBA through VetCert since January 1, 2023.',
    whyItMatters: 'Certified SDVOSBs can compete for federal set-asides, and primes can count them toward subcontracting goals.',
    subjects: ['bookkeeping'],
    stages: ['bid'],
    seeAlso: ['set-aside']
  }
];
