// Sources checked (2026-12-16) — exam law: IRC, forms and publications as amended
// through Dec 31, 2025; questions relate to calendar year 2025 unless stated.
//   PSI SEE Candidate Information Bulletin (rev. Oct 9, 2026): https://test-takers.psigov.us/api/content/bulletin/12238
//   IRS COLA table (2025: 402(g) $23,500; catch-up $7,500; 415(c) $70,000; 401(a)(17) $350,000;
//     SIMPLE $16,500, catch-up $3,500; SEP minimum compensation $750):
//     https://www.irs.gov/retirement-plans/cola-increases-for-dollar-limitations-on-benefits-and-contributions
//   Pub 560, Retirement Plans for Small Business: https://www.irs.gov/publications/p560
//   Retirement plan prohibited transactions: https://www.irs.gov/retirement-plans/retirement-topics-prohibited-transactions
//   Form 5500-EZ instructions: https://www.irs.gov/instructions/i5500ez
//   Pub 225, Farmer's Tax Guide: https://www.irs.gov/publications/p225
//   Instructions for Schedule J (Form 1040): https://www.irs.gov/forms-pubs/about-schedule-j-form-1040
//   Instructions for Form 4835: https://www.irs.gov/forms-pubs/about-form-4835
//   Pub 527, Residential Rental Property: https://www.irs.gov/publications/p527
//   Pub 925, Passive Activity and At-Risk Rules: https://www.irs.gov/publications/p925
// Every figure in a scenario is made up. No real names.

