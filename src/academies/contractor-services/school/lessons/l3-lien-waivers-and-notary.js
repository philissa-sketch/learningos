// Part of this school's lessons — see ../lessons.js for the order, and
// src/kits/self-study/lib/school.js and lib/questions.js for the shapes.
// Every figure is made up. No client names, numbers or documents.
//
// Sources checked (2026-12-16):
// - Georgia SB 315 (2020), as passed — rewrote O.C.G.A. 44-14-366, effective 1 Jan 2021:
//   https://gov.georgia.gov/document/2020-signed-legislation/sb-315/download
// - Georgia SB 143 (2021), as passed — conformed 44-14-366(g)(2) and the affidavit form:
//   https://gov.georgia.gov/document/2021-signed-legislation/sb-143/download
//   (Read from the enacted bills. Later amendments, if any, were not found; check the
//   current O.C.G.A. before relying on exact wording.)
// - GSCCCA, Georgia notary law summary (authority "anywhere within the State of Georgia";
//   disqualified when the notary is a signer of, or a party to, the document; corporate
//   employee/officer/stockholder may notarize for the company but never their own signature):
//   https://www.gsccca.org/notary-and-apostilles/notaries/georgia-notary-law
//   https://www.gsccca.org/notary-and-apostilles/notaries/general-notary-information
// - Miller Act, 40 U.S.C. 3133 (payment bond suits; waiver of the right to sue is void unless
//   written, signed, and made after the labor or material was furnished; 90-day notice for
//   second-tier claimants; suit within one year): https://www.law.cornell.edu/uscode/text/40/3133

