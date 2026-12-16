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
    { label: 'Pub 598, Tax on Unrelated Business Income', url: 'https://www.irs.gov/publications/p598' }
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
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
