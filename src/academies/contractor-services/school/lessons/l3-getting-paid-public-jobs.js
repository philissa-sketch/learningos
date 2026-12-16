// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
//   https://www.acquisition.gov/far/52.232-27  (Prompt Payment for Construction Contracts, Jan 2017:
//     progress payments due 14 days after the designated billing office receives a proper request; final
//     payment 30 days after the later of proper invoice or acceptance; prime must pay subs within 7 days of
//     receipt of payment; interest-penalty clause in each subcontract and lower tiers; withholding only with
//     written notice (amount, causes, remedy), copy to the CO)
//   https://www.law.cornell.edu/uscode/text/31/3905  (Prompt Payment Act construction provisions: 7 days;
//     US not liable for the prime's interest penalty to subs; prime-sub disputes are not disputes with the US)
//   https://www.acquisition.gov/far/32.905  (proper invoice contents; improper invoices returned within 7 days
//     with reasons)
//   https://www.law.cornell.edu/uscode/text/40/3133  (Miller Act: suit if unpaid 90 days after last labor or
//     material; a person with a contract with a sub but none with the prime must give the prime written notice
//     within 90 days of last labor or material; suit no later than one year after last labor or material)
//   https://www.acquisition.gov/far/28.102-1  (performance and payment bonds required for construction contracts
//     exceeding $150,000; over $35,000 up to $150,000, alternative payment protections)
// State "Little Miller Acts" differ by state; no state deadlines are stated here.