// Level 3, lesson 6.
export const lesson = {
  id: 'l3-lien-waivers-and-notary',
  title: 'Lien waivers, sworn statements and where the notary comes in',
  subject: 'notary',
  part: 'l3',
  stage: 'get-paid',
  order: 6,
  summary:
    "What a lien waiver gives up, why the Georgia statutory forms bind the signer before the money clears, why federal jobs use payment releases and the payment bond instead of liens, how to collect waivers from your own subs before paying them, and what a Georgia notary may and may not do with these papers.",
  terms: ['lien-waiver', 'affidavit-of-nonpayment', 'jurat'],
  sections: [
    {
      heading: 'What a lien waiver is for',
      text:
        "On private work, a sub or supplier who is not paid can usually record a lien against the owner's property. Owners and general contractors protect themselves by asking for a lien waiver with each payment: a signed statement that, for the amount paid, the signer gives up lien rights (and often payment bond rights) through a date.\n\nTwo questions sort every waiver:\n• Interim or final — does it cover one progress payment through a date, or everything on the job?\n• Conditional or unconditional — does it only take effect when the money actually arrives, or is it effective as soon as it is signed?\n\nMany states have their own required forms and rules, and they differ a lot. Some (California and Texas, for example) have separate conditional and unconditional forms. Always find out which state's law governs the job."
    },
    {
      heading: "Georgia's statutory forms (worked example)",
      text:
        "Georgia: since 1 January 2021, O.C.G.A. 44-14-366 requires waivers of lien and payment bond rights to substantially follow two statutory forms — the \"Interim Waiver and Release of Lien and Payment Bond Rights Upon Interim Payment\" and the \"Waiver and Release of Lien and Payment Bond Rights Upon Final Payment.\" A waiver in any other form does not waive lien or bond rights.\n\nThings to notice in the Georgia text, as enacted:\n• The waiver covers lien and labor or material bond rights only — not the sub's contract right to be paid.\n• The interim form excepts retainage (\"retained amounts\").\n• The forms carry a signature with (SEAL) and a WITNESS line. They do not have a notary block. Notarization is not what makes them valid; a contract may still ask for it.\n• Once signed, the waiver is binding. It is conclusively effective at the earliest of: actual receipt of the money; a separate signed acknowledgment of payment; or 90 days after signing — unless, within those 90 days, the claimant files an affidavit of nonpayment in the county where the property is.\n\nThe forms read \"upon the receipt of the sum of $___,\" which sounds conditional. In practice it is not: if the money never comes and no affidavit of nonpayment is filed within 90 days, the rights are gone."
    },
    {
      heading: 'The danger: signing before the money clears',
      text:
        "Your client will be asked to sign waivers with every pay application. The trap is signing, sending, and then losing track of whether that payment arrived.\n\nA simple control in the books:\n• Keep a waiver log for each job: date signed, amount, through-date, interim or final, and the date the payment cleared.\n• Each week, compare the log to deposits. Any waiver more than about 60 days old without matching cash is a red flag — in Georgia the 90-day clock is running.\n• Aim to sign a final waiver only once the final payment, including retainage, has cleared — or exchange it for payment. Primes often won't release final payment without the final waiver; when the client must sign first, log it and watch the Georgia 90-day affidavit window. Contract terms are a question for counsel.\n\nIf a payment is missing, the decision to file an affidavit of nonpayment (or a lien) belongs to the owner and their attorney. Your job is to spot it early and say so in writing."
    },
    {
      heading: 'Federal jobs: no liens, so releases and the payment bond',
      text:
        "Federal property cannot be liened. Instead, the Miller Act requires the prime on most federal construction contracts to post a payment bond, and subs and suppliers who are not paid claim against that bond. A sub that has a contract only with another sub (second tier) must give the prime written notice within 90 days of its last work, and a suit on the bond must be filed within one year of the claimant's last labor or material.\n\nBecause there is no lien to waive, primes on federal jobs usually ask for a partial or final payment release under the subcontract instead. Federal law also says a waiver of the right to sue on the Miller Act bond is void unless it is in writing, signed, and made after the labor or material was furnished.\n\nState and local public property usually cannot be liened either; states require payment bonds on public work instead. Whether a Georgia statutory waiver form affects rights on a federal bond is a legal question — read what the release says, and send anything unusual to counsel before your client signs it."
    },
    {
      heading: "Collecting waivers from your client's own subs",
      text:
        "The same tool protects your client when it pays its own subs and suppliers. If a lower-tier sub is unpaid, it may claim against the property (private work) or the prime's bond (public work), and the prime will look to your client.\n\nA paying routine for the bills workflow:\n• No sub payment goes out without the waiver or release for the previous payment on file, and the current one signed against this payment.\n• Match the amount and through-date on the waiver to the bill in QuickBooks; attach the waiver to the bill.\n• For the final payment, collect the final waiver and ask whether the sub's own suppliers are paid.\n• Keep the log with the job's records. Primes and sureties often ask for it at closeout."
    },
    {
      heading: 'Where the notary commission comes in — and its limits',
      text:
        "Georgia: a notary commission gives authority anywhere within the State of Georgia, not only in the county of commission. Acts done outside Georgia are not covered.\n\nWhere it helps a construction practice:\n• Affidavits of nonpayment are sworn: the Georgia form is \"sworn to and executed in the presence of\" a witness and a notary public.\n• Sworn statements primes or owners ask for (for example, sworn statements of who has been paid) and any waiver the contract asks to have notarized.\n\nThe limits (from the GSCCCA's summary of Georgia notary law):\n• You may not notarize a document you signed, or one in which you are a party to the document or transaction.\n• A notary who works for or owns stock in a company may notarize for it, but never their own signature.\n• A notary confirms who signed and that they swore or acknowledged — not that the facts are true or the form is right. Choosing or filling in a legal form for a client is legal advice; leave that to counsel.\n• Good practice beyond the statute: if you stand to gain from the paper — say, your fee depends on it — have another notary do it."
    }
  ],
  caseLink:
    "In the live case, find out how waivers are handled today. Who signs them, on which form, and is anyone checking that each payment cleared after a waiver went out? Are waivers collected from the regular subs before they are paid? List the jobs as federal, state or local, or private, so you know which have lien rights and which rely on a payment bond.",
  resources: [
    { label: 'Georgia SB 315 (2020) — revised O.C.G.A. 44-14-366 and the statutory waiver forms', url: 'https://gov.georgia.gov/document/2020-signed-legislation/sb-315/download' },
    { label: 'Georgia SB 143 (2021) — current affidavit of nonpayment form', url: 'https://gov.georgia.gov/document/2021-signed-legislation/sb-143/download' },
    { label: 'GSCCCA — Georgia notary law', url: 'https://www.gsccca.org/notary-and-apostilles/notaries/georgia-notary-law' },
    { label: 'Miller Act payment bond rights, 40 U.S.C. 3133', url: 'https://www.law.cornell.edu/uscode/text/40/3133' }
  ],
  practice: [
    {
      id: 'l3-waiver-p1',
      prompt:
        'On a private job in Georgia, the client signed an interim statutory waiver for $18,000 (a made-up figure) on March 1. The payment never arrived. What happens if nothing else is done?',
      correct: 'After 90 days the waiver is conclusively effective, even though the money never came',
      explanation:
        'Under O.C.G.A. 44-14-366(g), a signed waiver becomes conclusively effective at the earliest of receipt, a signed acknowledgment of payment, or 90 days after signing — unless an affidavit of nonpayment is filed in that 90-day window.',
      distractors: [
        {
          text: 'Nothing — the form says "upon the receipt of," so it never takes effect without payment',
          feedback: 'That wording makes it sound conditional, but the statute makes it effective at 90 days unless an affidavit of nonpayment is filed first.'
        },
        {
          text: 'The client loses its right to be paid under the contract',
          feedback: 'Since 2021 the Georgia statute limits these waivers to lien and payment bond rights. The contract claim is a separate matter.'
        },
        {
          text: 'The waiver is void because it was not notarized',
          feedback: 'The statutory interim and final forms have a witness line, not a notary block. Notarization is not what makes them valid.'
        }
      ]
    },
    {
      id: 'l3-waiver-p2',
      prompt: 'Why does a prime on a federal job ask for a payment release instead of a lien waiver?',
      correct: 'Federal property cannot be liened; unpaid subs claim on the payment bond instead',
      explanation:
        'With no lien rights on federal property, the Miller Act payment bond is the protection, and the release under the subcontract is what the prime collects.',
      distractors: [
        {
          text: 'Because federal jobs never have bonds',
          feedback: 'The opposite — the Miller Act requires payment bonds on most federal construction contracts, precisely because there are no liens.'
        },
        {
          text: 'Because the Georgia statutory forms are required on federal jobs',
          feedback: 'State lien law does not reach federal property. Which release to use comes from the subcontract; unusual wording goes to counsel.'
        }
      ]
    },
    {
      id: 'l3-waiver-p3',
      prompt: 'Where in Georgia may a Georgia notary perform notarial acts?',
      correct: 'Anywhere within the State of Georgia',
      explanation: 'The GSCCCA summary of Georgia notary law states notaries have authority anywhere within the state, not only their county of commission.',
      distractors: [
        {
          text: 'Only in the county where the commission was issued',
          feedback: 'The commission is issued through a county clerk, but the authority is statewide.'
        },
        {
          text: 'Anywhere in the United States, as long as the signer is a Georgia resident',
          feedback: 'A Georgia commission does not cover acts done outside Georgia, whoever the signer is.'
        }
      ]
    },
    {
      id: 'l3-waiver-p4',
      prompt:
        "The client's regular sub sends a bill for its third progress payment. What should be on file before that bill is paid?",
      correct: "The sub's waiver for the second payment, and a waiver signed against this payment",
      explanation:
        'Paying against signed waivers, matched to the bill by amount and through-date, protects the client if the sub later claims it was not paid.',
      distractors: [
        {
          text: 'Only the final waiver, which the sub signs at the end of the job',
          feedback: 'By then several payments have gone out unprotected. Collect a waiver with each payment.'
        },
        {
          text: "Nothing — waivers only matter between the client and the prime",
          feedback: "Lower-tier subs can claim against the property or the prime's bond, and the prime will look to your client."
        }
      ]
    }
  ],
  check: [
    {
      id: 'l3-waiver-c1',
      prompt: 'When is it safest for the client to sign a final waiver?',
      correct: 'After the final payment, including retainage, has cleared the bank',
      explanation: 'A final waiver gives up all remaining lien and bond rights on the job. Signing before the money is in hand leaves only the Georgia affidavit of nonpayment (within 90 days) to fall back on — so if a prime insists, log it and watch the clock.',
      distractors: [
        {
          text: 'When the prime says the check has been mailed',
          feedback: 'A promise or a mailed check is not cleared money. Wait for it.'
        },
        {
          text: 'At substantial completion, so retainage can be released',
          feedback: 'Primes may ask for a final waiver to release retainage, but the client should not let the waiver become effective before the money arrives.'
        }
      ]
    },
    {
      id: 'l3-waiver-c2',
      prompt: 'Which Georgia document under O.C.G.A. 44-14-366 is sworn before a notary public?',
      correct: 'The affidavit of nonpayment',
      explanation: 'The statutory affidavit of nonpayment is "sworn to and executed in the presence of" a witness and a notary public. The interim and final waiver forms carry only a witness line.',
      distractors: [
        {
          text: 'The interim waiver and release',
          feedback: 'The statutory interim form has a seal and a witness line, not a notary block.'
        },
        {
          text: 'The final waiver and release',
          feedback: 'Like the interim form, the statutory final form has a witness line, not a notary block.'
        }
      ]
    },
    {
      id: 'l3-waiver-c3',
      prompt: "You are a Georgia notary and also the client's bookkeeper. The owner asks you to notarize a sworn statement you prepared and signed as the company's bookkeeper. Can you?",
      correct: 'No — you cannot notarize a document you signed',
      explanation: 'Georgia disqualifies a notary who is a signer of, or a party to, the document. Another notary must do it.',
      distractors: [
        {
          text: 'Yes, because the commission is valid statewide',
          feedback: 'Statewide authority is about where you can act, not about whose signature you can notarize.'
        },
        {
          text: 'Yes, as long as you are not paid a notary fee',
          feedback: 'The fee is not the issue. A notary cannot witness their own signature.'
        }
      ]
    },
    {
      id: 'l3-waiver-c4',
      prompt: 'Your waiver log shows an interim waiver signed 70 days ago with no matching deposit. What do you do?',
      correct: 'Tell the owner in writing today, and suggest they talk to their attorney about an affidavit of nonpayment',
      explanation: 'In Georgia the 90-day window is closing. Filing is the owner and attorney\'s decision; your job is to raise it in time.',
      distractors: [
        {
          text: 'Wait for the next payment and see if it is included',
          feedback: 'In Georgia, by then the 90 days may have passed and the waiver may be conclusively effective.'
        },
        {
          text: 'File the affidavit of nonpayment yourself, since you are a notary',
          feedback: 'Being a notary does not make you the claimant or its lawyer. The client decides, with counsel, and the client signs.'
        }
      ]
    },
    {
      id: 'l3-waiver-c5',
      type: 'written',
      prompt:
        'Write the short procedure you would give the client for lien waivers — both the ones it signs and the ones it collects.',
      scenario:
        'The client is a first-tier sub with one private Georgia job and two federal jobs. It signs whatever waiver the prime sends, and pays its own subs when they invoice, without collecting waivers.',
      modelAnswer:
        "Waivers we sign: (1) Before signing, note the job type — on the private Georgia job, the prime should use the statutory interim or final form; on the federal jobs, expect a payment release under the subcontract, and send any unusual wording to counsel before signing. (2) Log every waiver: job, amount, through-date, interim or final, date signed. (3) Each week, match the log to deposits. Anything unpaid after about 60 days goes to the owner in writing the same day — in Georgia, an affidavit of nonpayment must be filed within 90 days of signing or the waiver becomes effective. (4) Aim to sign final waivers only after final payment, including retainage, clears; when the prime requires the waiver first, log it and watch the 90-day affidavit window. Waivers we collect: (5) No sub is paid without its waiver for the prior payment on file and one signed against this payment, matched to the bill and attached to it in QuickBooks. (6) Collect final waivers from every sub before its final payment and keep the log with the job file for closeout.",
      keyPoints: [
        'Separates private (lien) jobs from federal (payment bond) jobs',
        'Keeps a waiver log and matches it to deposits',
        'Flags unpaid waivers in time for the Georgia 90-day affidavit of nonpayment window, and sends the decision to the owner and counsel',
        'Aims to sign final waivers only after final payment clears, and logs any signed earlier',
        "Collects waivers from the client's own subs before paying them, matched to the bill",
        'Keeps waivers with the job records for closeout'
      ]
    }
  ]
};

