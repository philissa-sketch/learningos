// ---------------------------------------------------------------------------
// THIS SCHOOL'S LESSONS — one file per lesson in ./lessons/, listed here.
//
// Each lesson file exports `lesson` and `terms` (glossary terms it adds). The
// path order comes from each lesson's part (school.js) and its `order`; this
// list only collects them.
//
// Shapes: src/kits/self-study/lib/school.js and lib/questions.js.
// After editing, run:  node scripts/verify-self-study.mjs
//
// Never put a real client's name, numbers or documents in a lesson. They are
// committed and uploaded with the code. Every figure in a lesson is made up.
// Real case details go in the Case notebook, which stays in the browser.
// ---------------------------------------------------------------------------


// l1

// l1
import * as l1SCorpOwnerPay from './lessons/l1-s-corp-owner-pay.js';
import * as l1FirstSCorpYear from './lessons/l1-first-s-corp-year.js';
import * as l1PayingSubs from './lessons/l1-paying-subs.js';
import * as l1YearCatchUp from './lessons/l1-year-catch-up.js';
import * as l1TwoKindsOfIncome from './lessons/l1-two-kinds-of-income.js';
import * as l1JobCostingQboPlus from './lessons/l1-job-costing-qbo-plus.js';
import * as l1MaterialsFrontedToSubs from './lessons/l1-materials-fronted-to-subs.js';
import * as l1CashVsAccrual from './lessons/l1-cash-vs-accrual.js';
import * as l1MonthlyClose from './lessons/l1-monthly-close.js';

// cp
import * as cpWhenPrevailingWageApplies from './lessons/cp-when-prevailing-wage-applies.js';
import * as cpRunningCertifiedPayroll from './lessons/cp-running-certified-payroll.js';

// l2
import * as l2WhatACpaProvides from './lessons/l2-what-a-cpa-provides.js';
import * as l2HowASuretyUnderwrites from './lessons/l2-how-a-surety-underwrites.js';
import * as l2ContractorFinancialStatements from './lessons/l2-contractor-financial-statements.js';
import * as l2WipSchedule from './lessons/l2-wip-schedule.js';
import * as l2Ratios from './lessons/l2-ratios.js';
import * as l2Loans from './lessons/l2-loans.js';
import * as l2BidPerformancePaymentBonds from './lessons/l2-bid-performance-payment-bonds.js';

// l3
import * as l3SamAndCertifications from './lessons/l3-sam-and-certifications.js';
import * as l3ContractsAndFlowDown from './lessons/l3-contracts-and-flow-down.js';
import * as l3PayApplications from './lessons/l3-pay-applications.js';
import * as l3Retainage from './lessons/l3-retainage.js';
import * as l3GettingPaidPublicJobs from './lessons/l3-getting-paid-public-jobs.js';
import * as l3LienWaiversAndNotary from './lessons/l3-lien-waivers-and-notary.js';
import * as l3CloseoutAndWarranty from './lessons/l3-closeout-and-warranty.js';
import * as l3Audits from './lessons/l3-audits.js';
import * as l3TaxesAtScale from './lessons/l3-taxes-at-scale.js';

// ea2
import * as ea2Entities from './lessons/ea2-entities.js';
import * as ea2Partnerships from './lessons/ea2-partnerships.js';
import * as ea2Corporations from './lessons/ea2-corporations.js';
import * as ea2SCorps from './lessons/ea2-s-corps.js';
import * as ea2IncomeExpenses from './lessons/ea2-income-expenses.js';
import * as ea2AssetsDepreciation from './lessons/ea2-assets-depreciation.js';
import * as ea2QbiCreditsNol from './lessons/ea2-qbi-credits-nol.js';
import * as ea2RecordsAdvising from './lessons/ea2-records-advising.js';
import * as ea2TrustsExempt from './lessons/ea2-trusts-exempt.js';
import * as ea2RetirementFarmRental from './lessons/ea2-retirement-farm-rental.js';

const FILES = [
  l1SCorpOwnerPay,
  l1FirstSCorpYear,
  l1PayingSubs,
  l1YearCatchUp,
  l1TwoKindsOfIncome,
  l1JobCostingQboPlus,
  l1MaterialsFrontedToSubs,
  l1CashVsAccrual,
  l1MonthlyClose,
  cpWhenPrevailingWageApplies,
  cpRunningCertifiedPayroll,
  l2WhatACpaProvides,
  l2HowASuretyUnderwrites,
  l2ContractorFinancialStatements,
  l2WipSchedule,
  l2Ratios,
  l2Loans,
  l2BidPerformancePaymentBonds,
  l3SamAndCertifications,
  l3ContractsAndFlowDown,
  l3PayApplications,
  l3Retainage,
  l3GettingPaidPublicJobs,
  l3LienWaiversAndNotary,
  l3CloseoutAndWarranty,
  l3Audits,
  l3TaxesAtScale,
  ea2Entities,
  ea2Partnerships,
  ea2Corporations,
  ea2SCorps,
  ea2IncomeExpenses,
  ea2AssetsDepreciation,
  ea2QbiCreditsNol,
  ea2RecordsAdvising,
  ea2TrustsExempt,
  ea2RetirementFarmRental
];

export const lessons = FILES.map((f) => f.lesson);

/** Glossary terms added by lessons, merged into the glossary in glossary.js. */
export const lessonTerms = FILES.flatMap((f) => f.terms || []);
