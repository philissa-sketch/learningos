// Sources checked (2026-12-16) — exam law: IRC, forms and publications as amended
// through Dec 31, 2025; questions relate to calendar year 2025 unless stated.
//   PSI SEE Candidate Information Bulletin (rev. Oct 9, 2026): https://test-takers.psigov.us/api/content/bulletin/12238
//   Instructions for Form 1041 (2025) and Schedules A, B, G, J, K-1: https://www.irs.gov/instructions/i1041
//   Abusive trust tax evasion schemes (questions and answers): https://www.irs.gov/businesses/small-businesses-self-employed/abusive-trust-tax-evasion-schemes-questions-and-answers
//   Pub 557, Tax-Exempt Status for Your Organization: https://www.irs.gov/publications/p557
//   Instructions for Form 1023 / 1023-EZ: https://www.irs.gov/instructions/i1023 , https://www.irs.gov/instructions/i1023ez
//   Form 990 series — which forms to file: https://www.irs.gov/charities-non-profits/form-990-series-which-forms-do-exempt-organizations-file-filing-phase-in
//   Pub 598, Tax on Unrelated Business Income of Exempt Organizations: https://www.irs.gov/publications/p598
//   Automatic revocation of exemption: https://www.irs.gov/charities-non-profits/automatic-revocation-of-exemption
// Exemption amounts ($600/$300/$100) and the $600 filing threshold are statutory (§642(b), §6012(a)).
// Every figure in a scenario is made up. No real names.

