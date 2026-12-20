// Sources checked (2026-12-16):
//   https://www.irs.gov/instructions/i1099mec  (Form 1099-NEC box 1: $2,000 threshold for
//     2026 payments; "including payment for parts or materials used to perform the services
//     if supplying the parts or materials was incidental"; payments to corporations generally
//     exempt; due January 31)
//   https://quickbooks.intuit.com/learn-support/en-us/help-article/vendor-management/applying-vendor-credits/L5WWJm80b_US_en_US
//   https://quickbooks.intuit.com/learn-support/en-us/help-article/vendor-credits/enter-refund-vendor/L2y1KARni_US_en_US
//
// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.

// Level 1, lesson 7 — see PLANNING.md.
export const lesson = {
  id: 'l1-materials-fronted-to-subs',
  title: 'Materials or cash fronted to a sub',
  subject: 'bookkeeping',
  part: 'l1',
  stage: 'mobilize',
  order: 7,
  summary:
    'When the company buys materials or hands cash to a sub who cannot afford to start, the books must say which of three things it was — an advance the sub owes back, the company\'s own job cost, or a backcharge against the sub\'s invoice — and track it until it is recovered or written off.',
  terms: ['advance-to-subcontractor', 'backcharge', 'form-w-9'],
  sections: [
    {
      heading: 'Three different things that look the same in the bank',
      text:
        "A charge at the supply house for lumber a sub will install, or a transfer to a sub before the job starts, looks the same on a bank statement every time. In the books it can be one of three things, and the agreement decides which:\n\n• An advance: the sub owes it back, usually by having it taken off their invoice. Until then it is money owed to the company — an asset, not a cost.\n• The company's own job cost: the deal is that the company supplies the materials and the sub supplies labor only. The materials are simply a cost of the job, and the sub's invoice should not include them.\n• A backcharge: the sub's price included the materials (or the work), the company ended up paying for them, so the company deducts that amount from what it owes the sub.\n\nThe advance and the backcharge end in the same place — a smaller payment to the sub — but they start differently. An advance is agreed before the money goes out; a backcharge usually comes after the fact."
    },
    {
      heading: 'Get the agreement in writing first',
      text:
        "Most of the trouble with fronted materials comes from nobody writing down what was agreed. Before (or the day) the company fronts anything, get a short note or email the sub answers \"agreed\":\n\n• What was fronted — materials list or cash amount, the date, the job\n• Whether the sub's price already includes those materials\n• How it will be recovered — deducted from the next invoice, from the final invoice, or repaid\n• What happens if the job stops before the work is done\n\nKeep it with the supplier receipt. That page is what turns a guess into a supported entry, and it is what the CPA and a surety will ask for if the balance is still open at year end."
    },
    {
      heading: 'Recording an advance in QBO',
      text:
        "1. Create an Other Current Asset account, for example \"Advances to Subcontractors\". One account is enough; use the sub as the name on each line so a report can show the balance by sub.\n2. Record the supplier purchase or the cash transfer to that asset account — not to Materials or Subcontractors expense. Put the Project on the line so it is easy to find later.\n3. When the sub's invoice arrives, enter the bill for the full invoice, coded to subcontractor cost on the Project as usual.\n4. Recover the advance on the same bill with a second, negative line to the Advances asset account — or enter a vendor credit to that asset account and apply it in Pay Bills. Either way, the payment that leaves the bank is the invoice less the advance, and the asset goes back to zero.\n\nThe job then carries the full cost of the sub's work, once, and the advance account shows only what is still outstanding."
    },
    {
      heading: 'Recording a job cost or a backcharge',
      text:
        "Company-supplied materials: code the purchase straight to materials cost on the Project. Check the sub's invoice when it comes in — if it bills for the same materials, that is a billing error to send back, not something to absorb.\n\nBackcharge: enter the sub's bill for the full amount they invoiced. Then enter a vendor credit to the sub for the backcharge, coded to the same subcontractor cost account and Project (so the job's sub cost comes down to what the work actually cost), and apply the credit to the bill in Pay Bills. Attach the backcharge notice you sent the sub.\n\nThe test for every method is the same: the job shows each dollar of cost once, and the sub's account in QBO matches the sub's own statement."
    },
    {
      heading: 'What goes on the 1099',
      text:
        "Form 1099-NEC reports what the company paid the sub for services. For payments made in 2026 the reporting threshold is $2,000; payments to a sub that is a corporation (including an LLC taxed as one) are generally not reportable.\n\n• Advance recovered on the invoice: the sub was generally paid the full invoice — part of it in advance, the rest by check. The advance is not a separate payment on top.\n• Company-supplied materials: the sub billed and was paid for labor only, so that is what they were paid.\n• Backcharge: the sub was paid the invoice less the backcharge.\n\nWatch the software here: QBO's 1099 figures come from payments to the sub in the accounts you map for 1099s. A bill netted against an advance, or a cash advance coded to an asset account, can make QBO's total differ from what the sub was actually paid. Before filing, tie each sub's 1099 amount to their invoices, the checks and the advances applied. If an unusual case comes up — an advance the sub kept and never earned, for example — decide it the way the next section shows before you file the 1099s."
    },
    {
      heading: 'When it is never recovered',
      text:
        "Sometimes the sub walks off or the job ends before the advance is earned. Do not leave the balance sitting in the asset account for years, and do not quietly move it to an expense.\n\n• Follow up in writing and keep the record.\n• At year end, list every open advance with its age and what the sub has said.\n• When you prepare the return, decide the treatment with the owner once they call it uncollectible:\n  – A real advance the sub owed back, where written collection efforts have failed: a business bad debt, deducted in the year it became worthless. Keep the agreement and the follow-ups as proof.\n  – The owner agrees the sub earned it (work done, materials used on the job): it is job cost on that Project, and it counts toward that sub's 1099-NEC for the year it was paid.\n  – Either way, write down which one and why. Don't leave it on the balance sheet, and don't write it off without the paper trail.\n\nA surety reading the balance sheet discounts old receivables from subs. A large, stale \"Advances to Subcontractors\" balance reads as money the company is unlikely to see again."
    }
  ],
  caseLink:
    'In the live case, find every time materials or cash were fronted to a sub this year. For each: was there any agreement, written or not? Was it taken off the sub\'s invoice, repaid, or never recovered? Where is it booked right now? List the open ones and the question you will ask the owner about each.',
  resources: [
    { label: 'IRS — Instructions for Forms 1099-MISC and 1099-NEC', url: 'https://www.irs.gov/instructions/i1099mec' },
    {
      label: 'Intuit — Apply vendor credits in QuickBooks Online',
      url: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/vendor-management/applying-vendor-credits/L5WWJm80b_US_en_US'
    },
    {
      label: 'Intuit — Enter vendor credits and refunds in QuickBooks Online',
      url: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/vendor-credits/enter-refund-vendor/L2y1KARni_US_en_US'
    }
  ],
  practice: [
    {
      id: 'l1-materials-p1',
      prompt:
        'The company buys $1,800 of drywall for a sub, who agrees in a text that it will come off their invoice. Where does the $1,800 go when it is paid?',
      correct: 'An Other Current Asset account such as Advances to Subcontractors',
      explanation:
        'The sub owes it back, so until it is recovered it is money owed to the company — an asset. The cost lands on the job when the sub\'s full invoice is entered.',
      distractors: [
        {
          text: 'Materials cost on the Project',
          feedback:
            'The sub\'s invoice will include those materials. Booking them as job cost now and then the full invoice later would count the drywall twice.'
        },
        {
          text: 'Subcontractor expense, since it is for the sub',
          feedback:
            'The sub has not done the work yet and owes the money back. Expensing it now overstates cost until the invoice arrives — and then double-counts.'
        },
        {
          text: 'Shareholder distributions, until it is sorted out',
          feedback: 'Distributions are payments to the owner. Parking a sub\'s advance there misstates equity.'
        }
      ]
    },
    {
      id: 'l1-materials-p2',
      prompt:
        'The sub then invoices $6,000 for the job. The $1,800 advance is still on the books. What should the bill and payment look like?',
      correct: 'Bill for $6,000 to sub cost on the Project, $1,800 recovered against the advance account, $4,200 paid',
      explanation:
        'The job carries the full $6,000 of sub cost once. The advance is cleared by a negative line or an applied vendor credit, and only the difference leaves the bank.',
      distractors: [
        {
          text: 'Bill for $4,200, since that is what is paid',
          feedback:
            'Then the job shows only $4,200 of sub cost and the $1,800 sits in the asset account forever. The job cost is understated and the advance never clears.'
        },
        {
          text: 'Bill for $6,000 and pay $6,000; the advance stays as a reminder',
          feedback: 'That pays the sub $1,800 too much and leaves a balance the sub has already used up.'
        }
      ]
    },
    {
      id: 'l1-materials-p3',
      prompt:
        'The subcontract was labor only: the company supplies all materials. The sub\'s invoice includes a line for materials. What is the right move?',
      correct: 'Send the invoice back; the materials are already the company\'s job cost',
      explanation:
        'With company-supplied materials, the purchase is coded straight to the job. A sub billing for the same materials is a billing error, not something to pay or absorb.',
      distractors: [
        {
          text: 'Pay it and code the materials line to the advance account',
          feedback: 'Nothing was advanced. Paying it means paying twice for the same materials.'
        },
        {
          text: 'Pay it, then backcharge the sub next month',
          feedback: 'Paying an invoice you already know is wrong and fixing it later only creates more entries and more argument. Correct it before paying.'
        }
      ]
    },
    {
      id: 'l1-materials-p4',
      prompt: 'Which document turns a fronted-materials entry from a guess into something a CPA can rely on?',
      correct: 'A short written agreement the sub accepted, kept with the supplier receipt',
      explanation:
        'The receipt proves what was bought. The agreement proves whose cost it was and how it would be recovered — which is what decides the entry.',
      distractors: [
        {
          text: 'The bank statement showing the payment',
          feedback: 'The bank shows that money left. It cannot show whether the sub owes it back.'
        },
        {
          text: 'The sub\'s Form W-9',
          feedback: 'The W-9 identifies the sub for 1099 reporting. It says nothing about the materials deal.'
        }
      ]
    }
  ],
  check: [
    {
      id: 'l1-materials-c1',
      prompt: 'What is the difference between an advance and a backcharge?',
      correct: 'An advance is agreed before the money goes out; a backcharge is usually a deduction made after the fact',
      explanation:
        'Both end in a smaller payment to the sub, but an advance is a planned loan against future work, while a backcharge recovers a cost the company ended up paying for the sub.',
      distractors: [
        {
          text: 'An advance is a job cost; a backcharge is an asset',
          feedback: 'An unrecovered advance is the asset. A backcharge reduces the sub cost on the job.'
        },
        {
          text: 'There is no difference in the books',
          feedback: 'The entries differ: an advance goes through an asset account first; a backcharge is a vendor credit against sub cost.'
        }
      ]
    },
    {
      id: 'l1-materials-c2',
      prompt:
        'A sub (a sole proprietor) invoiced $9,000 in 2026. Earlier, the company had advanced the sub $2,000 in cash; it recovered that advance against the invoice and paid $7,000 by check. Generally, what was the sub paid for their services?',
      correct: '$9,000 — part in advance, part by check',
      explanation:
        'The advance was paid to the sub earlier and then counted toward the invoice. Together, the sub received $9,000 for the work. Materials bought from a supplier for the sub, rather than cash to the sub, can be a different answer — confirm with the CPA.',
      distractors: [
        {
          text: '$7,000, the check amount',
          feedback: 'The $2,000 advance was also paid to the sub. Leaving it out understates what they received.'
        },
        {
          text: '$11,000, the check plus the advance plus the invoice difference',
          feedback: 'That counts the advance twice. The advance is part of the $9,000, not on top of it.'
        }
      ]
    },
    {
      id: 'l1-materials-c3',
      prompt: 'In QBO, how do you apply a backcharge to a sub\'s bill?',
      correct: 'Enter a vendor credit to the sub on the same Project and apply it to the bill in Pay Bills',
      explanation:
        'The vendor credit lowers the sub cost on the job and the amount owed. Applied in Pay Bills, only the net amount leaves the bank.',
      distractors: [
        {
          text: 'Edit the sub\'s bill down to the net amount',
          feedback: 'Then the bill no longer matches the sub\'s invoice, and there is no record of the backcharge you can show either side.'
        },
        {
          text: 'Record the backcharge as income on the Project',
          feedback: 'A backcharge is not revenue from the customer. It reduces what the job cost.'
        }
      ]
    },
    {
      id: 'l1-materials-c4',
      prompt:
        'At year end, "Advances to Subcontractors" has a $3,500 balance from a sub who left a job in March and has not answered since. What does the bookkeeper do?',
      correct: "List it with its age and history, then decide bad debt or job cost with the owner and write down why",
      explanation:
        "A stale advance should not sit unexplained. When you prepare the return, the treatment is your call with the owner — a bad debt if collection failed, job cost if the sub earned it — backed by the paper trail.",
      distractors: [
        {
          text: 'Move it to subcontractor expense with a journal entry',
          feedback: 'Maybe, but not by reflex. First decide whether it is a bad debt or a job cost, with the owner, and keep the record.'
        },
        {
          text: 'Leave it; it is still technically owed',
          feedback: 'A surety discounts old receivables like this. Leaving it unexamined overstates assets.'
        }
      ]
    },
    {
      id: 'l1-materials-c5',
      type: 'written',
      prompt:
        'Write the short agreement (email or text) you would ask the owner to send a sub before fronting materials, and say how you will book it.',
      scenario:
        'A regular sub cannot afford the tile for a bathroom job. The owner plans to buy $2,400 of tile at the supply house today. The sub\'s quoted price of $7,000 includes materials.',
      modelAnswer:
        "Message to the sub: \"Confirming: today we're buying the tile for the [job] bathroom, $2,400, receipt attached. Your $7,000 price includes materials, so we'll take the $2,400 off your invoice for this job. If the job stops before you finish, you'll repay whatever hasn't been earned. Reply 'agreed' to confirm.\"\n\nBooking: the $2,400 purchase goes to Advances to Subcontractors (Other Current Asset), with the sub's name and the Project on the line. When the $7,000 invoice comes in, I enter it in full to sub cost on the Project, recover the $2,400 with a negative line to the advance account (or an applied vendor credit), and pay $4,600. The receipt and the reply go on the transaction.",
      keyPoints: [
        'States what was fronted, how much, when and for which job',
        'Says the sub\'s price already includes the materials',
        'Says how it is recovered — deducted from the invoice',
        'Covers what happens if the job stops early',
        'Books the purchase to an advance (asset) account, not to job cost',
        'Enters the sub\'s invoice in full and nets the advance against it, keeping the documents'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'advance-to-subcontractor',
    term: 'Advance to a subcontractor',
    aka: ['sub advance', 'fronted materials', 'advance against invoice'],
    meaning:
      'Cash, or materials bought on a sub\'s behalf, that the company provides before the sub has earned it, on the understanding that the sub will repay it — usually by having it deducted from their invoice.',
    inSoftware:
      'An Other Current Asset account (for example "Advances to Subcontractors"), with the sub named on each line. Cleared by a negative line on the sub\'s bill or an applied vendor credit.',
    whyItMatters:
      'Booked as a cost when it is really owed back, it overstates job cost now and double-counts when the full invoice arrives. Left unrecovered, it becomes a stale receivable a surety will discount.',
    subjects: ['bookkeeping'],
    stages: ['mobilize', 'get-paid'],
    seeAlso: ['backcharge', 'form-w-9']
  },
  {
    id: 'backcharge',
    term: 'Backcharge',
    aka: ['back charge', 'back-charge', 'chargeback to sub'],
    meaning:
      'A deduction a contractor makes from what it owes a sub, to recover a cost it paid that was the sub\'s responsibility — materials, cleanup, rework or damage.',
    inSoftware:
      'A vendor credit to the sub, coded to the same sub cost account and Project, applied to the sub\'s bill in Pay Bills. Attach the notice sent to the sub.',
    whyItMatters:
      'Without a written notice and a clean entry, backcharges turn into disputes — and the sub\'s account in QBO stops matching the sub\'s own statement.',
    subjects: ['bookkeeping'],
    stages: ['mobilize', 'get-paid', 'close-out'],
    seeAlso: ['advance-to-subcontractor']
  }
];
