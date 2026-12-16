// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up unless marked as sourced. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://www.acquisition.gov/far/28.102-1
//     (FAR 28.102-1: Miller Act "requires performance and payment bonds for any construction contract
//      exceeding $150,000"; for contracts over $35,000 up to $150,000 the contracting officer selects two or
//      more payment protections, e.g. payment bond, irrevocable letter of credit, tripartite escrow, CDs)
//   https://www.law.cornell.edu/uscode/text/40/3131
//     (40 U.S.C. 3131: statute text says "more than $100,000" — FAR shows the inflation-adjusted figure;
//      performance bond in an amount the officer considers adequate; payment bond equal to total amount
//      payable unless impractical, never less than the performance bond)
//   https://www.law.cornell.edu/uscode/text/40/3133
//     (40 U.S.C. 3133: claimants may sue if unpaid 90 days after last labor/material; those with a
//      contract with a subcontractor but not the prime must give written notice to the prime within 90
//      days; suit no later than one year after last labor/material)
//   https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf
//     (NASBP: bid bond penal sum typically 5–20% of bid; performance and payment bonds 100% of contract;
//      every state has a "Little Miller Act"; bond cost "from less than 0.5% to as much as 3%" of contract
//      price, 2–3% for small and emerging contractors; premium paid when bond executed; adjusts with
//      contract price; include bond cost in change orders; GIA; subcontract bonds protect the GC)
//   https://surety.org/surety-fidelity/what-is-surety/  (SFAA definitions; payment bond protects subs,
//      suppliers and laborers)