export const lesson = {
  id: 'l3-getting-paid-public-jobs',
  title: 'Getting paid on public jobs: prompt payment and payment-bond claims',
  subject: 'bonds',
  part: 'l3',
  stage: 'get-paid',
  order: 5,
  summary:
    "How the federal Prompt Payment rules reach a subcontractor — the government's clock to the prime and the prime's seven-day clock to the sub, interest and withholding notices — what makes an invoice \"proper,\" why a payment bond takes the place of a mechanic's lien on federal property, the Miller Act deadlines, and the dated records that protect the client's rights.",
  terms: [
    'prompt-payment-act',
    'proper-invoice',
    'miller-act',
    'little-miller-act',
    'mechanics-lien'
  ],
  sections: [
    {
      heading: 'Two clocks: government to prime, prime to sub',
      text:
        "On a federal construction contract the Prompt Payment clause (FAR 52.232-27, Jan 2017) sets when the government must pay the prime:\n• Progress payments: 14 days after the designated billing office receives a proper payment request.\n• Final payment: 30 days after the later of receiving a proper invoice or government acceptance.\n\nThe same clause, and the Prompt Payment Act behind it (31 U.S.C. 3905), require the prime to put a payment clause in every subcontract: the prime must pay the sub for satisfactory performance within 7 days of receiving payment from the government for that work. Subs must pass the same clause down to their own subs and suppliers.\n\nThe sub's clock starts when the prime gets paid — which the sub usually cannot see. Ask the prime to say when it is paid, and keep track of the prime's billing cycle so you know roughly when to expect the money."
    },
    {
      heading: 'Interest, and when the prime may withhold',
      text:
        "Each subcontract must also carry an interest-penalty clause: if the prime pays late, it owes the sub interest from the day after the due date until paid, at the rate set under the Act. That interest is the prime's obligation alone — the statute says it is not an obligation of the United States, and a payment dispute between prime and sub is not a dispute the government is part of.\n\nThe prime may withhold from a sub without owing interest only if it gives the sub written notice stating the amount withheld, the specific causes, and what the sub must do to be paid, with a copy to the contracting officer. A sub that is short-paid with no notice should ask for one in writing.\n\nThese are federal rules. State and local public jobs usually have their own prompt-payment laws with different days and rates; check the state's rules and the subcontract."
    },
    {
      heading: 'What makes an invoice \"proper\"',
      text:
        "The government's clock runs only from a proper invoice. FAR 32.905 lists what one must contain — among others: contractor name and address, invoice date and number, contract and line-item numbers, a description of the work and amounts, who to pay, a contact for problems, and anything else the contract requires. A billing office must return an improper invoice within 7 days, saying why.\n\nThe sub does not invoice the government, but a sub's incomplete pay app delays the prime's proper request, which delays everyone. So the bookkeeper's checklist for each pay app matters: correct subcontract and job numbers, amounts matching the schedule of values, required attachments (waivers, certified payrolls, insurance), signature, and the date sent."
    },
    {
      heading: 'No liens on federal property — a payment bond instead',
      text:
        "On private work an unpaid sub can usually file a mechanic's lien against the property. Federal property cannot be liened. In its place, the Miller Act requires the prime to post a payment bond on federal construction contracts above a set amount — $150,000 as published in FAR 28.102-1 when checked — with other payment protections required for contracts over $35,000 up to that figure.\n\nThe payment bond is a promise by a surety that laborers, subs and suppliers will be paid. Who can claim on it:\n• A first-tier sub or supplier (contract directly with the prime) may sue on the bond if not paid in full within 90 days after its last labor or material.\n• A second-tier sub or supplier (contract with a sub, none with the prime) must first give the prime written notice within 90 days from the last day it furnished labor or material, stating the amount with substantial accuracy and who it was furnished for. Notice must be sent in a way that gives third-party proof of delivery.\n• Any suit must be brought no later than one year after the last labor or material.\n\nWhich deadline applies, and when the \"last day\" was, are legal questions — get counsel involved early, not on day 85."
    },
    {
      heading: 'State and local jobs: Little Miller Acts',
      text:
        "Every state has its own payment-bond statute for state and local public works, often called Little Miller Acts. Bond thresholds, notice deadlines, who may claim and how notice is served differ from state to state and sometimes by type of public owner. Liens on public property are generally not available, so the bond is again the remedy.\n\nFor every public job, find out at the start: who the owner is (federal, state, local), whether a payment bond was posted, the surety's name and the bond number. Ask the prime for a copy of the bond. Without it, the client may not know where to send notice."
    },
    {
      heading: 'The dated records that protect the claim',
      text:
        "Bond rights are lost on dates. The bookkeeper is often the person holding the evidence. For each public job, keep:\n• The subcontract, the bond copy (surety and bond number) and the owner type.\n• The date the client last furnished labor or material, from daily logs, timesheets and delivery tickets — not from the invoice date.\n• Every pay app with date sent and how, every payment with date received, and any withholding notice.\n• Waivers signed, with amounts and periods covered.\n• A running aging of what is unpaid by job, including retainage.\n\nA simple monthly review: for each job, how many days since last work, and how much is unpaid? If any job has unpaid amounts and the last day of work is getting old, tell the owner in writing and suggest they speak to a construction attorney. The bookkeeper flags the date; the lawyer sends the notice."
    }
  ],
  caseLink:
    "In the live case, for the current or most recent public job: who is the owner, was a payment bond posted, and does the client have the surety and bond number? Was the client a first-tier sub? Find the last date the client furnished labor or material, the dates of each pay app and payment, and what is still unpaid. Which deadline would you flag, and to whom?",
  resources: [
    { label: 'FAR 52.232-27 — Prompt Payment for Construction Contracts', url: 'https://www.acquisition.gov/far/52.232-27' },
    { label: '31 U.S.C. 3905 — Payment provisions relating to construction contracts', url: 'https://www.law.cornell.edu/uscode/text/31/3905' },
    { label: '40 U.S.C. 3133 — Miller Act rights of persons furnishing labor or material', url: 'https://www.law.cornell.edu/uscode/text/40/3133' },
    { label: 'FAR 28.102-1 — When performance and payment bonds are required', url: 'https://www.acquisition.gov/far/28.102-1' },
    { label: 'FAR 32.905 — Payment documentation and process (proper invoice)', url: 'https://www.acquisition.gov/far/32.905' }
  ],
  practice: [
    {
      id: 'l3-paid-p1',
      prompt: 'On a federal construction job, how long does the prime have to pay the sub for satisfactory work, once the government pays the prime for it?',
      correct: '7 days',
      explanation: 'The payment clause required in every subcontract by FAR 52.232-27 and 31 U.S.C. 3905 sets 7 days from the prime\'s receipt of payment.',
      distractors: [
        { text: '14 days', feedback: '14 days is the government\'s clock to pay the prime\'s progress request, not the prime\'s clock to the sub.' },
        { text: '30 days', feedback: '30 days relates to the government\'s final payment to the prime. The prime-to-sub period is 7 days.' },
        { text: 'Whenever the subcontract says', feedback: 'The subcontract must contain the federal 7-day clause; it cannot simply set its own longer period.' }
      ]
    },
    {
      id: 'l3-paid-p2',
      prompt: 'The prime pays a sub late on a federal job. Who owes the interest penalty?',
      correct: 'The prime',
      explanation: 'The statute says the prime\'s interest obligation to a sub is not an obligation of the United States.',
      distractors: [
        { text: 'The government', feedback: 'The government is expressly not liable for the prime\'s interest penalty to subs.' },
        { text: 'The surety, automatically', feedback: 'The interest is the prime\'s contractual obligation; a bond claim is a separate route for unpaid amounts.' }
      ]
    },
    {
      id: 'l3-paid-p3',
      prompt: 'A second-tier supplier sold materials to a sub and was never paid. What must it do to keep its Miller Act rights?',
      correct: 'Give the prime written notice within 90 days of the last day it furnished material',
      explanation: 'Someone with no contract with the prime must give that notice, stating the amount and who it supplied, by a method with third-party proof of delivery.',
      distractors: [
        { text: 'File a mechanic\'s lien on the federal building', feedback: 'Federal property cannot be liened. The payment bond is the remedy.' },
        { text: 'Nothing; it can sue any time within one year', feedback: 'The one-year suit limit applies, but a second-tier claimant must first give the 90-day notice.' }
      ]
    },
    {
      id: 'l3-paid-p4',
      prompt: 'Which date starts the Miller Act clocks?',
      correct: 'The last day the claimant furnished labor or material',
      explanation: 'Both the 90-day notice and the one-year suit limit run from the last labor or material furnished — so field records matter more than invoice dates.',
      distractors: [
        { text: 'The date of the last invoice', feedback: 'Invoice dates are not the trigger. The last day of work or delivery is.' },
        { text: 'The date the job was finished by the prime', feedback: 'The clock runs from the claimant\'s own last labor or material.' }
      ]
    }
  ],
  check: [
    {
      id: 'l3-paid-c1',
      prompt: 'Under FAR 52.232-27, when is a progress payment due from the government to the prime?',
      correct: '14 days after the designated billing office receives a proper payment request',
      explanation: 'The clock runs from receipt of a proper request, which is why incomplete pay apps delay everyone.',
      distractors: [
        { text: '7 days after the work is done', feedback: '7 days is the prime\'s time to pay the sub after being paid.' },
        { text: '30 days after the request is sent', feedback: 'Progress payments are due in 14 days from receipt of a proper request.' }
      ]
    },
    {
      id: 'l3-paid-c2',
      prompt: 'The prime withholds $12,000 (made-up) from the sub. What must it have done to avoid owing interest on it?',
      correct: 'Given the sub written notice of the amount, the causes and the remedy, with a copy to the contracting officer',
      explanation: 'That notice is what the prompt-payment clause requires for withholding without an interest penalty.',
      distractors: [
        { text: 'Nothing, if the subcontract says pay-when-paid', feedback: 'The withholding-notice rule comes from the flowed-down federal clause.' },
        { text: 'Called the sub to explain', feedback: 'The notice must be written and copied to the contracting officer.' }
      ]
    },
    {
      id: 'l3-paid-c3',
      prompt: 'Why do Miller Act payment bonds exist on federal construction?',
      correct: 'Because subs and suppliers cannot place mechanic\'s liens on federal property',
      explanation: 'The bond gives unpaid laborers, subs and suppliers a surety to claim against in place of a lien.',
      distractors: [
        { text: 'To guarantee the prime finishes the work', feedback: 'That is the performance bond. The payment bond protects those who supply labor and material.' },
        { text: 'To replace the prompt-payment rules', feedback: 'They work together; the bond is the remedy when payment does not come.' }
      ]
    },
    {
      id: 'l3-paid-c4',
      prompt: 'A client is a sub on a county road job. Where do the payment-bond notice deadlines come from?',
      correct: "That state's public-works payment bond law (a Little Miller Act) and the bond itself",
      explanation: 'State and local jobs fall under state statutes, which differ. Get a copy of the bond and check the state rule with counsel.',
      distractors: [
        { text: 'The federal Miller Act', feedback: 'The Miller Act covers federal contracts. A county job falls under state law.' },
        { text: 'The client can file a lien instead', feedback: 'Liens on public property are generally not available; the bond is the usual remedy.' }
      ]
    },
    {
      id: 'l3-paid-c5',
      type: 'written',
      prompt: 'Write the note you would send the owner of a client that has not been paid on a federal job.',
      scenario:
        'Made-up figures: the client is a first-tier sub. $58,000 unpaid on two pay apps, plus $22,000 retainage. The prime says it "hasn\'t been paid yet" but has sent no written withholding notice. Field logs show the crew\'s last day on site was 70 days ago.',
      modelAnswer:
        "Hi — on the federal job, $58,000 from two pay apps plus $22,000 retainage is unpaid. Under the prompt-payment clause in the subcontract, the prime must pay within 7 days after the government pays it, and may only withhold if it sends a written notice of the amount, reasons and remedy, copied to the contracting officer. We have no such notice, so I suggest asking the prime in writing when it was paid for each pay app and, if it is withholding, for the notice. More urgent: our records show the last day of work was 70 days ago. As a first-tier sub you may have rights against the prime's payment bond, and those rights have deadlines — a suit must be filed within one year of the last work, and there are 90-day rules. Please talk to a construction attorney this week. I've attached the pay apps with dates sent, the payment history, the field log showing the last day on site, and the bond details we have.",
      keyPoints: [
        'States the unpaid amounts, including retainage, by source',
        'Cites the 7-day rule and the written withholding-notice requirement',
        'Suggests a written request to the prime for payment dates or a notice',
        'Flags the last-day-of-work date and the bond deadlines',
        'Refers the owner to a construction attorney promptly',
        'Attaches the dated records'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'prompt-payment-act',
    term: 'Prompt Payment Act',
    aka: ['prompt payment', 'PPA', 'FAR 52.232-27', '31 U.S.C. 3901'],
    meaning:
      'Federal law (31 U.S.C. 3901 and following) setting when agencies pay contractors and, for construction, requiring every subcontract to include a 7-day payment clause and an interest-penalty clause, passed down to lower tiers. FAR 52.232-27 (Jan 2017) puts it into construction contracts: progress payments 14 days after a proper request is received.',
    inSoftware: 'Track per pay app: date sent, date the prime was paid (if known), date received. Days-to-pay by job is the report.',
    whyItMatters: 'Gives the sub a deadline and interest on late payment, and requires written notice before the prime withholds.',
    subjects: ['bonds', 'bookkeeping'],
    stages: ['get-paid'],
    seeAlso: ['proper-invoice']
  },
  {
    id: 'proper-invoice',
    term: 'Proper invoice',
    aka: ['proper payment request'],
    meaning: 'An invoice that contains everything FAR 32.905 and the contract require. The government\'s payment clock runs only from a proper invoice; improper ones are returned within 7 days with reasons.',
    whyItMatters: 'A sub\'s incomplete pay app delays the prime\'s proper request and so the sub\'s own payment.',
    subjects: ['bookkeeping'],
    stages: ['invoice', 'get-paid'],
    seeAlso: ['prompt-payment-act']
  },
  {
    id: 'miller-act',
    term: 'Miller Act',
    aka: ['40 U.S.C. 3131-3134', 'Miller Act payment bond', 'payment bond claim'],
    meaning:
      'Federal law requiring performance and payment bonds on federal construction contracts above a set amount ($150,000 per FAR 28.102-1 as checked, Dec 2026). Unpaid first-tier subs and suppliers may sue on the payment bond after 90 days; second-tier claimants must first give the prime written notice within 90 days of their last labor or material. Suit within one year of last labor or material.',
    inSoftware: 'Keep the surety name and bond number on the job record, and the last date labor or material was furnished.',
    whyItMatters: 'It replaces liens on federal work. Missing the dates can lose the right to be paid from the bond.',
    subjects: ['bonds'],
    stages: ['award', 'get-paid'],
    seeAlso: ['little-miller-act', 'mechanics-lien']
  },
  {
    id: 'little-miller-act',
    term: 'Little Miller Act',
    aka: ['state payment bond statute', 'public works bond law'],
    meaning: 'A state law requiring payment bonds on state or local public construction. Thresholds, notice deadlines and who may claim vary by state.',
    whyItMatters: 'On state and local public jobs it usually takes the place of lien rights, with its own deadlines.',
    subjects: ['bonds'],
    stages: ['award', 'get-paid'],
    seeAlso: ['miller-act']
  },
  {
    id: 'mechanics-lien',
    term: "Mechanic's lien",
    aka: ['construction lien', 'materialman\'s lien', 'lien'],
    meaning: 'A claim against private real property by someone unpaid for labor or materials that improved it. Rules are set by each state. Not available against federal property and generally not against public property.',
    whyItMatters: 'Private-job habits do not carry over: on public jobs the remedy is the payment bond, with different deadlines.',
    subjects: ['bonds'],
    stages: ['get-paid'],
    seeAlso: ['miller-act', 'little-miller-act']
  }
];