export const lesson = {
  id: 'ea2-retirement-farm-rental',
  title: 'EA Part 2: Retirement plans, farmers and rental property',
  subject: 'tax',
  part: 'ea2',
  stage: 'file',
  order: 10,
  summary:
    'Review notes and exam-style questions on small-business retirement plans and their 2025 limits, prohibited transactions and reporting; farm income, depreciation, disaster rules and estimated tax; and rental property, passive losses and vacation homes.',
  terms: [],
  sections: [
    {
      heading: 'Retirement plans (2025 limits)',
      text:
        "- 2025: elective deferrals (401(k)/403(b)) $23,500; age-50 catch-up $7,500; annual additions to a defined contribution plan $70,000; compensation limit $350,000; SIMPLE deferral $16,500 (catch-up $3,500) — $17,600 / $3,850 for an employer with 25 or fewer employees; ages 60–63 get a larger catch-up ($11,250 in a 401(k), $5,250 in a SIMPLE).\n- SEP: employer-only contributions up to 25% of compensation (max $70,000). Must cover employees 21 or older who worked in 3 of the last 5 years and earned at least $750 (2025). Contributions are due by the return due date including extensions.\n- Self-employed (SEP, profit-sharing): compensation = net SE earnings minus the deduction for half of SE tax minus the contribution itself — effectively 20% of net SE earnings after the half-SE-tax deduction.\n- SIMPLE IRA: 100 or fewer employees earning $5,000+; employer either matches up to 3% or makes a 2% nonelective contribution.\n- Qualified plans must meet coverage and nondiscrimination tests (no favoring highly compensated employees). Nonqualified deferred compensation: employer deducts only when the employee includes it in income.\n- Prohibited transactions (§4975) between a plan and a disqualified person: 15% first-tier tax, 100% if not corrected. An IRA owner's prohibited transaction disqualifies the whole IRA.\n- Reporting: Form 5500 series; a one-participant plan files Form 5500-EZ once plan assets exceed $250,000."
    },
    {
      heading: 'Farmers',
      text:
        "- Schedule F. Farm income includes livestock and crop sales, CCC loans (if elected), patronage dividends (Form 1099-PATR), and agricultural program and conservation payments.\n- Crop insurance and disaster payments: if the farmer normally sells the crop in the following year, an election can postpone the income one year.\n- Livestock sold because of drought, flood or other weather beyond the usual number: income may be deferred one year (designated disaster area), or gain deferred by replacing the livestock (§1033(e); replacement period extended for drought).\n- Depreciation: new farm machinery and equipment placed in service after 2017 is 5-year property; farm property may use 200% declining balance (except 15- and 20-year property).\n- Landowner in a crop-share arrangement who does not materially participate reports on Form 4835 — not subject to SE tax.\n- Schedule J (farm income averaging) spreads elected farm income over the 3 prior years' brackets.\n- Estimated tax: if at least two-thirds of gross income is from farming (this year or last), pay all estimated tax by January 15, or file and pay in full by March 1. Farming NOLs can be carried back 2 years."
    },
    {
      heading: 'Rental property',
      text:
        "- Rental income includes advance rent when received and any security deposit kept or used as rent; a refundable deposit is not income when received.\n- Residential rental (80%+ of gross rents from dwelling units) is 27.5-year property; commercial is 39-year.\n- Passive loss rules: rental is passive. Active participation allows up to $25,000 of losses against other income, reduced by 50% of MAGI over $100,000 (gone at $150,000).\n- Real estate professional: more than 750 hours AND more than half of personal services in real property trades or businesses in which the taxpayer materially participates; rentals are then nonpassive if the taxpayer materially participates in them.\n- Dwelling also used personally: rented fewer than 15 days → rent is not reported and no rental expenses are deducted. Personal use more than the greater of 14 days or 10% of rental days → rental expenses limited to rental income, allocated by days.\n- Not-for-profit rentals: income reported, expenses limited."
    }
  ],
  resources: [
    { label: 'Pub 560, Retirement Plans for Small Business', url: 'https://www.irs.gov/publications/p560' },
    { label: 'COLA increases for dollar limitations', url: 'https://www.irs.gov/retirement-plans/cola-increases-for-dollar-limitations-on-benefits-and-contributions' },
    { label: 'Retirement topics — prohibited transactions', url: 'https://www.irs.gov/retirement-plans/retirement-topics-prohibited-transactions' },
    { label: 'Pub 225, Farmer\'s Tax Guide', url: 'https://www.irs.gov/publications/p225' },
    { label: 'Pub 527, Residential Rental Property', url: 'https://www.irs.gov/publications/p527' },
    { label: 'Pub 925, Passive Activity and At-Risk Rules', url: 'https://www.irs.gov/publications/p925' },
    { label: "Video (Tom Norton, EA Tax Training, free; 2026 series = 2025 law, so check any dollar amounts): Part 2, video 8: rental real estate, farmers, exempt organizations", url: "https://www.youtube.com/watch?v=GKHSV8wlR5E" },
    { label: "Video (Tom Norton, EA Tax Training, free; 2026 series = 2025 law, so check any dollar amounts): Part 2, video 9: retirement plans, estates and trusts", url: "https://www.youtube.com/watch?v=G5UWx41cSPQ" }
  ],
  practice: [
    {
      id: 'ea2-retirement-farm-rental-p1',
      prompt:
        'A self-employed sole proprietor with no employees has 2025 net earnings of $92,935 after deducting half of her SE tax. Her SEP plan contribution rate is 25%. What is her maximum SEP contribution?',
      correct: '$18,587',
      explanation: 'Pub 560 (deduction worksheet for self-employed): for a 25% plan rate, the self-employed rate is 20% (0.25 ÷ 1.25). $92,935 × 20%.',
      distractors: [
        { text: '$23,234', feedback: '25% is the plan rate for employees; for the owner, the contribution itself reduces compensation, so the effective rate is 20%.' },
        { text: '$70,000', feedback: '$70,000 is the 2025 dollar cap, not her limit at this income.' },
        { text: '$23,500', feedback: '$23,500 is the 2025 401(k) elective deferral limit; a SEP has no employee deferrals.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-p2',
      prompt: 'A farmer\'s gross income is 80% from farming. How can she avoid an estimated tax penalty for 2025 without making four quarterly payments?',
      correct: 'Pay all her estimated tax by January 15, 2026, or file and pay in full by March 2, 2026',
      explanation: 'Pub 225 (estimated tax): qualified farmers (two-thirds of gross income from farming) make one payment by January 15 or file and pay by March 1 (March 2, 2026, because March 1 fell on a Sunday).',
      distractors: [
        { text: 'File by April 15, 2026 and pay then', feedback: 'That does not avoid the penalty unless the estimated payment was made by January 15.' },
        { text: 'Farmers never owe estimated tax', feedback: 'They do; they just have a special one-payment rule.' },
        { text: 'Pay 90% of the tax by June 15, 2025', feedback: 'There is no such farmer rule.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-p3',
      prompt: 'A taxpayer who actively participates in a rental has a $20,000 rental loss and MAGI of $120,000. How much of the loss is allowed in 2025?',
      correct: '$15,000',
      explanation: '§469(i) (Pub 925): $25,000 reduced by 50% of MAGI over $100,000 ($10,000) = $15,000 allowance. The other $5,000 is suspended.',
      distractors: [
        { text: '$20,000', feedback: 'The allowance is reduced to $15,000 at this MAGI.' },
        { text: '$0', feedback: 'The allowance disappears only at MAGI of $150,000.' },
        { text: '$10,000', feedback: 'The reduction is $10,000, leaving a $15,000 allowance.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-p4',
      prompt: 'A homeowner rents out her home for 12 days during a local event and lives in it the rest of the year. How is the rent treated?',
      correct: 'It is not reported, and no rental expenses are deducted',
      explanation: '§280A(g) (Pub 527): if a dwelling used as a home is rented for fewer than 15 days in the year, the rent is excluded and no rental expenses are deductible.',
      distractors: [
        { text: 'Reported on Schedule E with expenses allocated by days', feedback: 'The fewer-than-15-days rule excludes it entirely.' },
        { text: 'Reported as other income with no expenses', feedback: 'The rent is not reported at all.' },
        { text: 'Reported on Schedule C as a business', feedback: 'Short-term rental of a home for under 15 days is excluded.' }
      ]
    },
    {
      type: 'written',
      id: "ea2-retirement-farm-rental-hands-on",
      prompt: "Hands-on: fill in Schedule E and the passive loss limit for this landlord.",
      scenario: "Made-up client, single, 2026. One rental house, actively managed. Rent received $18,000 (includes $1,500 last month's rent paid in advance). Security deposit held $1,500 (refundable). Mortgage interest $7,000; property tax $2,400; insurance $1,200; repairs $1,000; new water heater $1,800 (de minimis election made); depreciation $9,000. Modified AGI $130,000. Find: (1) Schedule E rental income. (2) total expenses. (3) the net loss. (4) how much is allowed this year (Form 8582) and what is suspended.",
      modelAnswer: "(1) Rent $18,000 (advance rent counts; the deposit does not).\n(2) Expenses: $7,000 + $2,400 + $1,200 + $1,000 + $1,800 + $9,000 = $22,400.\n(3) Net loss: $18,000 - $22,400 = $(4,400).\n(4) Allowance: $25,000 - 50% x ($130,000 - $100,000) = $10,000. The $4,400 loss is under $10,000, so all of it is allowed. Nothing is suspended.",
      keyPoints: [
        "Includes advance rent and leaves out the security deposit",
        "Water heater deducted under the de minimis election",
        "Net loss $4,400",
        "Allowance $10,000 at $130,000 of MAGI, so the whole loss is allowed"
      ]
    }
  ],
  check: [
    {
      id: 'ea2-retirement-farm-rental-c1',
      prompt: 'A business with a SEP must include which employee for 2025?',
      correct: 'A 30-year-old who worked for it in 3 of the last 5 years and earned $5,000 in 2025',
      explanation: 'Pub 560: eligible employees are at least 21, worked in at least 3 of the last 5 years, and received at least $750 of compensation in 2025.',
      distractors: [
        { text: 'A 19-year-old who has worked there 3 years', feedback: 'The plan may exclude employees under 21.' },
        { text: 'A 40-year-old hired last year', feedback: 'She has not worked in 3 of the last 5 years yet.' },
        { text: 'A 50-year-old with 5 years of service who earned $600 in 2025', feedback: 'The 2025 minimum compensation is $750.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-c2',
      prompt: 'For 2025, what is the maximum salary deferral to a SIMPLE IRA for a 45-year-old employee of an employer with more than 25 employees?',
      correct: '$16,500',
      explanation: 'IRS COLA table (2025): SIMPLE deferral limit $16,500; age-50 catch-up $3,500.',
      distractors: [
        { text: '$23,500', feedback: '$23,500 is the 2025 401(k) deferral limit.' },
        { text: '$20,000', feedback: '$20,000 would include a catch-up she is too young for, and is not the 2025 figure.' },
        { text: '$7,000', feedback: '$7,000 is the 2025 IRA contribution limit.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-c3',
      prompt: 'Which is a prohibited transaction?',
      correct: 'The plan sponsor\'s owner leases his own warehouse to the company\'s 401(k) plan',
      explanation: '§4975(c) (IRS prohibited transactions page): a sale, exchange or lease of property between a plan and a disqualified person (such as the employer\'s owner) is prohibited. First-tier tax is 15%.',
      distractors: [
        { text: 'A participant takes a plan loan permitted by the plan terms', feedback: 'Plan loans meeting §72(p) and plan rules are exempt.' },
        { text: 'The plan buys publicly traded stock of an unrelated company', feedback: 'Ordinary investments with unrelated parties are not prohibited.' },
        { text: 'The employer makes its annual profit-sharing contribution', feedback: 'Contributions are not prohibited transactions.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-c4',
      prompt: 'A company promises its president $50,000 a year of deferred compensation under an unfunded nonqualified plan, payable after retirement. When does the company deduct it?',
      correct: 'When the president includes the payments in income',
      explanation: '§404(a)(5) (Pub 560 overview / Pub 15-A): nonqualified deferred compensation is deductible in the employer\'s tax year in which the employee includes it in income.',
      distractors: [
        { text: 'When it is promised each year', feedback: 'Deferral of the employee\'s income defers the employer\'s deduction.' },
        { text: 'Never, because it is nonqualified', feedback: 'It is deductible, just not until the employee is taxed.' },
        { text: 'When credited to a bookkeeping account', feedback: 'A bookkeeping credit is not inclusion in the employee\'s income.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-c5',
      prompt: 'A one-participant 401(k) plan covering only the owner and spouse has $180,000 of assets at the end of 2025. Must it file Form 5500-EZ?',
      correct: 'No, because assets do not exceed $250,000 (unless it is the plan\'s final year)',
      explanation: 'Form 5500-EZ instructions: a one-participant plan files once assets exceed $250,000 at the end of a plan year, and always for the final plan year.',
      distractors: [
        { text: 'Yes, every plan files every year', feedback: 'One-participant plans have a $250,000 threshold.' },
        { text: 'Yes, it must file Form 5500 (full)', feedback: 'One-participant plans use 5500-EZ (or 5500-SF), and only above the threshold.' },
        { text: 'No, one-participant plans never file', feedback: 'They must file once assets exceed $250,000 and in the final year.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-c6',
      prompt: 'A retired landowner rents farmland for a share of the crop and does not materially participate. Where does he report the rent?',
      correct: 'Form 4835, not subject to self-employment tax',
      explanation: 'Pub 225 / Form 4835 instructions: crop-share rent for a landowner who does not materially participate is reported on Form 4835 and is not SE income.',
      distractors: [
        { text: 'Schedule F, subject to SE tax', feedback: 'Schedule F is for those farming or materially participating.' },
        { text: 'Schedule C', feedback: 'Farm rental is not a Schedule C activity.' },
        { text: 'Schedule F, but not subject to SE tax', feedback: 'A non-participating crop-share landlord uses Form 4835.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-c7',
      prompt: 'A farmer who normally sells his crop the year after harvest receives crop insurance proceeds in 2025 for a destroyed crop. What can he elect?',
      correct: 'To include the proceeds in income in 2026',
      explanation: '§451(f) (Pub 225): a cash-method farmer who can show the crop would normally have been sold in the following year may elect to postpone reporting the proceeds one year.',
      distractors: [
        { text: 'To exclude the proceeds permanently', feedback: 'Crop insurance proceeds are taxable; only timing can change.' },
        { text: 'To spread them over 3 years', feedback: 'That sounds like Schedule J averaging, which is a separate election.' },
        { text: 'Nothing; proceeds are taxed when received', feedback: 'The one-year postponement election exists for this case.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-c8',
      prompt: 'Because of a drought in a federally declared disaster area, a rancher sells more cattle than usual in 2025. What relief is available for the extra sales?',
      correct: 'Elect to report the income from the extra animals in 2026',
      explanation: '§451(g) (Pub 225, weather-related sales of livestock): a cash-method farmer may postpone income from the excess sales one year; alternatively gain may be deferred by replacing the livestock under §1033(e).',
      distractors: [
        { text: 'Exclude the income permanently', feedback: 'The relief defers, it does not exclude.' },
        { text: 'Report it as capital gain instead of ordinary income', feedback: 'The relief is about timing, not character.' },
        { text: 'No relief is available for livestock', feedback: 'There are specific weather-related livestock rules.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-c9',
      prompt: 'Which taxpayer qualifies as a real estate professional for 2025 (assume material participation in the rentals)?',
      correct: 'A full-time property manager with 1,800 hours in real estate and no other job',
      explanation: '§469(c)(7) (Pub 925): more than 750 hours AND more than half of personal services in real property trades or businesses in which she materially participates.',
      distractors: [
        { text: 'An engineer working 2,000 hours at her job and 800 hours on rentals', feedback: 'More than half her services must be in real property businesses; 800 < 2,000.' },
        { text: 'A retiree spending 600 hours on rentals and nothing else', feedback: 'She must exceed 750 hours.' },
        { text: 'Anyone who owns 5 or more rental units', feedback: 'The test is hours and share of services, not the number of units.' }
      ]
    },
    {
      id: 'ea2-retirement-farm-rental-c10',
      prompt:
        'On December 20, 2025, a cash-basis landlord receives $2,000 of January 2026 rent and a $2,000 security deposit refundable at lease end. How much is 2025 rental income?',
      correct: '$2,000',
      explanation: 'Pub 527: advance rent is income when received; a refundable security deposit is not income unless kept or applied as rent.',
      distractors: [
        { text: '$4,000', feedback: 'A refundable deposit is not income when received.' },
        { text: '$0', feedback: 'Advance rent is income in the year received, regardless of the period it covers.' },
        { text: '$2,000 in 2025 and $2,000 deposit in 2026', feedback: 'The deposit is income only if the landlord keeps it or applies it as rent.' }
      ]
    }
  ],
  // Extra exam-style questions (Dec 28, 2026), written for 2026 law. Used by the weekly
  // mixed review and the practice exam, not the lesson. taxYear marks a figure that
  // changes by year: recheck those in April against the PSI bulletin and IRS forms.
  bank: [
    {
      id: "ea2-retirement-farm-rental-b1",
      prompt: "A sole proprietor's net earnings from self-employment, after the deduction for half of SE tax, are $100,000. What is the most she can put into her SEP-IRA?",
      correct: "$20,000",
      explanation: "Pub 560: the 25% rate becomes 20% of net earnings after the half-SE-tax deduction for a self-employed person (25%/125%). $100,000 x 20% = $20,000.",
      distractors: [
        { text: "$25,000", feedback: "The self-employed rate works out to 20%, not 25%." },
        { text: "$24,500", feedback: "That is the 2026 401(k) deferral limit, not the SEP limit." },
        { text: "$72,000", feedback: "That is the overall dollar cap, not the amount her earnings allow." }
      ]
    },
    {
      id: "ea2-retirement-farm-rental-b2",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "In 2026, a 55-year-old employee wants to put as much as possible into her 401(k) as elective deferrals. What is the most she can defer?",
      correct: "$32,500",
      explanation: "IR-2025-111: the 2026 deferral limit is $24,500, plus an $8,000 catch-up for age 50 and over. (Ages 60 to 63 get $11,250 instead of $8,000.)",
      distractors: [
        { text: "$31,000", feedback: "That was the 2025 total ($23,500 + $7,500)." },
        { text: "$24,500", feedback: "She is old enough for the catch-up." },
        { text: "$35,750", feedback: "The $11,250 catch-up is for ages 60 to 63." }
      ]
    },
    {
      id: "ea2-retirement-farm-rental-b3",
      prompt: "What contribution must an employer make to a SIMPLE IRA plan?",
      correct: "Either a dollar-for-dollar match up to 3% of pay, or a 2% nonelective contribution for every eligible employee",
      explanation: "Pub 560: the employer picks one of these two each year (the match may be lowered to as little as 1% in 2 of any 5 years).",
      distractors: [
        { text: "A 25% profit-sharing contribution", feedback: "That is a SEP or profit-sharing limit." },
        { text: "None; only employees contribute", feedback: "The employer must contribute." },
        { text: "A 6% match", feedback: "The match is up to 3%." }
      ]
    },
    {
      id: "ea2-retirement-farm-rental-b4",
      prompt: "By when can a self-employed person set up and fund a SEP-IRA for 2026?",
      correct: "By the due date of the 2026 return, including extensions",
      explanation: "Pub 560: a SEP can be set up and funded as late as the business's return due date, with extensions.",
      distractors: [
        { text: "December 31, 2026", feedback: "That deadline applies to some other plans, not a SEP." },
        { text: "April 15, 2027, with no extension allowed", feedback: "Extensions count for a SEP." },
        { text: "Before any contribution, in 2025", feedback: "A SEP can be set up after the year ends." }
      ]
    },
    {
      id: "ea2-retirement-farm-rental-b5",
      prompt: "A farmer gets at least two-thirds of gross income from farming. How can he avoid an estimated tax penalty for 2026?",
      correct: "Make one estimated payment by January 15, 2027, or file and pay all tax by March 1, 2027",
      explanation: "Pub 225: qualified farmers have one estimated payment, and the required amount is 66 2/3% of the current year's tax (or 100% of the prior year's).",
      distractors: [
        { text: "Pay four quarterly installments like everyone else", feedback: "Farmers have a special rule." },
        { text: "File by April 15, 2027, with no estimates", feedback: "The no-estimate option needs filing and paying by March 1." },
        { text: "Farmers are exempt from estimated tax", feedback: "They have a special rule but are not exempt." }
      ]
    },
    {
      id: "ea2-retirement-farm-rental-b6",
      prompt: "How may a farming loss (NOL) arising in 2026 be carried?",
      correct: "Back 2 years (unless waived) and then forward with no time limit",
      explanation: "\u00a7172(b)(1)(B): farming losses may be carried back 2 years. Other NOLs arising after 2020 generally can't be carried back.",
      distractors: [
        { text: "Forward only, like other NOLs", feedback: "Farming losses keep a 2-year carryback." },
        { text: "Back 5 years", feedback: "The 5-year carryback was a temporary rule for 2018 to 2020 losses." },
        { text: "Back 3 years and forward 5 years", feedback: "That is the corporate capital loss rule." }
      ]
    },
    {
      id: "ea2-retirement-farm-rental-b7",
      prompt: "A homeowner rents out her house for 12 days during a big local event and lives there the rest of the year. How is the $6,000 rent treated?",
      correct: "It is not reported, and no rental expenses are deductible",
      explanation: "\u00a7280A(g): rent from a home rented fewer than 15 days in the year is excluded. Mortgage interest and taxes remain deductible as itemized deductions.",
      distractors: [
        { text: "Reported on Schedule E with expenses spread by days", feedback: "Under 15 days, nothing goes on Schedule E." },
        { text: "Reported as other income with no expenses", feedback: "The rent is excluded entirely." },
        { text: "Reported on Schedule C", feedback: "It is not a business and the rent is excluded." }
      ]
    },
    {
      id: "ea2-retirement-farm-rental-b8",
      prompt: "A single taxpayer actively manages a rental and has a $30,000 rental loss. Modified AGI is $120,000. He is not a real estate professional. How much loss is allowed?",
      correct: "$15,000, with $15,000 suspended",
      explanation: "\u00a7469(i): the $25,000 allowance drops by 50% of MAGI over $100,000. $25,000 - (50% x $20,000) = $15,000.",
      distractors: [
        { text: "$25,000", feedback: "The allowance phases down above $100,000 of MAGI." },
        { text: "$30,000", feedback: "The loss is limited by the passive activity rules." },
        { text: "$0", feedback: "The allowance is fully gone only at $150,000 of MAGI." }
      ]
    },
    {
      id: "ea2-retirement-farm-rental-b9",
      prompt: "What must a taxpayer meet to be a real estate professional, so rentals are not automatically passive?",
      correct: "More than 750 hours, and more than half of all personal services, in real property businesses they materially participate in",
      explanation: "\u00a7469(c)(7): both tests must be met each year. The rentals must still be materially participated in.",
      distractors: [
        { text: "500 hours in any rental activity", feedback: "500 hours is a material participation test, not the real estate professional test." },
        { text: "A real estate license", feedback: "A license is not required and is not enough." },
        { text: "Owning at least 10% of the property", feedback: "10% is the active participation ownership test." }
      ]
    },
    {
      id: "ea2-retirement-farm-rental-b10",
      prompt: "In December, a new tenant pays first month's rent of $1,500, last month's rent of $1,500, and a $1,500 security deposit to be returned at the end of the lease. How much is December income?",
      correct: "$3,000",
      explanation: "Pub 527: advance rent is income when received. A deposit the landlord plans to return is not income unless it is kept.",
      distractors: [
        { text: "$1,500", feedback: "Last month's rent paid in advance is income when received." },
        { text: "$4,500", feedback: "A refundable security deposit is not income." },
        { text: "$0, until the months are earned", feedback: "A cash-basis landlord includes advance rent when received." }
      ]
    },
    {
      id: "ea2-retirement-farm-rental-b11",
      prompt: "A landlord replaces a broken water heater in a rental for $1,800 (one invoice). It has no audited financial statement. How may it treat the cost?",
      correct: "Deduct it under the de minimis safe harbor election, up to $2,500 per invoice or item",
      explanation: "Reg. 1.263(a)-1(f): without an applicable financial statement, items costing $2,500 or less may be deducted if the annual election is attached to the return.",
      distractors: [
        { text: "It must be depreciated over 27.5 years", feedback: "The de minimis election allows a deduction." },
        { text: "It must be depreciated over 5 years", feedback: "Appliances in rentals are 5-year property, but the safe harbor lets it be deducted." },
        { text: "It is never deductible", feedback: "It can be deducted or depreciated." }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