// New glossary terms this lesson introduces.
export const terms = [
  {
    id: 'lien-waiver',
    term: 'Lien waiver',
    aka: ['lien release', 'waiver and release', 'payment release', 'conditional waiver', 'unconditional waiver'],
    meaning:
      'A signed statement in which a contractor, sub or supplier gives up its lien rights (and often payment bond rights) for work paid through a date. Interim waivers cover one progress payment; final waivers cover the whole job. Conditional waivers take effect only when payment is received; unconditional ones take effect when signed. Forms and rules are set by each state.',
    inSoftware:
      'Not a transaction. Attach the waiver to the matching payment (waivers you sign) or bill (waivers you collect) in QuickBooks, and keep a waiver log per job.',
    whyItMatters:
      'Signing a waiver that takes effect before the money clears can give up the strongest collection tool on the job. Paying a sub without one leaves the client exposed if that sub claims later.',
    subjects: ['notary', 'bonds', 'bookkeeping'],
    stages: ['get-paid', 'close-out'],
    seeAlso: ['affidavit-of-nonpayment']
  },
  {
    id: 'affidavit-of-nonpayment',
    term: 'Affidavit of nonpayment (Georgia)',
    aka: ['affidavit of non-payment'],
    meaning:
      'Georgia: a sworn statement, on the form in O.C.G.A. 44-14-366, that the amount in a signed lien waiver has not been paid. Filed in the county where the property is, within 90 days of signing the waiver, it keeps the waiver from becoming conclusively effective; it is sworn before a witness and a notary public, and a copy must be sent to the owner within seven days of filing.',
    inSoftware: 'Nothing to record. Note the filing date in the waiver log and keep the open receivable as it is.',
    whyItMatters:
      'In Georgia it is the only way to save lien and bond rights after signing a waiver for money that never came. The 90-day window is short; the bookkeeper is often the first to see the missing deposit.',
    subjects: ['notary', 'bonds'],
    stages: ['get-paid'],
    seeAlso: ['lien-waiver', 'jurat']
  },
  {
    id: 'jurat',
    term: 'Jurat',
    aka: ['sworn to and subscribed', 'oath or affirmation'],
    meaning:
      'A notarial act in which the signer swears or affirms, in front of the notary, that the contents of a document are true, and signs it there. Affidavits and sworn statements use jurats; an acknowledgment, by contrast, only confirms that the signer signed willingly.',
    inSoftware: 'None. Record it in your notary journal if you keep one.',
    whyItMatters:
      'Affidavits of nonpayment and sworn payment statements in construction are jurats. The notary confirms identity and the oath — not that the facts are true.',
    subjects: ['notary'],
    stages: ['get-paid'],
    seeAlso: ['affidavit-of-nonpayment']
  }
];