// Level 2, lesson 7.
export const lesson = {
  id: 'l2-bid-performance-payment-bonds',
  title: 'Bid, performance and payment bonds — and the Miller Act',
  subject: 'bonds',
  part: 'l2',
  stage: 'bid',
  order: 7,
  summary:
    'What each contract bond guarantees and to whom, who pays and roughly what it costs, when federal and state law require bonds, why primes make subs bond too, and what happens — to the company and the owner personally — when a claim is made.',
  terms: ['bid-bond', 'performance-bond', 'payment-bond', 'penal-sum',
    'miller-act',
    'little-miller-act'
  ],
  sections: [
    {
      heading: 'Three bonds, three promises',
      text:
        "• Bid bond: if the contractor wins the bid, it will sign the contract and furnish the required performance and payment bonds. If it walks away, the surety typically pays the owner the cost of re-bidding, up to the bond amount (the penal sum) — typically 5 to 20 percent of the bid.\n• Performance bond: the contractor will complete the contract as written. If it defaults, the surety arranges completion or pays the cost, up to the penal sum — typically 100% of the contract.\n• Payment bond: the contractor will pay its subcontractors, laborers and suppliers on the job. Typically 100% of the contract.\n\nOn a subcontract, the sub is the principal and the GC is the obligee. The GC is protected; the sub is the one guaranteed."
    },
    {
      heading: 'Who pays and what it costs',
      text:
        "The contractor buying the bond pays the premium, usually building it into the bid price. The premium is paid when the bond is executed and bonds generally cannot be cancelled.\n\nRates are filed with state insurance departments and based on the contract amount. NASBP describes the cost as ranging from under 0.5% to about 3% of the contract price, with small and emerging contractors often paying 2–3%. The premium is adjusted if the final contract price changes, so the bond cost belongs in every change order.\n\nBooking: bond premiums for a specific job are usually a job cost on that project; confirm with the CPA."
    },
    {
      heading: 'The Miller Act (federal prime contracts)',
      text:
        "The Miller Act (40 U.S.C. 3131–3134) requires a prime contractor on a federal construction contract to furnish a performance bond and a payment bond. The statute's text sets the threshold at $100,000, but a 2010 FAR inflation adjustment raised it, and as of December 2026 FAR 28.102-1 applies it to contracts exceeding $150,000. Later FAR inflation updates have left the bond thresholds alone.\n\nFor federal construction contracts over $35,000 up to $150,000, the contracting officer selects payment protections instead, such as a payment bond, an irrevocable letter of credit or a tripartite escrow agreement.\n\nThe Miller Act payment bond is what protects a sub on a federal job: you cannot put a lien on federal property, so the prime's payment bond takes the lien's place."
    },
    {
      heading: 'Subs on bonded jobs, and the state Little Miller Acts',
      text:
        "The Miller Act binds the prime, not the sub. But primes often require their subcontractors to provide their own performance and payment bonds, to protect themselves against a sub's default. A sub-tier bond requirement in the subcontract is what will make your client need a bonding line.\n\nEvery state has its own \"Little Miller Act\" requiring bonds on state (and often local) public works above a threshold set by that state. Thresholds, notice deadlines and who may claim differ by state — look up the specific state statute or ask the surety agent; do not assume the federal rules apply."
    },
    {
      heading: 'Claim rights and deadlines under the Miller Act',
      text:
        "On a federal job, anyone who furnished labor or material and has a contract with the prime or with a first-tier sub can claim on the prime's payment bond:\n\n• They can sue if not paid in full within 90 days after their last labor or material.\n• A claimant with a contract with a subcontractor (but not with the prime) must also give written notice to the prime within 90 days of their last labor or material.\n• Suit must be filed no later than one year after the last labor or material.\n\nFor the bookkeeper: dates of last work and last delivery on each federal job matter. Keep them in the project records. Missed deadlines can cost the right to claim; the timing decision belongs to the owner and an attorney."
    },
    {
      heading: 'When the client is the one with a claim against it',
      text:
        "If the client, as a bonded sub, fails to finish or fails to pay its own suppliers, the GC or the unpaid parties claim on the client's bond. The surety investigates and may pay, finance the contractor through the problem, or arrange completion.\n\nThen the surety turns to the indemnity agreement: the company and the owners (and usually spouses) who signed it must repay what the surety paid, plus its costs. A claim also makes the next bond harder and costlier to get.\n\nThat is why paying suppliers and sub-subs on time, and documenting it, is bonding protection, not just good manners."
    }
  ],
  caseLink:
    'For the live case, list current and upcoming jobs and mark: federal prime above the Miller Act threshold? State or local public work? Does the subcontract require the client to furnish bonds? Who are the client\'s own suppliers and sub-subs on each job, and are they paid current? Note the questions to take to the surety agent.',
  resources: [
    { label: 'FAR 28.102-1 — Performance and payment bonds (Miller Act threshold)', url: 'https://www.acquisition.gov/far/28.102-1' },
    { label: '40 U.S.C. 3131 — Bonds of contractors of public buildings or works', url: 'https://www.law.cornell.edu/uscode/text/40/3131' },
    { label: '40 U.S.C. 3133 — Rights of persons furnishing labor or material', url: 'https://www.law.cornell.edu/uscode/text/40/3133' },
    { label: 'NASBP — 32 Questions Owners Ask About Contract Bonding (PDF)', url: 'https://www.nasbp.org/wp-content/uploads/2024/11/32Q_NASBP_8-18_newadd.pdf' },
    { label: 'SFAA — What is a surety bond?', url: 'https://surety.org/surety-fidelity/what-is-surety/' }
  ],
  practice: [
    {
      id: 'l2-bonds-p1',
      prompt: 'Which bond protects the subcontractors and suppliers who work for a contractor?',
      correct: 'The payment bond',
      explanation: 'The payment bond guarantees the contractor will pay its subs, laborers and suppliers on the job.',
      distractors: [
        { text: 'The performance bond', feedback: 'The performance bond protects the obligee if the work is not completed.' },
        { text: 'The bid bond', feedback: 'The bid bond protects the owner if the low bidder won\'t sign the contract or furnish bonds.' }
      ]
    },
    {
      id: 'l2-bonds-p2',
      prompt: 'Per FAR 28.102-1 as of December 2026, the Miller Act requires performance and payment bonds on federal construction contracts…',
      correct: 'Exceeding $150,000',
      explanation: 'The statute says $100,000 but the threshold is inflation-adjusted; FAR currently states $150,000.',
      distractors: [
        { text: 'Exceeding $35,000', feedback: 'Between $35,000 and $150,000 the contracting officer picks alternative payment protections; full bonds are required above $150,000.' },
        { text: 'Of any size', feedback: 'There is a threshold. Small contracts do not require Miller Act bonds.' },
        { text: 'Exceeding $14 million', feedback: 'That is the SBA bond guarantee ceiling for federal prime contracts, not the Miller Act threshold.' }
      ]
    },
    {
      id: 'l2-bonds-p3',
      prompt: 'Who pays the premium on a subcontract performance bond?',
      correct: 'The subcontractor (the principal), usually building it into its price',
      explanation: 'The party whose performance is guaranteed buys the bond.',
      distractors: [
        { text: 'The GC, as the obligee', feedback: 'The GC is protected by the bond but does not normally buy it.' },
        { text: 'The federal agency', feedback: 'The agency is not a party to the subcontract bond.' }
      ]
    },
    {
      id: 'l2-bonds-p4',
      prompt: 'Why can\'t a sub on a federal job file a mechanic\'s lien?',
      correct: 'Federal property cannot be liened, so the Miller Act payment bond takes the lien\'s place',
      explanation: 'The payment bond gives unpaid parties a claim against the prime\'s surety instead.',
      distractors: [
        { text: 'Because subs never have payment rights on federal jobs', feedback: 'They do — through the prime\'s payment bond.' },
        { text: 'Because the GC must approve all liens', feedback: 'It is a property-law limit on government land, not a GC approval.' }
      ]
    }
  ],
  check: [
    {
      id: 'l2-bonds-c1',
      prompt: 'A supplier to a first-tier sub (no contract with the prime) is unpaid on a federal job. Under the Miller Act, what must it do to preserve its claim?',
      correct: 'Give written notice to the prime within 90 days of its last delivery, and sue within one year',
      explanation: 'Second-tier claimants must give the prime 90-day written notice; every suit must be filed within one year of last labor or material.',
      distractors: [
        { text: 'File a lien on the federal building', feedback: 'Federal property cannot be liened.' },
        { text: 'Nothing — only first-tier subs can claim', feedback: 'Parties with a contract with a first-tier sub can claim, if they give the notice.' }
      ]
    },
    {
      id: 'l2-bonds-c2',
      prompt: 'NASBP says contract bond cost generally ranges…',
      correct: 'From under 0.5% to about 3% of the contract price, often 2–3% for small and emerging contractors',
      explanation: 'Rates are filed with state insurance departments and depend on the contractor and contract amount.',
      distractors: [
        { text: 'A flat 10% of the contract', feedback: 'That is far above the range surety associations describe.' },
        { text: 'Nothing, because the owner pays', feedback: 'The contractor pays, usually including the cost in its price.' }
      ]
    },
    {
      id: 'l2-bonds-c3',
      prompt: 'The surety pays a claim on the client\'s performance bond. What follows for the owner of the S corporation?',
      correct: 'He is personally liable to repay the surety under the indemnity agreement he signed',
      explanation: 'The GIA makes the company and its personal indemnitors repay the surety\'s loss and costs.',
      distractors: [
        { text: 'Nothing; the premium covered it', feedback: 'Bonds are not insurance — the surety expects to be repaid.' },
        { text: 'Only the corporation is liable', feedback: 'Personal indemnity is what the owner gave up the corporate shield for.' }
      ]
    },
    {
      id: 'l2-bonds-c4',
      prompt: 'The client bids a state highway job as a sub. Which rules govern bond claims there?',
      correct: 'That state\'s Little Miller Act and the subcontract terms',
      explanation: 'Each state has its own statute with its own thresholds and deadlines.',
      distractors: [
        { text: 'The federal Miller Act', feedback: 'The Miller Act covers federal contracts. State jobs fall under the state statute.' },
        { text: 'No rules — state jobs are never bonded', feedback: 'Every state has a Little Miller Act requiring bonds on public work above its threshold.' }
      ]
    },
    {
      id: 'l2-bonds-c5',
      type: 'written',
      prompt: 'Explain to the owner, in plain words, what the bid, performance and payment bonds his next subcontract requires would each promise, who pays, and what he is personally on the hook for.',
      scenario:
        'Made-up job: a $240,000 subcontract under a prime on a federal building contract. The subcontract requires the sub to furnish 100% performance and payment bonds; the GC asked for a bid bond with the proposal.',
      modelAnswer:
        "The bid bond promises that if your proposal is accepted you'll sign the subcontract and provide the performance and payment bonds; if you back out, the surety pays the GC's cost up to the bond amount. The performance bond promises you'll finish the $240,000 subcontract as written; if you don't, the surety arranges completion or pays up to $240,000. The payment bond promises you'll pay your own workers, sub-subs and suppliers on the job. You pay the premiums, so build them into your price and into change orders. The prime has its own Miller Act bonds to the government because the prime contract is over $150,000. If the surety ever pays a claim on your bonds, you and anyone else who signed the indemnity agreement must repay it, plus its costs. Talk to your attorney about the indemnity agreement before signing.",
      keyPoints: [
        'Correctly describes each bond\'s promise and that the GC is the obligee',
        'States the sub pays the premiums and should price them in, including change orders',
        'Mentions the prime\'s separate Miller Act bonds to the government',
        'Explains personal repayment under the indemnity agreement',
        'Refers legal questions to an attorney'
      ]
    }
  ]
};

