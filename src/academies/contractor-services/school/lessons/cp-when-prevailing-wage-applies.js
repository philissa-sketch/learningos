// Sources checked (2026-12-16):
//   https://www.dol.gov/agencies/whd/government-contracts/construction
//     (DBA: federal contracts "in excess of $2,000" for construction, alteration or repair;
//     Related Acts reach federally assisted construction; WDs on SAM.gov; 2023 final rule
//     effective Oct 23, 2023; June 24, 2024 preliminary injunction against three provisions —
//     material supplier distinction in 5.2, delivery-truck-driver onsite time, operation-of-law
//     in 5.5(e); rest of the rule in effect)
//   https://www.dol.gov/agencies/whd/fact-sheets/66-dbra  (laborers and mechanics on the site
//     of the work; WDs on SAM.gov and incorporated in the contract; posting WD and WH-1321;
//     weekly pay; misclassification as a common issue; debarment for three years)
//   https://www.dol.gov/agencies/whd/fact-sheets/66E-DBRA-compliance-fringe-benefit-requirements
//     (fringe met in cash or bona fide plans or a mix; annualization; unfunded plans need
//     prior DOL approval; benefits required by other law are not creditable)
//   https://www.law.cornell.edu/cfr/text/29/5.5  (29 CFR 5.5(a) contract clauses, prime
//     responsible for subs' compliance)
//   https://www.acquisition.gov/far/52.222-11  (Subcontracts (Labor Standards) — flow-down list)
//   https://www.dol.gov/agencies/whd/state/prevailing-wages  (state prevailing wage laws vary
//     widely; not all states have them)
//   https://sam.gov/content/wage-determinations/resources/dba-conformances  (conformance, SF-1444)
//
// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.