export const lesson = {
  id: 'ea2-trusts-exempt',
  title: 'EA Part 2: Trusts, estates and exempt organizations',
  subject: 'tax',
  part: 'ea2',
  stage: 'file',
  order: 9,
  summary:
    'Review notes and exam-style questions on trust types, fiduciary accounting income and distributable net income, Form 1041 filing, abusive trusts, and tax-exempt organizations: qualifying, applying, the Form 990 series and unrelated business income.',
  terms: ['schedule-k-1'],
  sections: [
    {
      heading: 'Trust types and Form 1041',
      text:
        "- Simple trust: must distribute all income currently, makes no charitable contributions, and distributes no corpus that year. Otherwise it is complex. Exemption: $300 simple, $100 complex, $600 estate.\n- Grantor trust (e.g., revocable living trust): the grantor keeps powers or interests, so income is taxed to the grantor (§§671–679).\n- Abusive/fraudulent trusts (e.g., \"business trust\" or \"family residence\" trusts) are disregarded; the income is taxed to the real owner.\n- Form 1041 required if gross income is $600 or more, any taxable income, or a beneficiary is a nonresident alien. Due the 15th day of the 4th month after year end; Form 7004 extends 5½ months.\n- Trusts must use a calendar year (except tax-exempt and wholly charitable trusts, and a revocable trust that makes the §645 election to be treated as part of the estate); an estate may choose a fiscal year. Estates are exempt from estimated tax for their first 2 years.\n- Trust and estate tax brackets are highly compressed — the top rate is reached at a low income level."
    },
    {
      heading: 'FAI, DNI and the K-1',
      text:
        "- Fiduciary accounting income (FAI) is set by the trust instrument and state law: what is income (for income beneficiaries) versus corpus (for remaindermen). Capital gains are generally corpus.\n- Distributable net income (DNI) caps both the trust's distribution deduction and what beneficiaries must include. It generally excludes capital gains allocated to corpus (except in the final year or when distributed).\n- Beneficiaries keep the character of the income (interest, dividends, tax-exempt) — reported on Schedule K-1 (Form 1041).\n- 65-day rule (§663(b)): a trustee may elect to treat distributions made in the first 65 days of the next year as made in the prior year.\n- In the final year, excess deductions and unused capital loss/NOL carryovers pass to the beneficiaries."
    },
    {
      heading: 'Exempt organizations',
      text:
        "- 501(c)(3): organized and operated exclusively for exempt purposes; no private inurement; no substantial lobbying; no political campaign activity.\n- Apply on Form 1023 (or 1023-EZ if projected annual gross receipts are $50,000 or less and assets $250,000 or less). Filing within 27 months of formation makes exemption retroactive to formation. Other 501(c) organizations generally use Form 1024 (501(c)(4)s use 1024-A and must notify on Form 8976).\n- Annual returns: 990-N (gross receipts normally $50,000 or less), 990-EZ (gross receipts under $200,000 and assets under $500,000), 990 otherwise; private foundations file 990-PF. Due the 15th day of the 5th month. Churches are not required to file.\n- Failing to file for 3 consecutive years automatically revokes exemption."
    },
    {
      heading: 'Unrelated business income',
      text:
        "- UBTI: income from a trade or business regularly carried on that is not substantially related to the exempt purpose.\n- Exceptions: work done by volunteers, activities for the convenience of members/students/employees, and selling donated goods. Dividends, interest, royalties and most real property rents are excluded — unless debt-financed.\n- Form 990-T is required if gross unrelated business income is $1,000 or more; there is a $1,000 specific deduction. UBTI is computed separately for each unrelated trade or business."
    }
  ],
  resources: [
    { label: 'Instructions for Form 1041', url: 'https://www.irs.gov/instructions/i1041' },
    { label: 'Abusive trust tax evasion schemes — Q&A', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/abusive-trust-tax-evasion-schemes-questions-and-answers' },
    { label: 'Pub 557, Tax-Exempt Status for Your Organization', url: 'https://www.irs.gov/publications/p557' },
    { label: 'Form 990 series — which forms to file', url: 'https://www.irs.gov/charities-non-profits/form-990-series-which-forms-do-exempt-organizations-file-filing-phase-in' },
    { label: 'Pub 598, Tax on Unrelated Business Income', url: 'https://www.irs.gov/publications/p598' },
    { label: "Video (Tom Norton, EA Tax Training, free; 2026 series = 2025 law, so check any dollar amounts): Part 2, video 9: estates and trusts", url: "https://www.youtube.com/watch?v=G5UWx41cSPQ" },
    { label: "Video (Tom Norton, EA Tax Training, free; 2026 series = 2025 law, so check any dollar amounts): Part 2, video 8: tax-exempt organizations", url: "https://www.youtube.com/watch?v=GKHSV8wlR5E" }
  ],
  practice: [
    {
      id: 'ea2-trusts-exempt-p1',
      prompt: 'Which trust is a simple trust for the year?',
      correct: 'One required to distribute all income currently that made no charitable gifts and no corpus distributions',
      explanation: '§651 (Form 1041 instructions): all three conditions must be met for the year; otherwise the trust is complex for that year.',
      distractors: [
        { text: 'One that has only one beneficiary', feedback: 'The number of beneficiaries does not decide simple vs. complex.' },
        { text: 'One that may accumulate income at the trustee\'s discretion', feedback: 'Discretion to accumulate makes it complex.' },
        { text: 'One that distributed part of its corpus this year', feedback: 'A corpus distribution makes it complex for that year.' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-p2',
      prompt: 'A complex trust has $450 of gross income and no taxable income for 2025, and its beneficiaries are U.S. citizens. Must it file Form 1041?',
      correct: 'No — it has no taxable income and gross income under $600',
      explanation: '§6012(a)(4) (Form 1041 instructions): a trust files if it has any taxable income, gross income of $600 or more, or a nonresident alien beneficiary.',
      distractors: [
        { text: 'Yes — every trust files every year', feedback: 'There are filing thresholds.' },
        { text: 'Yes — gross income exceeds the $100 exemption', feedback: 'The exemption is used in computing tax; the gross income filing test is $600.' },
        { text: 'No — trusts file only when they distribute income', feedback: 'Distributions do not decide the filing requirement.' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-p3',
      prompt: 'A small 501(c)(3) normally has annual gross receipts of $35,000. Which annual return may it file?',
      correct: 'Form 990-N (e-Postcard)',
      explanation: 'IRS Form 990 series guidance: organizations whose gross receipts are normally $50,000 or less may file the 990-N (they may choose a fuller return).',
      distractors: [
        { text: 'Form 990-PF', feedback: '990-PF is for private foundations regardless of size.' },
        { text: 'None', feedback: 'Except churches and certain others, exempt organizations must file something each year.' },
        { text: 'Form 990-T', feedback: '990-T reports unrelated business income, not the annual information return.' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-p4',
      prompt: 'Which activity of a 501(c)(3) youth sports charity most likely produces unrelated business taxable income?',
      correct: 'Operating a paid public parking lot next to its field every weekday, staffed by paid employees',
      explanation: 'Pub 598: a trade or business regularly carried on and not substantially related to the exempt purpose, not run by volunteers.',
      distractors: [
        { text: 'A thrift sale of donated equipment', feedback: 'Selling donated merchandise is an excepted activity.' },
        { text: 'Interest earned on its savings account', feedback: 'Interest is excluded passive income (unless debt-financed).' },
        { text: 'A snack stand run entirely by volunteers', feedback: 'Activities where substantially all work is done by volunteers are excepted.' }
      ]
    },
    {
      type: 'written',
      id: "ea2-trusts-exempt-hands-on",
      prompt: "Hands-on: fill in Form 1041 for this complex trust.",
      scenario: "Made-up complex trust, calendar 2026. Income: taxable interest $12,000; qualified dividends $8,000; long-term capital gain $10,000 (allocated to principal by the trust document). Expenses: trustee fee $2,000 (all charged to income for this exercise). Distributions to the beneficiary: $9,000. Find: (1) DNI. (2) the distribution deduction. (3) the trust's taxable income (exemption $100). (4) what goes on the beneficiary's K-1.",
      modelAnswer: "(1) DNI = interest $12,000 + dividends $8,000 - fee $2,000 = $18,000. The capital gain stays out of DNI because it goes to principal and is not distributed.\n(2) Distribution deduction = the lesser of the $9,000 distributed or DNI $18,000 = $9,000.\n(3) Taxable income = $30,000 total income - $2,000 fee - $9,000 - $100 exemption = $18,900. This includes the $10,000 gain.\n(4) The fee is spread in proportion, so DNI is $10,800 of interest and $7,200 of dividends. Half of DNI is distributed, so the K-1 shows interest $5,400 and qualified dividends $3,600.",
      keyPoints: [
        "DNI $18,000, with the capital gain left out",
        "Distribution deduction $9,000",
        "Trust taxable income $18,900 after the $100 exemption",
        "The K-1 shows $9,000 split between interest and dividends"
      ]
    }
  ],
  check: [
    {
      id: 'ea2-trusts-exempt-c1',
      prompt: 'A taxpayer creates a revocable living trust and transfers rental property to it. Who is taxed on the rental income?',
      correct: 'The grantor, because it is a grantor trust',
      explanation: '§676 (Form 1041 instructions, grantor type trusts): the power to revoke makes the grantor the owner for income tax purposes.',
      distractors: [
        { text: 'The trust, on Form 1041 at trust rates', feedback: 'Grantor trust income is taxed to the grantor, not the trust.' },
        { text: 'The remainder beneficiaries', feedback: 'They have no current interest while the grantor can revoke.' },
        { text: 'No one until the grantor dies', feedback: 'Income is taxable each year to the grantor.' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-c2',
      prompt:
        'A complex trust has $20,000 of taxable interest (all FAI) and a $10,000 capital gain allocated to corpus, with no expenses. It distributes $25,000 to its beneficiary. What is the distribution deduction?',
      correct: '$20,000, limited to DNI',
      explanation: '§661 (Form 1041 Schedule B): the deduction is the lesser of distributions or DNI. DNI excludes capital gains allocated to corpus, so it is $20,000. The beneficiary includes $20,000.',
      distractors: [
        { text: '$25,000', feedback: 'The deduction cannot exceed DNI.' },
        { text: '$30,000', feedback: 'Capital gains allocated to corpus are not in DNI, and the deduction cannot exceed distributions anyway.' },
        { text: '$0, because complex trusts cannot deduct distributions', feedback: 'Complex trusts deduct distributions up to DNI.' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-c3',
      prompt: 'What exemption amount does a complex trust claim on Form 1041?',
      correct: '$100',
      explanation: '§642(b): $600 for an estate, $300 for a trust required to distribute all income currently, $100 for other trusts.',
      distractors: [
        { text: '$300', feedback: '$300 is for trusts required to distribute all income currently (simple trusts).' },
        { text: '$600', feedback: '$600 is for estates.' },
        { text: 'The same personal exemption as an individual', feedback: 'Trusts have their own fixed exemptions in §642(b).' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-c4',
      prompt: 'Which entity may choose a fiscal year ending June 30 for its income tax return?',
      correct: 'A decedent\'s estate',
      explanation: '§644 (Form 1041 instructions): trusts generally must use a calendar year; estates may adopt a fiscal year.',
      distractors: [
        { text: 'A complex trust', feedback: 'Trusts (other than tax-exempt and wholly charitable trusts) must use the calendar year.' },
        { text: 'A simple trust', feedback: 'Simple trusts must use the calendar year too.' },
        { text: 'A grantor trust', feedback: 'A grantor trust follows the grantor\'s year — typically the calendar year.' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-c5',
      prompt: 'A trustee distributes income on February 20, 2026 and wants it to count as a 2025 distribution. What allows this?',
      correct: 'The §663(b) 65-day election on the 2025 Form 1041',
      explanation: 'Form 1041 instructions: distributions made within the first 65 days of the year may be treated as made on the last day of the prior year, by election on a timely return.',
      distractors: [
        { text: 'Nothing; distributions count in the year paid', feedback: 'The 65-day rule is the exception.' },
        { text: 'Filing Form 7004', feedback: 'An extension does not move distributions between years.' },
        { text: 'The election is automatic for all trusts', feedback: 'It must be elected each year it applies.' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-c6',
      prompt: 'A business owner transfers his business to a "business trust" he controls and deducts his home and family expenses as trust expenses. How does the IRS treat it?',
      correct: 'As an abusive trust; it is disregarded and the income is taxed to the owner',
      explanation: 'IRS abusive trust guidance: trusts used to hide ownership and convert personal expenses into deductions have no economic substance; the owner is taxed and penalties may apply.',
      distractors: [
        { text: 'As a valid complex trust taxed at trust rates', feedback: 'Form over substance: the owner kept control and benefit.' },
        { text: 'As a grantor trust that may deduct the personal expenses', feedback: 'Personal expenses are never deductible, whoever pays them.' },
        { text: 'As a tax-exempt trust', feedback: 'Nothing about the arrangement qualifies for exemption.' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-c7',
      prompt: 'A new charity files Form 1023 within 27 months after its formation and is approved. From when is it exempt?',
      correct: 'From the date it was formed',
      explanation: 'Pub 557 / Form 1023 instructions: if the application is filed within 27 months of formation, exemption is generally recognized back to formation.',
      distractors: [
        { text: 'From the date the IRS approves it', feedback: 'Timely filing within 27 months makes it retroactive.' },
        { text: 'From the date the application was filed', feedback: 'That is the general rule for late applications; a timely one is retroactive to formation.' },
        { text: 'From the next January 1', feedback: 'Exemption is not tied to the calendar year.' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-c8',
      prompt: 'Which organization may file Form 990-EZ rather than Form 990?',
      correct: 'Gross receipts of $150,000 and total assets of $300,000',
      explanation: 'IRS Form 990 series guidance: 990-EZ is allowed if gross receipts are under $200,000 and total assets are under $500,000 at year end.',
      distractors: [
        { text: 'Gross receipts of $250,000 and total assets of $100,000', feedback: 'Gross receipts must be under $200,000.' },
        { text: 'Gross receipts of $150,000 and total assets of $600,000', feedback: 'Total assets must be under $500,000.' },
        { text: 'A private foundation with $40,000 of receipts', feedback: 'Private foundations file 990-PF regardless of size.' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-c9',
      prompt: 'A small charity has not filed any Form 990-series return for several years. When does it lose its exemption automatically?',
      correct: 'After failing to file for 3 consecutive years',
      explanation: '§6033(j) (IRS automatic revocation guidance): exemption is revoked as of the due date of the third return.',
      distractors: [
        { text: 'After 1 missed year', feedback: 'Penalties may apply, but automatic revocation takes 3 consecutive years.' },
        { text: 'After 5 consecutive years', feedback: 'The rule is 3 consecutive years.' },
        { text: 'Never — only an IRS examination can revoke exemption', feedback: 'Revocation for non-filing is automatic by statute.' }
      ]
    },
    {
      id: 'ea2-trusts-exempt-c10',
      prompt: 'An exempt organization has $1,500 of gross unrelated business income and $600 of directly connected expenses. Which is correct?',
      correct: 'It must file Form 990-T, but owes no tax after the $1,000 specific deduction',
      explanation: 'Pub 598: Form 990-T is required when gross UBI is $1,000 or more. Net income of $900 is fully offset by the specific deduction (up to $1,000), so UBTI is zero.',
      distractors: [
        { text: 'It need not file because net income is under $1,000', feedback: 'The filing test uses gross UBI of $1,000 or more.' },
        { text: 'It must file and pay tax on $1,500', feedback: 'Expenses and the $1,000 specific deduction reduce UBTI.' },
        { text: 'It loses its exemption', feedback: 'Some unrelated income does not cost exemption; it is taxed.' }
      ]
    }
  ],
  // Extra exam-style questions (Dec 28, 2026), written for 2026 law. Used by the weekly
  // mixed review and the practice exam, not the lesson. taxYear marks a figure that
  // changes by year: recheck those in April against the PSI bulletin and IRS forms.
  bank: [
    {
      id: "ea2-trusts-exempt-b1",
      taxYear: 2026, // year-sensitive: recheck in April
      prompt: "For 2026, at what level of taxable income does a trust or estate reach the 37% bracket?",
      correct: "Over $16,000",
      explanation: "Rev. Proc. 2025-32: trusts and estates reach 37% at $16,000 of taxable income for 2026. That compressed bracket is why distributing income is often worth looking at.",
      distractors: [
        { text: "Over $15,650", feedback: "That was the 2025 amount." },
        { text: "Over $626,350", feedback: "That is the 2025 single-filer amount for individuals." },
        { text: "Trusts pay a flat 21%", feedback: "21% is the C corporation rate." }
      ]
    },
    {
      id: "ea2-trusts-exempt-b2",
      prompt: "When must a domestic trust file Form 1041?",
      correct: "When it has any taxable income, or gross income of $600 or more, or a beneficiary who is a nonresident alien",
      explanation: "Form 1041 instructions list these three triggers for trusts. Estates file at $600 of gross income.",
      distractors: [
        { text: "Only when it owes tax", feedback: "Gross income of $600 or more requires filing even with no tax." },
        { text: "When gross income is $1,000 or more", feedback: "The gross income test is $600." },
        { text: "Only in the year the trust ends", feedback: "A trust files every year it meets a trigger." }
      ]
    },
    {
      id: "ea2-trusts-exempt-b3",
      prompt: "A simple trust has $30,000 of taxable interest and no expenses. It must distribute all income each year. Who pays tax on the $30,000?",
      correct: "The beneficiaries, through their K-1s; the trust deducts the distribution",
      explanation: "\u00a7651 and \u00a7652: a simple trust deducts income required to be distributed, up to DNI, and beneficiaries include it.",
      distractors: [
        { text: "The trust, at trust rates", feedback: "Required distributions shift the tax to beneficiaries." },
        { text: "Half by the trust and half by the beneficiaries", feedback: "There is no 50/50 rule." },
        { text: "No one; trust income is tax-exempt", feedback: "Trust income is taxable to someone." }
      ]
    },
    {
      id: "ea2-trusts-exempt-b4",
      prompt: "What is the exemption amount for a complex trust on Form 1041?",
      correct: "$100",
      explanation: "\u00a7642(b): an estate gets $600, a simple trust (required to distribute all income) $300, and a complex trust $100. Qualified disability trusts get more.",
      distractors: [
        { text: "$300", feedback: "That is for a simple trust." },
        { text: "$600", feedback: "That is for an estate." },
        { text: "$0", feedback: "Complex trusts get $100." }
      ]
    },
    {
      id: "ea2-trusts-exempt-b5",
      prompt: "A simple trust sells stock at a gain. The trust document says gains belong to principal, and nothing is distributed beyond income. Who is taxed on the gain?",
      correct: "The trust",
      explanation: "Reg. 1.643(a)-3: capital gains allocated to principal and not distributed are generally left out of DNI, so the trust pays tax on them.",
      distractors: [
        { text: "The income beneficiary", feedback: "Gains allocated to principal generally stay with the trust." },
        { text: "The person who created the trust", feedback: "That is only for a grantor trust." },
        { text: "No one, until the trust ends", feedback: "The trust is taxed each year." }
      ]
    },
    {
      id: "ea2-trusts-exempt-b6",
      prompt: "Which can choose a fiscal year instead of the calendar year?",
      correct: "An estate",
      explanation: "\u00a7644: trusts generally must use the calendar year. An estate may choose a fiscal year (and a qualified revocable trust can join it with a \u00a7645 election).",
      distractors: [
        { text: "A simple trust", feedback: "Trusts generally must use the calendar year." },
        { text: "A complex trust", feedback: "Trusts generally must use the calendar year." },
        { text: "A grantor trust", feedback: "A grantor trust reports on the grantor's calendar year." }
      ]
    },
    {
      id: "ea2-trusts-exempt-b7",
      prompt: "What does the 65-day election let a complex trust or estate do?",
      correct: "Treat distributions made in the first 65 days of the new year as made in the prior year",
      explanation: "\u00a7663(b): the election is made on Form 1041 and helps manage the compressed brackets.",
      distractors: [
        { text: "File Form 1041 65 days late without penalty", feedback: "It's not a filing extension." },
        { text: "Delay paying beneficiaries for 65 days", feedback: "It is about which year a distribution counts in." },
        { text: "Change from a simple to a complex trust", feedback: "It doesn't change the trust's type." }
      ]
    },
    {
      id: "ea2-trusts-exempt-b8",
      prompt: "A small exempt organization normally has gross receipts of $35,000 a year. What annual return may it file?",
      correct: "Form 990-N (the e-Postcard)",
      explanation: "Organizations with gross receipts normally $50,000 or less may file Form 990-N (private foundations excluded). Not filing any return for 3 years in a row revokes exempt status.",
      distractors: [
        { text: "Form 990", feedback: "Form 990 is required at larger sizes." },
        { text: "Form 990-EZ", feedback: "990-EZ is allowed but not required below $50,000." },
        { text: "No return is required", feedback: "Most small organizations still must file 990-N." }
      ]
    },
    {
      id: "ea2-trusts-exempt-b9",
      prompt: "When is Form 990 due for a calendar-year exempt organization?",
      correct: "May 15",
      explanation: "Forms 990, 990-EZ and 990-PF are due the 15th day of the 5th month after the year ends. Form 8868 gives 6 more months.",
      distractors: [
        { text: "April 15", feedback: "That is the individual and C corporation date." },
        { text: "March 15", feedback: "That is the partnership and S corporation date." },
        { text: "June 15", feedback: "The date is the 15th day of the 5th month." }
      ]
    },
    {
      id: "ea2-trusts-exempt-b10",
      prompt: "An exempt organization has $1,500 of gross income from an unrelated trade or business. What must it file?",
      correct: "Form 990-T",
      explanation: "\u00a76012(a)(2): an exempt organization with $1,000 or more of gross unrelated business income must file Form 990-T.",
      distractors: [
        { text: "Form 1120", feedback: "Unrelated business income goes on Form 990-T." },
        { text: "Nothing, under $5,000", feedback: "The threshold is $1,000 of gross income." },
        { text: "Only Form 990, with the income listed", feedback: "Form 990-T is required as well." }
      ]
    },
    {
      id: "ea2-trusts-exempt-b11",
      prompt: "A client's revocable living trust holds a brokerage account. Who reports the income?",
      correct: "The client (the grantor), on their own Form 1040",
      explanation: "\u00a7671 to \u00a7677: a revocable trust is a grantor trust. Income is taxed to the grantor, and an optional filing method may mean no Form 1041.",
      distractors: [
        { text: "The trust, on Form 1041 at trust rates", feedback: "Grantor trust income is taxed to the grantor." },
        { text: "The beneficiaries named in the trust", feedback: "While the grantor is alive and can revoke it, the grantor is taxed." },
        { text: "No one until the grantor dies", feedback: "Income is taxed each year." }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
