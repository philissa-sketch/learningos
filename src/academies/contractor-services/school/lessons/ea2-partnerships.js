// Sources checked (2026-12-16) — exam law: IRC, forms and publications as amended
// through Dec 31, 2025; questions relate to calendar year 2025 unless stated.
//   PSI SEE Candidate Information Bulletin (rev. Oct 9, 2026): https://test-takers.psigov.us/api/content/bulletin/12238
//   Pub 541, Partnerships: https://www.irs.gov/publications/p541
//   Instructions for Form 1065 (2025): https://www.irs.gov/instructions/i1065
//   Partner's Instructions for Schedule K-1 (Form 1065): https://www.irs.gov/instructions/i1065sk1
//   BBA centralized partnership audit regime: https://www.irs.gov/businesses/partnerships/bba-centralized-partnership-audit-regime
// Rules used here are statutory (IRC §§701–761, 6221–6241) and did not change for 2025.
// Every figure in a scenario is made up. No real names.

export const lesson = {
  id: 'ea2-partnerships',
  title: 'EA Part 2: Partnerships',
  subject: 'tax',
  part: 'ea2',
  stage: 'file',
  order: 2,
  summary:
    'Review notes and exam-style questions on forming a partnership, outside basis and liabilities, guaranteed payments and self-employment income, family partnerships, distributions, selling an interest, dissolution, debt cancellation, filing and the centralized audit regime.',
  terms: ['schedule-k-1'],
  sections: [
    {
      heading: 'Formation and contributions',
      text:
        "- §721: no gain or loss when property is contributed for a partnership interest.\n- Partnership's basis in the property = partner's adjusted basis (§723); holding period carries over.\n- Partner's outside basis = cash + adjusted basis of property contributed + share of partnership liabilities − liabilities of the partner assumed by the partnership.\n- If the net liability relief exceeds basis, the excess is gain (treated as a cash distribution, §731/§752(b)).\n- Services contributed for a capital interest: ordinary income equal to the fair market value of the interest; it is not a §721 contribution."
    },
    {
      heading: 'Operations and the partner',
      text:
        "- Partnership files Form 1065 and gives each partner a Schedule K-1; it pays no income tax itself.\n- Guaranteed payments (§707(c)): deductible by the partnership in figuring ordinary income; ordinary income to the partner; self-employment income when paid for services.\n- A general partner's distributive share of trade or business income is self-employment income; a limited partner's share is not, except guaranteed payments for services.\n- Losses are limited, in order, by basis (§704(d)), at-risk (§465) and passive activity rules (§469). Disallowed amounts carry forward.\n- Family partnerships (§704(e)): a family member who receives a capital interest is a partner if capital is a material income-producing factor; the donor must first be allocated reasonable pay for services, and the donee's share cannot be proportionally greater than the donor's capital share."
    },
    {
      heading: 'Distributions, sales and endings',
      text:
        "- Current distribution: cash in excess of outside basis = gain. Property distributed takes the partnership's basis, but not more than the partner's remaining outside basis; no gain on property.\n- A decrease in a partner's share of liabilities is a deemed cash distribution.\n- Sale of an interest: generally capital gain or loss, but the part attributable to unrealized receivables and inventory (§751 \"hot assets\") is ordinary.\n- The partnership ends only when no part of the business continues to be carried on by any partners in a partnership. Technical terminations (sale of 50% or more) were repealed for years after 2017.\n- A partner's death closes the partnership year for that partner; the partnership itself continues if the business does.\n- Cancellation of partnership debt is income allocated to partners; exclusions such as insolvency and bankruptcy are applied at the partner level."
    },
    {
      heading: 'Filing, penalties and the centralized audit regime',
      text:
        "- Form 1065 is due the 15th day of the 3rd month after year end (March 15 for calendar year; March 16, 2026 for 2025 returns, because the 15th was a Sunday). Form 7004 gives a 6-month extension.\n- Late filing (or incomplete return) penalty is figured per partner, per month, up to 12 months.\n- BBA regime: adjustments are determined and generally the tax is collected at the partnership level. Each partnership must designate a partnership representative, who has sole authority to act for it.\n- Opt-out (Schedule B-2, each year on a timely return): 100 or fewer K-1s, and every partner is an individual, C corporation, S corporation, eligible foreign entity, or estate of a deceased partner. A partnership with a partnership or trust as a partner cannot opt out."
    }
  ],
  resources: [
    { label: 'Pub 541, Partnerships', url: 'https://www.irs.gov/publications/p541' },
    { label: 'Instructions for Form 1065', url: 'https://www.irs.gov/instructions/i1065' },
    { label: "Partner's Instructions for Schedule K-1 (Form 1065)", url: 'https://www.irs.gov/instructions/i1065sk1' },
    { label: 'BBA centralized partnership audit regime', url: 'https://www.irs.gov/businesses/partnerships/bba-centralized-partnership-audit-regime' }
  ],
  practice: [
    {
      id: 'ea2-partnerships-p1',
      prompt:
        'A partner contributes equipment with an adjusted basis of $30,000 and a fair market value of $50,000 for a partnership interest. There are no liabilities. What is the partnership\'s basis in the equipment?',
      correct: '$30,000',
      explanation: '§723 (Pub 541): the partnership takes the contributing partner\'s adjusted basis. No gain is recognized under §721.',
      distractors: [
        { text: '$50,000', feedback: 'Fair market value is not the partnership\'s basis on a nontaxable contribution.' },
        { text: '$20,000', feedback: 'That is the built-in gain, not a basis.' },
        { text: '$0, because no cash was paid', feedback: 'Basis carries over from the partner; it is not zero.' }
      ]
    },
    {
      id: 'ea2-partnerships-p2',
      prompt:
        'A limited partner receives a $20,000 guaranteed payment for services and a $15,000 distributive share of ordinary business income. How much is net earnings from self-employment?',
      correct: '$20,000',
      explanation:
        '§1402(a)(13): a limited partner\'s distributive share is excluded from self-employment income, but guaranteed payments for services are included. Partner\'s Instructions for Schedule K-1, box 14.',
      distractors: [
        { text: '$35,000', feedback: 'That would be right for a general partner. A limited partner\'s distributive share is excluded.' },
        { text: '$15,000', feedback: 'It is the other way round: the guaranteed payment is SE income, the limited partner\'s share is not.' },
        { text: '$0', feedback: 'Guaranteed payments for services are SE income even for a limited partner.' }
      ]
    },
    {
      id: 'ea2-partnerships-p3',
      prompt: 'Which of these increases a partner\'s basis in a partnership interest?',
      correct: 'An increase in the partner\'s share of partnership liabilities',
      explanation: '§752(a) treats an increase in a partner\'s share of liabilities as a contribution of money, which increases outside basis (Pub 541).',
      distractors: [
        { text: 'A cash distribution to the partner', feedback: 'Distributions decrease basis.' },
        { text: 'The partner\'s share of nondeductible expenses', feedback: 'Nondeductible, noncapital expenses decrease basis.' },
        { text: 'A decrease in the partner\'s share of liabilities', feedback: 'That is a deemed cash distribution and decreases basis.' }
      ]
    },
    {
      id: 'ea2-partnerships-p4',
      prompt: 'Which partnership can elect out of the centralized partnership audit regime?',
      correct: 'One with 40 partners, all individuals and S corporations',
      explanation:
        '§6221(b): 100 or fewer partners, all eligible (individuals, C and S corporations, eligible foreign entities, estates of deceased partners). The election is made yearly on a timely Form 1065 (Schedule B-2).',
      distractors: [
        { text: 'One with 20 partners, one of which is another partnership', feedback: 'A partnership partner makes the partnership ineligible to opt out.' },
        { text: 'One with 150 individual partners', feedback: 'The limit is 100 partners (Schedule K-1s), counting S corporation shareholders.' },
        { text: 'One with 5 partners, one of which is a trust', feedback: 'Trusts (other than the estate of a deceased partner) are not eligible partners.' }
      ]
    },
    {
      type: 'written',
      id: "ea2-partnerships-hands-on",
      prompt: "Hands-on: work out each partner's outside basis and the K-1 amounts.",
      scenario: "Made-up partnership: Ava and Ben form AB Remodeling LLC (taxed as a partnership), 50/50. Ava contributes $30,000 cash. Ben contributes equipment (his basis $18,000, value $30,000). The LLC borrows $20,000 from a bank (recourse, shared 50/50). Year 1: ordinary business income $40,000 after a $24,000 guaranteed payment to Ava for running jobs. Each partner takes a $10,000 cash distribution. Find: (1) each partner's starting basis, including the debt. (2) Ava's K-1 box 1, box 4 and box 14 (SE). (3) each partner's ending outside basis.",
      modelAnswer: "(1) Ava: $30,000 cash + $10,000 debt share = $40,000. Ben: $18,000 carryover basis + $10,000 debt share = $28,000. Ben's equipment keeps an $18,000 basis inside the partnership.\n(2) Ava's box 1 = $20,000 (50% of $40,000). Box 4 = $24,000 guaranteed payment. Box 14 SE earnings = $44,000.\n(3) Ava: $40,000 + $20,000 income - $10,000 distribution = $50,000. The guaranteed payment does not add to basis: it is income to her and a deduction to the partnership. Ben: $28,000 + $20,000 - $10,000 = $38,000.",
      keyPoints: [
        "Includes each partner's $10,000 share of the bank debt in basis",
        "Ben's basis carries over at $18,000, not $30,000",
        "Ava's box 1 is $20,000, box 4 is $24,000, and SE earnings are $44,000",
        "Ending basis: Ava $50,000, Ben $38,000"
      ]
    }
  ],
  check: [
    {
      id: 'ea2-partnerships-c1',
      prompt:
        'A partner contributes a building (adjusted basis $40,000, FMV $100,000) subject to a $60,000 mortgage that the partnership assumes, for a 25% interest. What is the result for the partner?',
      correct: '$5,000 gain recognized; outside basis is $0',
      explanation:
        'Basis: $40,000 − $60,000 relief + 25% × $60,000 = −$5,000. Net liability relief in excess of basis is treated as a cash distribution, so $5,000 gain is recognized and basis cannot go below zero (§§731, 752; Pub 541).',
      distractors: [
        { text: 'No gain; outside basis is $40,000', feedback: 'This ignores the liability relief. Being relieved of $45,000 of net debt reduces basis.' },
        { text: '$20,000 gain; outside basis is $0', feedback: 'Only the excess of net liability relief ($45,000) over basis ($40,000) is gain.' },
        { text: 'No gain; outside basis is −$5,000', feedback: 'Basis can never be negative; the shortfall is recognized as gain.' }
      ]
    },
    {
      id: 'ea2-partnerships-c2',
      prompt: 'A key employee receives a 10% capital interest worth $25,000 in exchange for services. How is it treated?',
      correct: 'She has $25,000 of ordinary income, and her basis in the interest is $25,000',
      explanation: 'Pub 541: services are not "property" under §721. A capital interest received for services is compensation income at FMV; the amount included becomes basis.',
      distractors: [
        { text: 'Nontaxable under §721; basis is zero', feedback: '§721 covers property only. Services for a capital interest are taxable.' },
        { text: '$25,000 of capital gain', feedback: 'Compensation for services is ordinary income.' },
        { text: 'Taxed only when she sells the interest', feedback: 'A capital interest received for services is taxed when received.' }
      ]
    },
    {
      id: 'ea2-partnerships-c3',
      prompt:
        'A parent gives a child a 40% capital interest in a partnership where capital is a material income-producing factor. The parent also works in the business. What must happen before income is allocated by capital?',
      correct: 'The parent must be allocated reasonable compensation for services',
      explanation: '§704(e)(1) (Pub 541, family partnerships): the donor\'s share must include reasonable pay for services; the donee\'s share of the rest cannot be proportionally greater than the donor\'s capital share.',
      distractors: [
        { text: 'The child must work in the business at least half-time', feedback: 'A donee can be a partner without working, if capital is a material income-producing factor.' },
        { text: 'The child must pay fair market value for the interest', feedback: 'A gifted interest is recognized if the family-partnership rules are met.' },
        { text: 'Nothing; income follows the partnership agreement', feedback: 'Family partnerships have special allocation limits under §704(e).' }
      ]
    },
    {
      id: 'ea2-partnerships-c4',
      prompt: 'A partner sells her interest at a gain. Part of the gain relates to the partnership\'s unrealized receivables. How is that part treated?',
      correct: 'As ordinary income under §751',
      explanation: 'Pub 541: gain attributable to unrealized receivables and inventory items ("hot assets") is ordinary; the rest is capital gain.',
      distractors: [
        { text: 'As long-term capital gain like the rest', feedback: '§751 carves the hot-asset part out of capital treatment.' },
        { text: 'As self-employment income', feedback: '§751 makes it ordinary, not self-employment income.' },
        { text: 'Not taxed until the receivables are collected', feedback: 'It is taxed on the sale of the interest.' }
      ]
    },
    {
      id: 'ea2-partnerships-c5',
      prompt: 'A partner with an outside basis of $10,000 receives a current distribution of $14,000 cash. What is the result?',
      correct: '$4,000 gain; outside basis reduced to $0',
      explanation: '§731(a)(1): gain is recognized when money distributed exceeds the partner\'s basis. Generally capital gain (Pub 541).',
      distractors: [
        { text: 'No gain; basis becomes −$4,000', feedback: 'Basis cannot go below zero.' },
        { text: '$14,000 of ordinary income', feedback: 'Only the excess over basis is gain, and it is generally capital.' },
        { text: '$4,000 of ordinary income', feedback: 'The amount is right, but gain from a cash distribution in excess of basis is generally capital gain (§731), unless §751 hot assets are involved.' }
      ]
    },
    {
      id: 'ea2-partnerships-c6',
      prompt:
        'A partner with an outside basis of $8,000 receives, in a current (non-liquidating) distribution, land with a partnership basis of $12,000 and FMV of $20,000. What is the partner\'s basis in the land?',
      correct: '$8,000, and no gain is recognized',
      explanation: '§732(a): distributed property takes the partnership\'s basis, limited to the partner\'s outside basis. Property distributions do not trigger gain (Pub 541).',
      distractors: [
        { text: '$12,000, with $4,000 gain', feedback: 'Distributions of property other than money do not create gain; basis is limited instead.' },
        { text: '$20,000', feedback: 'FMV is not used for a partner\'s basis in distributed property.' },
        { text: '$12,000, with outside basis of −$4,000', feedback: 'Outside basis cannot be negative; the land\'s basis is capped.' }
      ]
    },
    {
      id: 'ea2-partnerships-c7',
      prompt:
        'A partnership\'s lender forgives $60,000 of debt. One partner is insolvent; the others are not. How is the insolvency exclusion applied?',
      correct: 'At the partner level; only the insolvent partner may exclude her share',
      explanation: '§108(d)(6) (Pub 4681): for partnerships, the COD exclusions are applied at the partner level. Compare S corporations, where they apply at the corporate level.',
      distractors: [
        { text: 'At the partnership level, for all partners', feedback: 'That is the S corporation rule; partnerships apply it partner by partner.' },
        { text: 'It cannot be used by partnerships', feedback: 'It can, at the partner level.' },
        { text: 'Only if the partnership itself is insolvent', feedback: 'The partnership\'s own solvency does not decide it; each partner\'s does.' }
      ]
    },
    {
      id: 'ea2-partnerships-c8',
      prompt: 'A partner\'s outside basis is $6,000 before losses. Her share of the 2025 ordinary loss is $9,000. How much can she deduct, assuming at-risk and passive rules do not limit it?',
      correct: '$6,000, with $3,000 carried forward',
      explanation: '§704(d): a partner\'s loss is allowed only to the extent of outside basis; the excess carries forward indefinitely until basis is restored.',
      distractors: [
        { text: '$9,000', feedback: 'Losses cannot exceed basis.' },
        { text: '$0, because basis is less than the loss', feedback: 'She can deduct up to her basis.' },
        { text: '$6,000, and the $3,000 is lost', feedback: 'The disallowed loss is suspended and carried forward, not lost.' }
      ]
    },
    {
      id: 'ea2-partnerships-c9',
      prompt: 'One of four partners dies in June. The remaining partners continue the business. What happens?',
      correct: 'The partnership year closes for the deceased partner; the partnership continues',
      explanation: '§706(c)(2)(A) (Pub 541): the tax year closes with respect to a partner whose entire interest terminates, including by death. The partnership does not terminate while the business continues.',
      distractors: [
        { text: 'The partnership terminates and a new one must be formed', feedback: 'A partnership terminates only when no part of the business continues in partnership.' },
        { text: 'The partnership has a technical termination', feedback: 'Technical terminations were repealed for tax years beginning after 2017.' },
        { text: 'Nothing changes until the end of the partnership\'s year', feedback: 'The year closes for the deceased partner on the date of death.' }
      ]
    },
    {
      id: 'ea2-partnerships-c10',
      prompt: 'A calendar-year partnership needs more time to file its 2025 Form 1065. What is correct?',
      correct: 'Form 7004 gives an automatic 6-month extension to file, to September 15, 2026',
      explanation: 'Form 1065 instructions (2025): due the 15th day of the 3rd month (March 16, 2026, since the 15th fell on a Sunday); Form 7004 extends it 6 months.',
      distractors: [
        { text: 'Form 4868 extends it to October 15', feedback: 'Form 4868 is for individuals. Partnerships use Form 7004.' },
        { text: 'The original due date is April 15', feedback: 'Partnerships are due the 15th day of the 3rd month, not the 4th.' },
        { text: 'An extension also extends time to pay the partnership\'s income tax', feedback: 'A partnership generally pays no income tax; and extensions never extend time to pay.' }
      ]
    }
  ],
  // Extra exam-style questions (Dec 28, 2026), written for 2026 law. Used by the weekly
  // mixed review and the practice exam, not the lesson. taxYear marks a figure that
  // changes by year: recheck those in April against the PSI bulletin and IRS forms.
  bank: [
    {
      id: "ea2-partnerships-b1",
      prompt: "A partner contributes land (basis $20,000, value $50,000) subject to a $10,000 mortgage that the partnership takes over. There are four equal partners. What is the contributing partner's outside basis?",
      correct: "$12,500",
      explanation: "\u00a7722 and \u00a7752: $20,000 basis, minus the $10,000 liability others take over, plus the partner's 25% share of it ($2,500) = $12,500. Because the net decrease ($7,500) is less than basis, no gain.",
      distractors: [
        { text: "$20,000", feedback: "The liability relief must be netted against basis." },
        { text: "$50,000", feedback: "Contributed property carries over its basis, not its value." },
        { text: "$10,000", feedback: "This subtracts the full liability without adding back the partner's 25% share." }
      ]
    },
    {
      id: "ea2-partnerships-b2",
      prompt: "A general partner receives a $40,000 guaranteed payment for services and a 30% share of the partnership's $100,000 ordinary income (figured after the payment). How much is self-employment income?",
      correct: "$70,000",
      explanation: "Schedule K-1 (1065): a general partner's SE income includes guaranteed payments for services plus their share of ordinary business income: $40,000 + $30,000.",
      distractors: [
        { text: "$30,000", feedback: "Guaranteed payments for services are also SE income." },
        { text: "$40,000", feedback: "A general partner's share of ordinary income is also SE income." },
        { text: "$100,000", feedback: "Only the partner's 30% share counts, plus the guaranteed payment." }
      ]
    },
    {
      id: "ea2-partnerships-b3",
      prompt: "When is Form 1065 due for a calendar-year partnership, before any extension?",
      correct: "March 15",
      explanation: "Form 1065 is due the 15th day of the 3rd month after the year ends. Form 7004 extends it 6 months, to September 15.",
      distractors: [
        { text: "April 15", feedback: "That is the individual and C corporation date." },
        { text: "February 28", feedback: "That is a paper information-return date." },
        { text: "September 15", feedback: "That is the extended due date." }
      ]
    },
    {
      id: "ea2-partnerships-b4",
      prompt: "A partnership files Form 1065 late with no reasonable cause, though it owes no tax. What penalty applies?",
      correct: "A set amount per partner for each month or part of a month late, up to 12 months",
      explanation: "\u00a76698: the late-filing penalty is figured per partner per month (up to 12 months), even if no tax is due.",
      distractors: [
        { text: "None, because partnerships pay no income tax", feedback: "The penalty is for filing late, not for unpaid tax." },
        { text: "5% of the partnership's net income per month", feedback: "The penalty is per partner, not a percentage of income." },
        { text: "A flat $100", feedback: "It is per partner per month, adjusted for inflation each year." }
      ]
    },
    {
      id: "ea2-partnerships-b5",
      prompt: "A partner with a $25,000 outside basis receives a $30,000 cash distribution that does not end their interest. What is the result?",
      correct: "$5,000 capital gain, and the partner's basis drops to zero",
      explanation: "\u00a7731(a)(1): gain is recognized when money distributed is more than outside basis. The gain is generally capital.",
      distractors: [
        { text: "No gain; basis becomes negative $5,000", feedback: "Basis cannot go below zero; the excess is gain." },
        { text: "$30,000 ordinary income", feedback: "A distribution is a return of basis first." },
        { text: "$5,000 ordinary income", feedback: "The excess over basis is generally capital gain (unless hot-asset rules apply)." }
      ]
    },
    {
      id: "ea2-partnerships-b6",
      prompt: "In a distribution that does not end the interest, a partner with a $40,000 outside basis receives property (partnership basis $15,000, value $25,000). What are the results?",
      correct: "No gain; the property's basis to the partner is $15,000; outside basis drops to $25,000",
      explanation: "\u00a7731 and \u00a7732(a): property usually takes the partnership's basis (capped at outside basis) and outside basis falls by that amount.",
      distractors: [
        { text: "Property basis $25,000; outside basis $15,000", feedback: "The partner takes the partnership's basis, not the value." },
        { text: "$10,000 gain on the built-up value", feedback: "Distributing property generally causes no gain." },
        { text: "Property basis $40,000; outside basis zero", feedback: "That happens only in a liquidating distribution." }
      ]
    },
    {
      id: "ea2-partnerships-b7",
      prompt: "What does a \u00a7754 election do?",
      correct: "It lets the partnership adjust the basis of its own property when an interest is sold or certain distributions are made",
      explanation: "\u00a7754 turns on the \u00a7743(b) and \u00a7734(b) adjustments, which bring inside basis in line with what the buying partner paid.",
      distractors: [
        { text: "It changes the partnership's tax year", feedback: "Tax year changes use Form 1128 or \u00a7444." },
        { text: "It opts out of the centralized audit rules", feedback: "Opting out is done on Schedule B-2 of Form 1065." },
        { text: "It lets the partnership allocate losses to one partner", feedback: "Special allocations come from the partnership agreement under \u00a7704(b)." }
      ]
    },
    {
      id: "ea2-partnerships-b8",
      prompt: "In what order are a partner's losses tested before they can be deducted?",
      correct: "Basis, then at-risk, then passive activity, then excess business loss",
      explanation: "Pub 541 and the K-1 instructions: the loss must clear basis (\u00a7704(d)), at-risk (\u00a7465), passive (\u00a7469), then the \u00a7461(l) excess business loss limit.",
      distractors: [
        { text: "At-risk, then basis, then passive, then excess business loss", feedback: "Basis is tested first." },
        { text: "Passive, then basis, then at-risk", feedback: "Passive comes after basis and at-risk." },
        { text: "Excess business loss, then passive, then basis", feedback: "Excess business loss is the last test." }
      ]
    },
    {
      id: "ea2-partnerships-b9",
      prompt: "A partner's interest ends with a distribution of $8,000 cash and inventory with a $3,000 partnership basis. Outside basis was $20,000. What is the result?",
      correct: "A $9,000 capital loss; the inventory keeps its $3,000 basis",
      explanation: "\u00a7731(a)(2): a loss is recognized when a liquidating distribution is only money, unrealized receivables and inventory. Inventory cannot take more than the partnership's basis. $20,000 - $8,000 - $3,000 = $9,000.",
      distractors: [
        { text: "No loss; the inventory takes a $12,000 basis", feedback: "Inventory cannot be stepped up; the leftover basis is a loss." },
        { text: "A $9,000 ordinary loss", feedback: "The loss is capital, as on a sale of the interest." },
        { text: "A $12,000 capital loss", feedback: "The inventory's $3,000 basis also absorbs outside basis." }
      ]
    }
  ]
};

// New glossary terms this lesson introduces (none: they live in ../glossary.js).
export const terms = [];