// Certified payroll, lesson 1 — see PLANNING.md.
export const lesson = {
  id: 'cp-when-prevailing-wage-applies',
  title: 'When prevailing wage applies: Davis-Bacon and the Related Acts',
  subject: 'bookkeeping',
  part: 'cp',
  stage: 'award',
  order: 1,
  summary:
    'Which construction jobs carry federal prevailing-wage rules, who on the job is covered, how to read a wage determination from SAM.gov, how fringe benefits count, where state prevailing-wage laws come in, and how a subcontractor finds out it is covered.',
  terms: [
    'davis-bacon-act',
    'prevailing-wage',
    'wage-determination',
    'bona-fide-fringe-benefit',
    'flow-down-clause',
    'conformance-request'
  ],
  sections: [
    {
      heading: 'Why this is not ordinary payroll',
      text:
        "Regular payroll asks: what did we agree to pay this person, and what must we withhold? Prevailing-wage payroll adds a floor set by the government for each kind of work on that job — and the obligation to prove, every week, that every covered worker got at least that floor.\n\nThe floor does not come from the employee's pay rate in the payroll system. It comes from the contract. That is why the bookkeeper needs to know, at award, whether a job is covered — before the first payroll on it runs."
    },
    {
      heading: 'Which jobs are covered',
      text:
        "The Davis-Bacon Act covers contracts with the federal government (or the District of Columbia) in excess of $2,000 for construction, alteration or repair — painting and decorating included — of public buildings or public works.\n\nThe Davis-Bacon Related Acts extend the same labor standards to construction the federal government helps pay for through grants, loans, loan guarantees or insurance — for example, under the Federal-Aid Highway Acts, the Housing and Community Development Act, and the Federal Water Pollution Control Act. So a city or state job can be covered because of where its money came from, even though no federal agency signed the contract.\n\nThe 2023 final rule (\"Updating the Davis-Bacon and Related Acts Regulations\", effective October 23, 2023) changed how rates are set and kept current and tightened several contract-clause rules. A court has blocked three of its provisions since June 2024 — the treatment of material suppliers, delivery truck drivers' time on site, and the rule that the clauses apply \"by operation of law\" even when left out of a contract. The rest is in effect. Check DOL's page for the current status before relying on those three points."
    },
    {
      heading: 'Who is covered: laborers and mechanics, at every tier',
      text:
        "The rules protect laborers and mechanics working on the site of the work — the people doing the physical construction. Office staff and owners doing purely management work generally are not; supervisors who also do a substantial amount of the physical work can be.\n\nCoverage runs down the whole chain. The prime contractor and every subcontractor, at every tier, must pay their own laborers and mechanics the prevailing wage. The prime is responsible for its subs' compliance, so primes pass the obligation down in writing and check it.\n\nPay is set by the work actually done, not by job title. A worker who spends the morning as a laborer and the afternoon running equipment is owed each classification's rate for those hours — and the hours must be recorded that way, or the higher rate is owed for all of them."
    },
    {
      heading: 'Reading a wage determination',
      text:
        "A wage determination is the schedule of minimum rates for a county (or group of counties) and type of construction — building, residential, heavy or highway. DOL publishes them on SAM.gov, and the contracting agency puts the right one into the contract. The one in your contract is the one that applies, not whatever is on SAM.gov today.\n\nEach line gives a classification (for example, Laborer: Common, Electrician, Painter: Brush) with a basic hourly rate and a fringe benefit rate. The determination's number and modification number identify it on the certified payroll.\n\nIf the job needs a classification that is not on the determination, the contractor does not just pick the closest rate. A conformance request (on Standard Form 1444) goes through the contracting officer to DOL to add the classification and its rate. The wage determination and the Davis-Bacon poster (WH-1321) must also be posted on the job site where workers can see them."
    },
    {
      heading: 'Fringe benefits: cash or bona fide plans',
      text:
        "The prevailing wage is the basic rate plus the fringe rate. The fringe part can be met three ways:\n\n• All in cash: pay the fringe amount as extra hourly wages.\n• Through bona fide fringe benefits: contributions to, or costs of, a plan such as health insurance or a retirement plan, under a legally enforceable plan.\n• A mix of both.\n\nMade-up example: the determination says $27.00 basic plus $14.00 fringe ($41.00 total). The company could pay $41.00 in cash; or $27.00 plus $14.00 an hour in plan contributions; or $35.00 cash plus $6.00 in plan contributions.\n\nLimits to know: benefits required by other law (workers' comp, for instance) cannot be credited; the contractor's own administrative costs cannot be credited; an unfunded plan needs DOL's prior approval; and plan credit is generally annualized — the cost is spread over all hours the worker worked, covered and not, so it cannot all be loaded onto the government job. Fringe credit is a place to involve the CPA or plan administrator before relying on it."
    },
    {
      heading: 'State prevailing wage — a separate layer',
      text:
        "Many states, and some cities and counties, have their own prevailing-wage laws for state- and locally funded public work. They differ widely: some have no threshold, others apply only above a set contract size; their rates, forms, filing systems and penalties are their own. Some states have no such law at all.\n\nA job can be covered by state law alone, by Davis-Bacon alone, or by both — for example, a state project with federal funding. When both apply, the company must meet both sets of rules, which in practice means meeting the higher rate for each classification and filing whatever each agency requires. Confirm with the contracting agency."
    },
    {
      heading: 'How a sub finds out — and what the bookkeeper does at award',
      text:
        "A subcontractor usually never sees the government's contract. It learns it is covered from its own subcontract: the prime must flow the labor-standards clauses down to every subcontract for construction — for federal contracts, the FAR's Subcontracts (Labor Standards) clause lists them — along with the wage determination.\n\nWhen the company is awarded a public job, the bookkeeper asks for, and files:\n\n• The subcontract's labor-standards clauses, or written confirmation from the prime that the job is not prevailing wage\n• The wage determination (number and modification) attached to the prime contract\n• Which classifications the company's workers will work in, and their rates\n• How the prime wants certified payrolls — format, portal, deadline\n\nIf the subcontract says nothing and the job is public, ask the prime in writing. Unanswered, this is the most expensive question in the job."
    }
  ],
  caseLink:
    'The live case has not yet said whether its government jobs are federal, state or local, or prevailing-wage. Write the questions you will ask the owner (and, through them, the prime) to find out for each current or upcoming job: who is the end owner, where does the money come from, what labor-standards clauses and wage determination are in the subcontract, and how the prime wants payrolls submitted. Note whether the company has its own employees on site or only subs.',
  resources: [
    {
      label: 'DOL Wage and Hour Division — Construction (Davis-Bacon and Related Acts)',
      url: 'https://www.dol.gov/agencies/whd/government-contracts/construction'
    },
    { label: 'DOL Fact Sheet #66 — The Davis-Bacon and Related Acts', url: 'https://www.dol.gov/agencies/whd/fact-sheets/66-dbra' },
    {
      label: 'DOL Fact Sheet #66E — DBRA fringe benefit requirements',
      url: 'https://www.dol.gov/agencies/whd/fact-sheets/66E-DBRA-compliance-fringe-benefit-requirements'
    },
    { label: 'SAM.gov — Wage determinations', url: 'https://sam.gov/content/wage-determinations' },
    { label: 'DOL — State prevailing wage laws', url: 'https://www.dol.gov/agencies/whd/state/prevailing-wages' }
  ],
  practice: [
    {
      id: 'cp-prevailing-p1',
      prompt:
        'A city repaves a street using federal highway grant money. The city, not a federal agency, signed the prime contract. Can Davis-Bacon labor standards apply?',
      correct: 'Yes — the Related Acts cover federally assisted construction',
      explanation:
        'The Related Acts carry Davis-Bacon labor standards to construction the federal government helps fund, such as under the Federal-Aid Highway Acts. Who signed the contract does not settle it.',
      distractors: [
        {
          text: 'No — only contracts signed by a federal agency are covered',
          feedback: 'That describes the Davis-Bacon Act itself. The Related Acts reach federally funded work contracted by states and cities.'
        },
        {
          text: 'Only if the city has its own prevailing-wage law',
          feedback: 'A local law is a separate layer. Federal funding can bring Davis-Bacon in on its own.'
        }
      ]
    },
    {
      id: 'cp-prevailing-p2',
      prompt:
        'One of the company\'s employees spends four hours as a laborer and four hours operating a skid steer on a covered job. How are the hours paid and recorded?',
      correct: 'Each classification\'s rate for the hours in it, with the hours recorded by classification',
      explanation:
        'Pay follows the work actually done. If the split is not recorded, the higher rate is owed for all the hours.',
      distractors: [
        {
          text: 'The laborer rate for all eight hours, since that is the job title',
          feedback: 'Job title does not set the rate. The operator hours are owed the operator rate.'
        },
        {
          text: 'The average of the two rates for all eight hours',
          feedback: 'There is no averaging. Each classification has its own minimum.'
        }
      ]
    },
    {
      id: 'cp-prevailing-p3',
      prompt:
        'A determination lists $30.00 basic plus $10.00 fringe. The company pays $33.00 an hour and contributes $7.00 an hour to a bona fide health plan. Is the $40.00 total met?',
      correct: 'Yes — cash above the basic rate plus plan contributions can meet the fringe part',
      explanation:
        'The basic rate is met with $30.00 cash; the extra $3.00 cash plus $7.00 in plan contributions covers the $10.00 fringe. (Annualization rules still apply to the plan credit.)',
      distractors: [
        {
          text: 'No — the fringe must be paid entirely into a plan',
          feedback: 'The fringe can be met in cash, in bona fide plans, or a mix.'
        },
        {
          text: 'No — the cash wage must be the full $40.00',
          feedback: 'All-cash is one option, not a requirement.'
        }
      ]
    },
    {
      id: 'cp-prevailing-p4',
      prompt:
        'The company is hired to install a specialty product, and no classification on the wage determination fits the work. What is the right step?',
      correct: 'Ask the prime to request a conformance through the contracting officer',
      explanation:
        'A conformance request (SF-1444) goes through the contracting officer to DOL to add a classification and rate. The contractor does not pick a rate on its own.',
      distractors: [
        {
          text: 'Use the closest classification on the determination',
          feedback: 'If the work truly isn\'t covered by a listed classification, guessing risks underpayment. Conformance is the process.'
        },
        {
          text: 'Pay the company\'s usual rate; it is not covered',
          feedback: 'The worker is still a laborer or mechanic on a covered job. A rate has to be set through conformance.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'cp-prevailing-c1',
      prompt: 'What is the contract threshold above which the Davis-Bacon Act applies to federal construction contracts?',
      correct: 'In excess of $2,000',
      explanation: 'Federal contracts over $2,000 for construction, alteration or repair of public buildings or works are covered.',
      distractors: [
        {
          text: 'In excess of $100,000',
          feedback: '$100,000 is the level at which the Contract Work Hours and Safety Standards Act overtime clauses come in — not Davis-Bacon itself.'
        },
        {
          text: 'There is no threshold',
          feedback: 'Some state laws have none, but the Davis-Bacon Act applies above $2,000.'
        }
      ]
    },
    {
      id: 'cp-prevailing-c2',
      prompt: 'A first-tier sub on a covered federal job brings in its own lower-tier sub. Whose workers must be paid prevailing wage?',
      correct: 'The laborers and mechanics of every contractor and sub on the site, at every tier',
      explanation:
        'Coverage runs down the whole chain, and the upper tiers must flow the clauses down and are answerable for lower-tier compliance.',
      distractors: [
        {
          text: 'Only the prime contractor\'s employees',
          feedback: 'Subcontractors\' laborers and mechanics are covered too.'
        },
        {
          text: 'Only workers of contractors who signed with the government',
          feedback: 'Subs never sign with the government, but their workers are covered through the flow-down clauses.'
        }
      ]
    },
    {
      id: 'cp-prevailing-c3',
      prompt: 'Which wage determination applies to a covered job?',
      correct: 'The one incorporated into the contract',
      explanation:
        'The contracting agency puts a specific determination (and modification) into the contract. That one governs the job, even if SAM.gov later shows a newer one.',
      distractors: [
        {
          text: 'Whatever is current on SAM.gov the week the work is done',
          feedback: 'SAM.gov is where determinations are published, but the contract fixes which one applies.'
        },
        {
          text: 'The state\'s prevailing-wage schedule',
          feedback: 'State schedules are a separate layer. The federal determination comes from the contract.'
        }
      ]
    },
    {
      id: 'cp-prevailing-c4',
      prompt: 'How does a subcontractor usually learn its job is covered by Davis-Bacon?',
      correct: 'From the labor-standards clauses and wage determination flowed down in its subcontract',
      explanation:
        'Primes must flow the clauses down to every construction subcontract. If a public job\'s subcontract says nothing, ask the prime in writing.',
      distractors: [
        {
          text: 'From a notice DOL sends each subcontractor',
          feedback: 'DOL does not notify each sub. The contract chain carries the requirement.'
        },
        {
          text: 'From its payroll software, which flags federal jobs',
          feedback: 'Payroll software only knows what you set up. Coverage comes from the contract.'
        }
      ]
    },
    {
      id: 'cp-prevailing-c5',
      type: 'written',
      prompt:
        'Write the email the bookkeeper would send the prime (through the owner) after the company is awarded its first public subcontract.',
      scenario:
        'The company has just signed a subcontract on a public building renovation. The end owner is a county, and the owner thinks "there may be federal money in it." The subcontract mentions labor standards but no wage determination is attached. The company will have two of its own employees on site.',
      modelAnswer:
        "Hi — thanks for the award on [project]. Before our first payroll on the job, could you confirm: (1) Is the project subject to Davis-Bacon (or Related Acts) labor standards, a state or local prevailing-wage law, or both? (2) Please send the wage determination incorporated in the prime contract, with its number and modification. (3) Our two employees will work as [classifications] — do those match the determination, or will a conformance be needed? (4) How do you want our weekly certified payrolls — WH-347 or another form, a portal, and by what day each week? We'll post the determination and poster on site if you'd like us to. Thank you.",
      keyPoints: [
        'Asks whether federal, state/local or both prevailing-wage rules apply',
        'Asks for the wage determination from the prime contract, with number and modification',
        'Names the classifications the company\'s workers will perform',
        'Raises conformance if a classification may be missing',
        'Asks how, where and when certified payrolls are to be submitted',
        'Sends it before the first payroll on the job'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'davis-bacon-act',
    term: 'Davis-Bacon Act',
    aka: ['Davis-Bacon', 'DBA', 'DBRA', 'Davis-Bacon and Related Acts', 'Related Acts'],
    meaning:
      'The federal law requiring contractors and subcontractors on federal construction contracts over $2,000 to pay their laborers and mechanics at least the locally prevailing wages and fringe benefits set by DOL. The Related Acts extend the same standards to federally assisted construction (grants, loans, loan guarantees, insurance).',
    inSoftware:
      'Nothing in QuickBooks turns on automatically. Covered jobs need their own Projects, pay types for each classification, weekly pay schedules and certified payroll reports.',
    whyItMatters:
      'Coverage reaches every tier of sub. Underpayments can be withheld from contract payments, and serious violations can lead to debarment.',
    subjects: ['bookkeeping'],
    stages: ['bid', 'award', 'get-paid'],
    seeAlso: ['prevailing-wage', 'wage-determination', 'flow-down-clause']
  },
  {
    id: 'prevailing-wage',
    term: 'Prevailing wage',
    aka: ['prevailing rate', 'prevailing wage job', 'PW job'],
    meaning:
      'The minimum hourly wage and fringe benefits that must be paid for each classification of work on a covered public construction job, set by DOL for Davis-Bacon work or by a state or local agency under its own law.',
    inSoftware:
      'Set up as separate pay types (regular and overtime) for each classification and job, so covered hours are paid and reported at the right rate.',
    whyItMatters:
      'The floor comes from the contract, not the employee\'s usual rate. A job can carry federal, state or both sets of rules.',
    subjects: ['bookkeeping'],
    stages: ['bid', 'award', 'get-paid'],
    seeAlso: ['davis-bacon-act', 'wage-determination', 'bona-fide-fringe-benefit']
  },
  {
    id: 'wage-determination',
    term: 'Wage determination',
    aka: ['WD', 'Davis-Bacon wage determination', 'general wage determination', 'wage decision'],
    meaning:
      'DOL\'s schedule of prevailing basic hourly rates and fringe benefits for each classification, by area and type of construction, published on SAM.gov and incorporated into a covered contract.',
    inSoftware:
      'Not in QuickBooks. Keep the contract\'s determination (number and modification) with the job file, and build the pay types from it.',
    whyItMatters:
      'The determination in the contract governs the job. Its number goes on the certified payroll, and it must be posted on site.',
    subjects: ['bookkeeping'],
    stages: ['bid', 'award'],
    seeAlso: ['prevailing-wage', 'conformance-request']
  },
  {
    id: 'bona-fide-fringe-benefit',
    term: 'Bona fide fringe benefit',
    aka: ['fringe credit', 'fringe benefit plan', 'fringes'],
    meaning:
      'A benefit such as health coverage or a pension, provided under a legally enforceable plan, whose contributions or costs can be credited toward the fringe part of a prevailing wage. Benefits required by other law and the contractor\'s own administrative costs do not count.',
    inSoftware:
      'Company-paid retirement and health contributions set up in payroll can feed the fringe section of the certified payroll; cash paid in lieu of fringe is reported separately.',
    whyItMatters:
      'Credit is generally annualized over all hours worked, covered or not, and unfunded plans need DOL approval first. Getting it wrong means underpaying the fringe.',
    subjects: ['bookkeeping'],
    stages: ['award', 'get-paid'],
    seeAlso: ['prevailing-wage']
  },
  
  {
    id: 'conformance-request',
    term: 'Conformance request',
    aka: ['conformance', 'SF-1444', 'additional classification request'],
    meaning:
      'The process for adding a classification and rate that a covered job needs but its wage determination lacks. The contractor starts it; the contracting officer reviews it and sends it to DOL on Standard Form 1444.',
    inSoftware: 'Not in QuickBooks. Once approved, add the new classification\'s pay types.',
    whyItMatters:
      'Paying a guessed rate for unlisted work risks back wages. Conformance sets the rate properly.',
    subjects: ['bookkeeping'],
    stages: ['award', 'mobilize'],
    seeAlso: ['wage-determination']
  }
];