export const terms = [
  {
    id: 'bid-bond',
    term: 'Bid bond',
    aka: ['proposal bond', 'bid guarantee'],
    meaning:
      'A bond guaranteeing that a bidder who wins will sign the contract and furnish the required performance and payment bonds. The penal sum is typically 5–20% of the bid.',
    inSoftware: 'Often no separate charge; if billed, a bid or overhead cost rather than a job cost until the job is won.',
    whyItMatters: 'Each bid bond request draws on the surety\'s willingness to back the contractor — it is the first test of bonding capacity.',
    subjects: ['bonds'],
    stages: ['bid'],
    seeAlso: ['performance-bond', 'payment-bond', 'penal-sum']
  },
  {
    id: 'performance-bond',
    term: 'Performance bond',
    aka: ['contract bond'],
    meaning:
      'A bond guaranteeing the contractor will complete the contract as written. If it defaults, the surety arranges completion or pays up to the penal sum, typically 100% of the contract.',
    inSoftware: 'Premium recorded as a job cost on the project it covers (confirm with the CPA).',
    whyItMatters: 'Required by the Miller Act on federal prime contracts above the threshold and by many GCs of their subs.',
    subjects: ['bonds'],
    stages: ['bid', 'award'],
    seeAlso: ['payment-bond', 'penal-sum']
  },
  {
    id: 'payment-bond',
    term: 'Payment bond',
    aka: ['labor and material bond'],
    meaning:
      'A bond guaranteeing the contractor will pay its subcontractors, laborers and suppliers on the job. On public work it replaces the lien rights those parties would have on private property.',
    inSoftware: 'Premium recorded with the performance bond premium. Keep dates of last work and last delivery for each job in project notes.',
    whyItMatters: 'Protects the client when a prime doesn\'t pay — and exposes the client when it doesn\'t pay its own suppliers.',
    subjects: ['bonds'],
    stages: ['bid', 'get-paid'],
    seeAlso: ['performance-bond']
  },
  {
    id: 'penal-sum',
    term: 'Penal sum',
    aka: ['bond amount', 'penalty', 'face amount'],
    meaning: 'The maximum amount a surety can owe under a bond.',
    inSoftware: 'Not recorded; the premium is.',
    whyItMatters: 'Sets the surety\'s exposure and therefore what counts against the contractor\'s bonding capacity.',
    subjects: ['bonds'],
    stages: ['bid'],
    seeAlso: ['bid-bond', 'performance-bond']
  }
];
// 'miller-act' and 'little-miller-act' are used in the text but defined by l3-getting-paid-public-jobs.js;
// add them to `terms` above once both files are registered in ../lessons.js.
