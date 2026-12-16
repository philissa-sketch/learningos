// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://www.acquisition.gov/far/52.222-11  (Subcontracts (Labor Standards), May 2014: the labor-standards
//     clauses that must go into construction subcontracts; prime responsible for lower-tier compliance)
//   https://www.acquisition.gov/far/52.222-54  (E-Verify, Jan 2025: flows to subcontracts for services or
//     construction over $3,500 that include work in the United States)
//   https://www.acquisition.gov/far/52.232-27  (Prompt Payment for Construction Contracts, Jan 2017:
//     payment and interest clauses must be in each subcontract and flow to lower tiers)
//   https://www.acquisition.gov/far/52.215-2   (Audit and Records, Jun 2020: records kept 3 years after final
//     payment; flow-down depends on subcontract type and the simplified acquisition threshold)
//   https://www.law.cornell.edu/uscode/text/40/3133  (Miller Act payment-bond rights; waiver only in writing,
//     signed, after labor or material furnished)
// Pay-if-paid / pay-when-paid enforceability is state law and varies; no state rule is stated here.

export const lesson = {
  id: 'l3-contracts-and-flow-down',
  title: 'The subcontract: flow-down clauses, payment terms and insurance',
  subject: 'bonds',
  part: 'l3',
  stage: 'award',
  order: 2,
  summary:
    "How a subcontract sits under the prime contract, which federal clauses typically flow down to a construction sub — labor standards, prompt payment, E-Verify, records — what pay-when-paid and pay-if-paid mean, the insurance terms primes ask for, and the records the bookkeeper must keep because of them.",
  terms: [
    'prime-contract',
    'flow-down-clause',
    'pay-when-paid',
    'pay-if-paid',
    'additional-insured',
    'waiver-of-subrogation',
    'certificate-of-insurance'
  ],
  sections: [
    {
      heading: 'Two contracts, and the sub signs only one',
      text:
        "The prime contract is between the government and the prime contractor. The subcontract is between the prime and the sub. A first-tier sub has no contract with the government, so it cannot send its invoices to the agency or ask the contracting officer to pay it.\n\nBut the subcontract usually says the sub is bound by the prime contract's terms as far as they apply to its work — often by attaching or \"incorporating by reference\" the prime contract and a list of FAR clauses. That means the sub can be bound by documents it has never seen. Before the client signs, ask the prime for the clause list and any referenced documents (specifications, wage determination, insurance and bond requirements)."
    },
    {
      heading: 'What typically flows down on a federal construction job',
      text:
        "Some FAR clauses say outright that the prime must put them in its subcontracts. On a federal construction job a sub should expect, among others:\n• Labor standards. FAR 52.222-11 requires the prime to include the construction wage-rate and related labor-standards clauses (payrolls and basic records, apprentices, withholding of funds, and others) in construction subcontracts, and makes the prime responsible for lower tiers' compliance. That is where the prevailing-wage and certified-payroll duties come from.\n• Prompt payment. FAR 52.232-27 requires a payment clause and an interest-penalty clause in each subcontract, and requires the sub to pass them down to its own subs and suppliers.\n• E-Verify. FAR 52.222-54 flows to subcontracts for services or construction over $3,500 that include work in the United States (as published when checked, Jan 2025 clause).\n• Records and audit access. FAR 52.215-2 flows down only for certain subcontract types and sizes, but where it applies, records must be kept and available until three years after final payment.\n\nState and local public jobs have their own versions. Read the clause list the prime attaches rather than assuming."
    },
    {
      heading: 'Pay-when-paid and pay-if-paid',
      text:
        "Two clauses that sound alike and are not:\n• Pay-when-paid: the prime pays the sub after the owner pays the prime. It sets timing. In many places courts read it as allowing a reasonable wait, not as excusing payment forever.\n• Pay-if-paid: the prime pays only if the owner pays. It shifts the risk of owner non-payment to the sub.\n\nWhether pay-if-paid is enforceable, and how a clause is read, is state law and varies a great deal. On federal jobs the sub may still have payment-bond rights even when a clause says otherwise — a question for counsel, not the bookkeeper.\n\nWhat the bookkeeper does: note which clause the subcontract has, and track for each pay application the date the prime was likely paid against the date the sub was paid. On federal work, the flowed-down prompt-payment clause sets its own timing (covered in the getting-paid lesson)."
    },
    {
      heading: 'Insurance terms primes ask for',
      text:
        "Subcontracts usually set insurance requirements that the client's agent must meet before work starts:\n• Minimum limits for general liability, auto, workers' compensation and often umbrella coverage.\n• Additional insured: the prime (and often the owner) is added to the sub's liability policy by endorsement.\n• Waiver of subrogation: the sub's insurer gives up its right to recover from the prime after paying a claim. It is also added by endorsement.\n• A certificate of insurance showing the above, often required before the first payment.\n\nA certificate is only a summary; the endorsements are what actually add coverage. Endorsements and higher limits can raise premiums, so the cost belongs in the bid. Coverage questions go to the client's insurance agent."
    },
    {
      heading: 'Records the bookkeeper must keep because of the subcontract',
      text:
        "Set up a folder per job, and keep in it:\n• The signed subcontract, the clause list, and every change order.\n• Wage determination and payroll records for the job, by employee, by week (the certified-payroll lesson covers the reports).\n• Insurance certificates and endorsements, with expiration dates, and certificates collected from the client's own subs.\n• E-Verify case records for employees on the job, where the clause applies.\n• Every pay application, the dates it was sent and paid, and any lien or bond waivers signed.\n\nKeep job records at least until three years after final payment, or longer if a clause, a state rule or an open claim requires. In QuickBooks Online, make each subcontract its own project so costs and billings tie to the documents."
    },
    {
      heading: 'Waivers: read before the client signs',
      text:
        "Primes often ask subs to sign lien or bond-right waivers with each payment. Federal law makes a waiver of the right to sue on a Miller Act payment bond void unless it is in writing, signed by the person giving it up, and signed after that person has furnished labor or material. Even so, a waiver signed for more than was actually paid can cost the client money. Match every waiver to the amount and period actually paid, and send anything unusual to counsel."
    }
  ],
  caseLink:
    "In the live case, take the most recent subcontract. Does it incorporate the prime contract or a list of clauses? Does it say pay-when-paid or pay-if-paid? What insurance does it require, and are endorsements on file? List the records you would set up for the job.",
  resources: [
    { label: 'FAR 52.222-11 — Subcontracts (Labor Standards)', url: 'https://www.acquisition.gov/far/52.222-11' },
    { label: 'FAR 52.222-54 — Employment Eligibility Verification (E-Verify)', url: 'https://www.acquisition.gov/far/52.222-54' },
    { label: 'FAR 52.232-27 — Prompt Payment for Construction Contracts', url: 'https://www.acquisition.gov/far/52.232-27' },
    { label: 'FAR 52.215-2 — Audit and Records', url: 'https://www.acquisition.gov/far/52.215-2' }
  ],
  practice: [
    {
      id: 'l3-flow-p1',
      prompt: 'A subcontract says the sub is bound by "all terms of the prime contract applicable to the work." The client has never seen the prime contract. What should happen first?',
      correct: 'Ask the prime for the prime contract terms and clause list before signing',
      explanation:
        'Incorporation by reference binds the sub to documents it has not read. Get the clause list, specifications, wage determination and insurance requirements first.',
      distractors: [
        {
          text: 'Nothing — a sub is never bound by the prime contract',
          feedback: 'The sub is not a party to the prime contract, but the subcontract can make its terms binding on the sub.'
        },
        {
          text: 'Ask the contracting officer to send it',
          feedback: 'The sub has no contract with the government. The documents come through the prime.'
        }
      ]
    },
    {
      id: 'l3-flow-p2',
      prompt: 'Which subcontract clause shifts the risk that the owner never pays onto the sub?',
      correct: 'Pay-if-paid',
      explanation: 'Pay-if-paid makes the owner\'s payment a condition. Whether it is enforceable depends on state law.',
      distractors: [
        { text: 'Pay-when-paid', feedback: 'Pay-when-paid is generally about timing, not whether payment is owed at all.' },
        { text: 'Waiver of subrogation', feedback: 'That is an insurance term about recovery after a claim, not about payment risk.' }
      ]
    },
    {
      id: 'l3-flow-p3',
      prompt: 'The prime wants to be an "additional insured." What actually makes that so?',
      correct: "An endorsement to the sub's liability policy",
      explanation: 'The endorsement changes the policy. A certificate of insurance only summarizes coverage.',
      distractors: [
        {
          text: 'A certificate of insurance listing the prime as holder',
          feedback: 'Being named as certificate holder does not add coverage. The endorsement does.'
        },
        {
          text: 'A line in the subcontract',
          feedback: 'The subcontract requires it, but coverage comes only when the insurer adds the endorsement.'
        }
      ]
    },
    {
      id: 'l3-flow-p4',
      prompt: 'On a federal construction subcontract, why does the sub have prevailing-wage duties at all?',
      correct: 'The labor-standards clauses must be flowed down into construction subcontracts',
      explanation: 'FAR 52.222-11 requires the prime to include them in subcontracts and makes the prime responsible for lower-tier compliance.',
      distractors: [
        { text: 'Because the sub registered in SAM', feedback: 'SAM registration does not create wage duties. The flowed-down clauses do.' },
        { text: 'Only if the sub is a certified small business', feedback: 'Size and certification have nothing to do with it. The clauses apply to covered construction work.' }
      ]
    }
  ],
  check: [
    {
      id: 'l3-flow-c1',
      prompt: 'Which of these is a clause the prime must pass down to construction subs on a federal job?',
      correct: 'The prompt-payment and interest-penalty clauses under FAR 52.232-27',
      explanation: 'FAR 52.232-27 requires those clauses in each subcontract and requires subs to pass them down too.',
      distractors: [
        { text: "The prime's own bid bond", feedback: 'A bid bond is the prime\'s security to the government; it is not a clause flowed down to subs.' },
        { text: "The agency's internal budget rules", feedback: 'Those govern the agency, not the subcontract.' }
      ]
    },
    {
      id: 'l3-flow-c2',
      prompt: 'Where FAR 52.215-2 applies, how long must records be kept?',
      correct: 'Until three years after final payment, or longer if a claim or another rule requires',
      explanation: 'Three years after final payment is the base period; open appeals, litigation or claims extend it.',
      distractors: [
        { text: 'Until the job is finished', feedback: 'The clock runs from final payment, and three years beyond it.' },
        { text: 'One year after the work starts', feedback: 'Much too short. The period runs three years after final payment.' }
      ]
    },
    {
      id: 'l3-flow-c3',
      prompt: 'Under the E-Verify clause, which subcontracts must carry it?',
      correct: 'Subcontracts for services or construction over $3,500 that include work in the United States',
      explanation: 'That is the flow-down test in FAR 52.222-54 as published when checked (Jan 2025 clause).',
      distractors: [
        { text: 'Every subcontract, of any size, anywhere', feedback: 'The clause has a dollar threshold, a type test and a U.S.-work test.' },
        { text: 'Only subcontracts over $2 million', feedback: 'That figure is the construction subcontracting-plan threshold, not E-Verify.' }
      ]
    },
    {
      id: 'l3-flow-c4',
      prompt: 'A prime asks the sub to sign a payment-bond waiver for the whole job before the sub has started work. What does federal law say about such a waiver?',
      correct: 'It is void unless signed after the sub has furnished labor or material',
      explanation: 'The Miller Act voids a waiver of the right to sue on the payment bond unless it is in writing, signed, and executed after labor or material was furnished.',
      distractors: [
        { text: 'It is valid as long as it is notarized', feedback: 'Notarizing it does not cure the timing problem the statute sets.' },
        { text: 'It is always valid if it is in the subcontract', feedback: 'The statute overrides a contract term that waives the right too early.' }
      ]
    },
    {
      id: 'l3-flow-c5',
      type: 'written',
      prompt: 'Write the checklist note you would send a client who has just been handed its first large federal subcontract to sign.',
      scenario:
        'Made-up figures: subcontract of $640,000 under a federal prime. It incorporates the prime contract "and all FAR clauses therein," says payment is due "if and when" the owner pays the prime, and requires additional insured and waiver of subrogation endorsements.',
      modelAnswer:
        "Before you sign: (1) Ask the prime for the clause list, the specifications and the wage determination — the subcontract binds you to the prime contract, and we need to know what is in it. Expect labor-standards (prevailing wage and certified payroll), prompt-payment and E-Verify clauses. (2) The \"if and when\" wording may be a pay-if-paid clause; whether that holds depends on state law and your bond rights, so please have your attorney look at it. (3) Send the insurance section to your agent: you need additional insured and waiver of subrogation endorsements, not just a certificate, and the cost belongs in your price. (4) I'll set this job up as its own project and keep the subcontract, change orders, payroll, insurance papers, pay applications and waivers together for at least three years after final payment.",
      keyPoints: [
        'Asks for the incorporated prime-contract documents and clause list',
        'Names the clauses likely to flow down (labor standards, prompt payment, E-Verify)',
        'Flags the payment clause as possibly pay-if-paid and sends it to counsel',
        'Sends insurance requirements to the agent and notes endorsements, not just a certificate',
        'Sets up job records and keeps them at least three years after final payment'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'prime-contract',
    term: 'Prime contract',
    aka: ['prime', 'prime contractor', 'first-tier subcontractor', 'subcontract'],
    meaning:
      'The contract between the government (or other owner) and the prime contractor. A first-tier subcontractor contracts with the prime, not the government; a second-tier sub contracts with a first-tier sub.',
    inSoftware: 'In QuickBooks the prime is the customer; each subcontract is a project under it.',
    whyItMatters: 'The sub bills and is paid by the prime, and is bound by prime-contract terms only as far as the subcontract brings them in — which is usually a long way.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['award'],
    seeAlso: ['flow-down-clause']
  },
  {
    id: 'flow-down-clause',
    term: 'Flow-down clause',
    aka: ['flowdown', 'incorporation by reference'],
    meaning:
      'A term of the prime contract that the prime must, or chooses to, pass into its subcontracts. On federal construction this includes labor standards, prompt payment and, above a threshold, E-Verify.',
    whyItMatters: 'Flow-downs create the sub\'s payroll, record-keeping and payment duties on public work.',
    subjects: ['bonds'],
    stages: ['award'],
    seeAlso: ['prime-contract', 'pay-when-paid']
  },
  {
    id: 'pay-when-paid',
    term: 'Pay-when-paid',
    aka: ['pay when paid'],
    meaning: 'A subcontract term setting when the prime pays the sub — after the owner pays the prime. Generally about timing, not about whether payment is owed.',
    whyItMatters: 'Sets the cash-flow gap the sub must finance. How it is read depends on state law and, on federal work, the flowed-down prompt-payment clause.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['award', 'get-paid'],
    seeAlso: ['pay-if-paid']
  },
  {
    id: 'pay-if-paid',
    term: 'Pay-if-paid',
    aka: ['pay if paid', 'condition precedent payment clause'],
    meaning: 'A subcontract term making the owner\'s payment to the prime a condition of the prime paying the sub. Enforceability is state law and varies.',
    whyItMatters: 'It moves the risk of owner non-payment onto the sub. Have counsel read it; payment-bond rights may still apply.',
    subjects: ['bonds'],
    stages: ['award', 'get-paid'],
    seeAlso: ['pay-when-paid']
  },
  {
    id: 'additional-insured',
    term: 'Additional insured',
    aka: ['AI endorsement', 'additional insured endorsement'],
    meaning: "Another party — usually the prime, often the owner — added by endorsement to the sub's liability policy.",
    whyItMatters: 'Primes require it before work or payment. It is added by endorsement and may cost extra premium.',
    subjects: ['bonds'],
    stages: ['award', 'mobilize'],
    seeAlso: ['certificate-of-insurance', 'waiver-of-subrogation']
  },
  {
    id: 'waiver-of-subrogation',
    term: 'Waiver of subrogation',
    aka: ['subrogation waiver'],
    meaning: "An endorsement in which the sub's insurer gives up its right to recover a paid claim from the party named (usually the prime or owner).",
    whyItMatters: 'Commonly required in subcontracts; must be on the policy, not just the certificate.',
    subjects: ['bonds'],
    stages: ['award'],
    seeAlso: ['additional-insured']
  },
  {
    id: 'certificate-of-insurance',
    term: 'Certificate of insurance',
    aka: ['COI', 'insurance certificate'],
    meaning: 'A one-page summary of a business\'s policies, limits and dates, issued by its agent. It does not itself add or change coverage.',
    inSoftware: 'Keep a COI log by vendor and job with expiration dates; many firms attach COIs to the vendor record.',
    whyItMatters: 'Primes often withhold payment until a current certificate is on file; the client should collect them from its own subs too.',
    subjects: ['bonds'],
    stages: ['award', 'mobilize'],
    seeAlso: ['additional-insured']
  }
];
